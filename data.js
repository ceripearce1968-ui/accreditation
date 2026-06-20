import { useState, useEffect, useCallback } from 'react'
import { supabase } from './lib/supabase'
import { ACCREDITATIONS } from './lib/data'
import { Icon } from './components/ui'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Detail from './pages/Detail'
import { Memberships, Documents } from './pages/Other'

export default function App() {
  const [session, setSession] = useState(undefined) // undefined = checking, null = signed out
  const [page, setPage] = useState('dashboard')
  const [activeKey, setActiveKey] = useState(null)
  const [stateByKey, setStateByKey] = useState({})
  const [loading, setLoading] = useState(true)

  // ---- auth session ----
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [])

  const userLabel =
    session?.user?.user_metadata?.full_name ||
    session?.user?.email?.split('@')[0] ||
    'Unknown'

  const [documents, setDocuments] = useState([])   // shared library
  const [links, setLinks] = useState([])           // document <-> accreditation links

  // ---- load all state from Supabase, assemble per accreditation ----
  const loadData = useCallback(async () => {
    if (!session) return
    setLoading(true)
    const [checksRes, notesRes, docsRes, linksRes] = await Promise.all([
      supabase.from('document_state').select('*'),
      supabase.from('accreditation_notes').select('*'),
      supabase.from('documents').select('*').order('uploaded_at', { ascending: false }),
      supabase.from('document_links').select('*'),
    ])

    const docs = docsRes.data || []
    const linkRows = linksRes.data || []
    const docById = Object.fromEntries(docs.map((d) => [d.id, d]))

    const map = {}
    ACCREDITATIONS.forEach((a) => { map[a.key] = { checks: {}, notes: '', linkedDocs: [] } })

    ;(checksRes.data || []).forEach((row) => {
      if (!map[row.accreditation_key]) return
      map[row.accreditation_key].checks[row.doc_index] = {
        done: row.is_complete, by: row.updated_by, at: row.updated_at,
      }
    })
    ;(notesRes.data || []).forEach((row) => {
      if (!map[row.accreditation_key]) return
      map[row.accreditation_key].notes = row.notes || ''
      map[row.accreditation_key].notes_by = row.updated_by
      map[row.accreditation_key].notes_at = row.updated_at
    })
    // attach linked documents (with the link id and doc_index) to each accreditation
    linkRows.forEach((link) => {
      const acc = map[link.accreditation_key]
      const doc = docById[link.document_id]
      if (!acc || !doc) return
      acc.linkedDocs.push({ ...doc, link_id: link.id, doc_index: link.doc_index })
    })

    setDocuments(docs)
    setLinks(linkRows)
    setStateByKey(map)
    setLoading(false)
  }, [session])

  useEffect(() => { if (session) loadData() }, [session, loadData])

  if (session === undefined) {
    return <div className="min-h-screen flex items-center justify-center text-muted text-sm">Loading…</div>
  }
  if (!session) return <Login />

  // dashboard needs a simplified checks map (index -> bool) for progress
  const simpleState = {}
  Object.entries(stateByKey).forEach(([k, v]) => {
    simpleState[k] = { checks: Object.fromEntries(Object.entries(v.checks).map(([i, c]) => [i, c.done])) }
  })

  function openAccreditation(key) { setActiveKey(key); setPage('detail') }

  const nav = [
    ['dashboard', 'Dashboard', Icon.Grid],
    ['memberships', 'Members & Guarantees', Icon.Star],
    ['documents', 'Documents', Icon.Doc],
  ]

  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar */}
      <aside className="w-[248px] bg-navy text-slate-300 flex flex-col py-6 sticky top-0 h-screen flex-shrink-0 max-md:w-[72px]">
        <div className="px-6 pb-6 border-b border-white/[0.08]">
          <div className="flex items-center gap-2.5">
            <div className="w-[34px] h-[34px] rounded-[9px] bg-teal flex items-center justify-center font-extrabold text-white text-[15px]">CP</div>
            <div className="max-md:hidden">
              <div className="text-[15px] text-white font-bold leading-tight">CP Retrofit</div>
              <div className="text-[11px] text-slate-400 mt-0.5">& Construction</div>
            </div>
          </div>
        </div>
        <nav className="px-3 py-4 flex-1">
          {nav.map(([key, label, Ico]) => {
            const active = page === key || (page === 'detail' && key === 'dashboard')
            return (
              <button
                key={key}
                onClick={() => { setPage(key); setActiveKey(null) }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-[9px] text-sm font-medium mb-0.5 transition-colors max-md:justify-center ${
                  active ? 'bg-teal text-white font-semibold' : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                }`}
              >
                <Ico className="w-[18px] h-[18px] flex-shrink-0" />
                <span className="max-md:hidden">{label}</span>
              </button>
            )
          })}
        </nav>
        <div className="px-6 pt-4 border-t border-white/[0.08] max-md:hidden">
          <div className="text-[11px] text-slate-400 mb-2 truncate">{userLabel}</div>
          <button onClick={() => supabase.auth.signOut()} className="text-[11px] text-slate-400 hover:text-white font-semibold">Sign out</button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 px-10 py-8 max-w-[1240px] max-md:px-6">
        {loading ? (
          <div className="text-muted text-sm py-20 text-center">Loading data…</div>
        ) : page === 'dashboard' ? (
          <Dashboard stateByKey={simpleState} onOpen={openAccreditation} />
        ) : page === 'detail' && activeKey ? (
          <Detail
            accKey={activeKey}
            state={stateByKey[activeKey]}
            allDocuments={documents}
            userLabel={userLabel}
            onBack={() => { setPage('dashboard'); setActiveKey(null) }}
            refresh={loadData}
          />
        ) : page === 'memberships' ? (
          <Memberships />
        ) : (
          <Documents allDocuments={documents} links={links} userLabel={userLabel} refresh={loadData} onOpen={openAccreditation} />
        )}
      </main>
    </div>
  )
}
