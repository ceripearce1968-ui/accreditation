-- ============================================================
-- CP Retrofit & Construction — Accreditation Manager
-- Supabase setup. Run this whole file in the Supabase SQL Editor
-- (Dashboard → SQL Editor → New query → paste → Run).
--
-- Shared document library model:
--   documents       = the actual uploaded PDFs (uploaded once)
--   document_links  = which accreditations each document is attached to
-- A single file (e.g. PL certificate) links to many accreditations.
-- Renew it once and every linked accreditation sees the new file.
-- ============================================================

-- ---------- TABLES ----------

-- Checklist tick state: one row per (accreditation, doc position)
create table if not exists document_state (
  id uuid primary key default gen_random_uuid(),
  accreditation_key text not null,
  doc_index integer not null,
  is_complete boolean not null default false,
  updated_by text,
  updated_at timestamptz default now(),
  unique (accreditation_key, doc_index)
);

-- Notes: one row per accreditation
create table if not exists accreditation_notes (
  accreditation_key text primary key,
  notes text default '',
  updated_by text,
  updated_at timestamptz default now()
);

-- Shared document library: each uploaded PDF lives here once
create table if not exists documents (
  id uuid primary key default gen_random_uuid(),
  title text not null,                 -- friendly name, editable (e.g. "Public Liability 2026")
  file_name text not null,             -- original filename
  file_path text not null,             -- path in the storage bucket
  expires_at date,                     -- optional: cert expiry, for renewal reminders
  uploaded_by text,
  uploaded_at timestamptz default now()
);

-- Links a library document to an accreditation (many-to-many),
-- and optionally to a specific checklist item on that accreditation.
create table if not exists document_links (
  id uuid primary key default gen_random_uuid(),
  document_id uuid not null references documents(id) on delete cascade,
  accreditation_key text not null,
  doc_index integer,                   -- nullable: link to whole accreditation, or a specific item
  linked_by text,
  linked_at timestamptz default now(),
  unique (document_id, accreditation_key, doc_index)
);

create index if not exists idx_links_accreditation on document_links (accreditation_key);
create index if not exists idx_links_document on document_links (document_id);

-- ---------- ROW LEVEL SECURITY ----------
-- Only signed-in staff can read or write. Anonymous visitors get nothing.

alter table document_state      enable row level security;
alter table accreditation_notes enable row level security;
alter table documents           enable row level security;
alter table document_links      enable row level security;

create policy "auth read document_state"   on document_state for select to authenticated using (true);
create policy "auth write document_state"  on document_state for insert to authenticated with check (true);
create policy "auth update document_state" on document_state for update to authenticated using (true) with check (true);

create policy "auth read notes"   on accreditation_notes for select to authenticated using (true);
create policy "auth write notes"  on accreditation_notes for insert to authenticated with check (true);
create policy "auth update notes" on accreditation_notes for update to authenticated using (true) with check (true);

create policy "auth read documents"   on documents for select to authenticated using (true);
create policy "auth write documents"  on documents for insert to authenticated with check (true);
create policy "auth update documents" on documents for update to authenticated using (true) with check (true);
create policy "auth delete documents" on documents for delete to authenticated using (true);

create policy "auth read links"   on document_links for select to authenticated using (true);
create policy "auth write links"  on document_links for insert to authenticated with check (true);
create policy "auth delete links" on document_links for delete to authenticated using (true);

-- ---------- STORAGE BUCKET ----------
-- Private bucket: files are not publicly reachable; the app generates
-- short-lived signed URLs to open them.
insert into storage.buckets (id, name, public)
values ('accreditation-docs', 'accreditation-docs', false)
on conflict (id) do nothing;

create policy "auth read accred files"
  on storage.objects for select to authenticated
  using (bucket_id = 'accreditation-docs');

create policy "auth upload accred files"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'accreditation-docs');

create policy "auth delete accred files"
  on storage.objects for delete to authenticated
  using (bucket_id = 'accreditation-docs');

-- ============================================================
-- Done. Now add staff accounts under Authentication → Users.
-- ============================================================
