-- The constant default assigns historical expenses to DevNodes as well.
alter table public.expenses
  add column company text not null default 'devnodes'
  check (company in ('devnodes', 'venota'));
