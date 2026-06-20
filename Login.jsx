// Document checklist templates held in code — not seeded into the DB.
// Only the *state* (is_complete, who/when, notes, files) lives in Supabase.
// Each accreditation has a stable `key` used as the FK across tables.

export const ACCREDITATIONS = [
  {
    key: 'safe_contractor',
    name: 'Safe Contractor',
    expires_at: '2026-08-23',
    docs: [
      ['Health & Safety Policy', 'Signed, dated, in company name, reviewed within 12 months'],
      ['Risk Assessments', 'Specific to each work activity, not generic'],
      ['Method Statements / RAMS', 'One per work category, step-by-step'],
      ['COSHH Assessments', 'For any hazardous substances used on site'],
      ['Training certificates', 'CSCS card, asbestos awareness, manual handling, working at height, first aid'],
      ['Toolbox Talk records', 'Attendance sheets showing ongoing safety briefings'],
      ['Accident & Incident Reporting Procedure', 'Including RIDDOR awareness'],
      ['Work equipment inspection records', 'For all tools, plant or equipment used'],
      ['Public Liability Insurance certificate', 'Minimum £5m cover, must be current'],
      ['Employers Liability Insurance certificate', 'If you have any staff'],
      ['Evidence of competent H&S advice', 'Invoices/receipts from H&S advisor or your own qualifications'],
      ['Subcontractor management procedure', 'How you check subbies insurance, RAMS and qualifications'],
      ['Construction Phase Plan', 'If any work falls under CDM 2015'],
    ],
  },
  {
    key: 'pas_2030',
    name: 'PAS 2030 (LI & EWI)',
    expires_at: '2026-11-30',
    docs: [
      ['Quality Management System (QMS) Manual', 'Full documented management system'],
      ['Pre-installation survey records', 'Property assessments for each job'],
      ['Method statements', 'Specific to each measure, LI and EWI separately'],
      ['Design specifications', 'Mapped to PAS 2035 requirements'],
      ['Installation records', 'Full records pre-install through to commissioning and handover'],
      ['Post-installation photographs', 'Geo-tagged and date-stamped for each job'],
      ['Equipment registers', 'With calibration and maintenance records'],
      ['Operative qualifications', 'HNDs or equivalent for EWI, appropriate quals for LI'],
      ['Subcontractor agreements and records', 'How you manage and monitor subbies'],
      ['Complaints procedure and log', 'Records kept for minimum 6 years'],
      ['Homeowner/handover packs', 'Issued to each customer on completion'],
      ['Guarantee records', 'Per installation, retained for minimum 6 years'],
      ['Health & Safety Policy', 'Signed and current'],
      ['Risk Assessments', 'Per measure and activity'],
      ['Public Liability Insurance', 'Minimum £2m'],
      ['Professional Indemnity Insurance', 'Minimum £250k'],
      ['Monthly CSV installation submissions', 'Submitted by 14th of each month to certification body'],
      ['Internal audit records', 'Including corrective and preventative actions'],
    ],
  },
  {
    key: 'trustmark',
    name: 'TrustMark',
    expires_at: '2026-11-30',
    docs: [
      ['Current PAS 2030 certificate', 'TrustMark is linked, keep these aligned'],
      ['Employers Liability Insurance min £5m', 'Sole traders: written confirmation of sole trader status instead'],
      ['6 months trading history evidence', 'Bank statement or utility bill showing trading address'],
      ['TrustMark Data Warehouse lodgements', 'Evidence of all installations lodged, £30+VAT per lodgement'],
      ['Customer Charter compliance evidence', 'Complaint handling procedure and customer care records'],
      ['Training/CPD evidence', 'One course or industry event attendance every 3 years'],
      ['Building Regulations compliance records', 'Self-declaration statements where required'],
    ],
  },
  {
    key: 'ico',
    name: 'ICO (Data Protection)',
    expires_at: '2027-02-11',
    docs: [
      ['No documents required', 'Pure online payment renewal'],
      ['Organisation details confirmation', 'Name, address, staff numbers and turnover confirmed online'],
      ['Debit/credit card for payment', '£40 flat fee for sole traders at Tier 1, no VAT'],
    ],
  },
  {
    key: 'gas_safe',
    name: 'Gas Safe',
    expires_at: '2027-02-12',
    docs: [
      ['CCN1 or COCN1 core qualification certificate', 'Must be valid, renewal blocked without this'],
      ['Category-specific qualification certificates', 'For every gas work category you carry out'],
      ['Up-to-date engineer details on account', 'All engineers correctly listed before renewal'],
      ['Payment details', 'Renewed online via your Gas Safe account'],
    ],
  },
  {
    key: 'recc',
    name: 'RECC',
    expires_at: '2027-04-08',
    docs: [
      ['Current MCS certificate', 'Must remain active, RECC membership ends if MCS lapses'],
      ['Public Liability Insurance', 'Minimum £2m per incident'],
      ['Consumer contracts', 'Compliant with RECC code, RECC model documents recommended'],
      ['Quotation and performance estimate templates', 'Must comply with consumer protection legislation'],
      ['Cancellation notice / cooling off documentation', 'Legally required for all consumer sales'],
      ['Warranty documentation', 'Per technology type installed'],
      ['IBG registration evidence', 'Bluedrop (LI, gas boilers, heating controls) and IWA (windows, doors, solar PV, heat pumps)'],
      ['Website and marketing materials', 'Must display RECC and CTSI Approved Code logos'],
      ['Consumer contract records', 'Retained for minimum 6 years per contract'],
      ['Telesales script', 'Only required if you use telesales'],
    ],
  },
  {
    key: 'chas',
    name: 'CHAS',
    expires_at: '2027-05-15',
    docs: [
      ['Health & Safety Policy', 'Signed, dated, reviewed within 12 months'],
      ['Risk Assessments', 'Specific to your construction/retrofit activities'],
      ['Method Statements / RAMS', 'For each type of work you undertake'],
      ['COSHH Assessments', 'For any hazardous substances used'],
      ['Accident/Incident Reporting Procedure', 'Including RIDDOR compliance'],
      ['Training certificates', 'CSCS, asbestos awareness, manual handling, first aid, working at height'],
      ['Proof of competence/qualifications', 'Trade qualifications and experience evidence'],
      ['Subcontractor management procedure', 'How you vet any subbies used'],
      ['Public Liability Insurance certificate', 'Current and in date'],
      ['Employers Liability Insurance certificate', 'If applicable'],
    ],
  },
  {
    key: 'constructionline',
    name: 'Constructionline',
    expires_at: '2027-05-15',
    docs: [
      ['Company/trading details', 'Name, address, UTR number as sole trader'],
      ['Financial accounts', 'Self-assessment tax return or P&L showing turnover and net profit'],
      ['Public Liability Insurance certificate', 'Current'],
      ['Employers Liability Insurance certificate', 'If applicable'],
      ['Health & Safety Policy', 'Signed and dated within 12 months'],
      ['SSIP / CHAS certificate', 'Your CHAS certificate covers this, Deemed to Satisfy'],
      ['Data Protection Policy & Privacy Notice', 'In your company name, signed'],
      ['Trade references minimum 2 per category', 'On Constructionline form, signed by referee, within last 4 years'],
      ['Environmental Policy', 'Gold tier, signed, covering waste, dust and noise'],
      ['Waste Management Procedure', 'Gold tier, including waste transfer duty of care evidence'],
      ['Quality Management Policy', 'Gold tier, signed, covering how you manage quality on site'],
      ['Equal Opportunities & Diversity Policy', 'Gold tier, signed'],
      ['Anti-Bribery & Corruption Policy', 'Gold tier, signed'],
      ['Modern Slavery Statement', 'Gold tier, signed'],
    ],
  },
  {
    key: 'waste_carrier',
    name: 'Waste Carrier Registration',
    expires_at: '2028-03-03',
    docs: [
      ['CB registration number', 'From your original registration letter, starts with CB'],
      ['Confirm business details', 'Check all contact and management details are current'],
      ['Payment', '£130.25 renewal fee, no documents to upload'],
    ],
  },
  {
    key: 'fensa',
    name: 'FENSA',
    expires_at: null,
    docs: [
      ['Individual FENSA Skills Cards', 'Valid 3 years per operative, track each persons expiry separately'],
      ['Direct debit mandate', 'Must remain active for ongoing certificate fees'],
      ['Installation registration records', 'Each job registered within 21 days of completion'],
      ['Public Liability Insurance', 'Must remain current'],
      ['Product compliance evidence', 'Products must continue to meet Building Regulations Part L'],
    ],
  },
]

export const MEMBERSHIPS = [
  ['SWIGA', 'SW', 'Authorised to issue EWI guarantees'],
  ['Bluedrop', 'BD', 'Authorised to issue Insurance Backed Guarantees (IBGs) for LI, gas boilers and heating controls'],
  ['IWA', 'IW', 'Authorised to issue Insurance Backed Guarantees (IBGs) for windows, doors, solar PV and heat pumps'],
]

// ---- status logic ----
export function daysUntil(dateStr) {
  if (!dateStr) return null
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return Math.ceil((new Date(dateStr) - today) / 86400000)
}

export function statusOf(dateStr) {
  const n = daysUntil(dateStr)
  if (n === null) return 'no_expiry'
  if (n <= 60) return 'urgent'
  if (n <= 90) return 'due_soon'
  return 'ok'
}

export const STATUS_LABEL = {
  urgent: 'Urgent',
  due_soon: 'Due Soon',
  ok: 'OK',
  no_expiry: 'No Expiry',
}

export function fmtDate(dateStr) {
  if (!dateStr) return '—'
  const [y, m, d] = dateStr.split('-')
  return `${d}/${m}/${y}`
}

export function accreditationByKey(key) {
  return ACCREDITATIONS.find((a) => a.key === key)
}
