# CP Retrofit & Construction — Accreditation Manager

A login-protected web app for tracking your accreditation renewals, document
checklists, and PDF evidence. Built with React + Vite + Supabase, deploys to
Netlify as a static site (no server to run).

---

## One-time setup

### 1. Supabase
1. Create a project at supabase.com (or use your existing one).
2. Go to **SQL Editor → New query**, paste the whole of `supabase-setup.sql`,
   and click **Run**. This creates the three tables, the security policies,
   and the private `accreditation-docs` storage bucket.
3. Go to **Project Settings → API** and copy your **Project URL** and the
   **anon public** key. You'll need these in step 3.

### 2. Add your staff accounts (you stay in control)
1. Go to **Authentication → Users → Add user**.
2. Enter their email and a password, tick **Auto Confirm User**, and save.
3. (Optional but recommended) Click the user → add a **full_name** under
   user metadata, so their name shows on "Ticked by…" instead of the email
   prefix. Format: `{ "full_name": "Jo Edwards" }`
4. There is **no public sign-up** — only accounts you create here can log in.

### 3. Local config
1. Copy `.env.example` to `.env`.
2. Paste your URL and anon key:
   ```
   VITE_SUPABASE_URL=https://yourproject.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJ...
   ```
3. `npm install` then `npm run dev` to run it locally.

### 4. Deploy to Netlify
- Drag the project folder onto Netlify, or connect the repo.
- The `netlify.toml` already sets build command `npm run build` and publish
  directory `dist/public`.
- In **Netlify → Site settings → Environment variables**, add the same two
  variables: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

---

## Managing staff access (this is the part you asked about)

Everything happens in **Supabase → Authentication → Users**. Nothing needs a
code change or redeploy.

**To stop someone's access:**
- **Suspend (reversible):** click the user → **Ban user**, set a "banned until"
  date far in the future. They can't log in and their session stops working on
  its next refresh. Lift it later by clearing the ban.
- **Remove (permanent):** click the user → **Delete user**. Gone immediately.

**Worth knowing:** a login token already issued stays valid until it refreshes
(default up to 1 hour). So someone cut off mid-session may have a short window
before they're fully locked out. New logins are blocked instantly either way.

**To restore access:** lift the ban, or create a fresh account for them.

---

## How the app behaves

- **Login required.** Anyone without an account you created sees only the
  sign-in screen. The database and files are invisible to the public.
- **Checkboxes save instantly** to Supabase as you tick them, and record who
  ticked each item and when ("Ticked by Jo · 19 Jun 2026").
- **Notes** save when you click *Save notes*, also attributed.
- **Shared document library (upload once, reuse everywhere).** Files are PDF
  only. On any accreditation you can either *Upload new PDF* or *Attach existing*
  — the same file (e.g. your Public Liability certificate) can be attached to as
  many accreditations as it covers. When the certificate renews, replace it once
  in the **Documents** page and every accreditation it's attached to sees the new
  one. *Detach* removes a file from one accreditation but keeps it in the library
  and on the others; *Delete* (on the Documents page) removes it everywhere.
- **Status badges** are automatic from the expiry date: red ≤60 days,
  amber 61–90, green beyond, grey for no-expiry (FENSA). Documents can carry their
  own expiry too, so a certificate shows its own renewal status in the library.
- **"Last updated by"** shows on each accreditation so you can see who touched
  it last.

## Notes on the data model
- The document **checklists** live in code (`src/lib/data.js`), so there's no
  risk of half-seeded or duplicated checklist data.
- Supabase stores only the *state*: which items are ticked (`document_state`),
  the notes (`accreditation_notes`), the uploaded PDFs (`documents`), and which
  accreditations each PDF is attached to (`document_links`). One file, many links.
- To change checklist wording or add an accreditation, edit `src/lib/data.js`
  and redeploy.
