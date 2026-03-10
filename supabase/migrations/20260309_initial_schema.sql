-- TurboDocs Initial Database Schema

-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- USERS TABLE (Extends Supabase Auth Auth.users)
create table public.users (
  id uuid references auth.users not null primary key,
  email text not null,
  plan_type text not null default 'free' check (plan_type in ('free', 'premium', 'developer')),
  tasks_used_today integer not null default 0,
  last_task_date date not null default current_date,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.users enable row level security;

create policy "Users can view own profile"
  on public.users for select
  using ( auth.uid() = id );

create policy "Users can update own profile"
  on public.users for update
  using ( auth.uid() = id );

-- Function to handle new user signups via Supabase Auth triggers
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

-- Trigger to create user profile on signup
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();


-- FILES TABLE
create table public.files (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade,-- Nullable for guest uploads
  original_name text not null,
  storage_path text not null,
  size_bytes bigint not null,
  mime_type text not null,
  is_processed_result boolean default false,
  expires_at timestamp with time zone not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.files enable row level security;

-- Guests can create files, but can't view list. Users can view their own.
create policy "Users can view own files"
  on public.files for select
  using ( auth.uid() = user_id );

create policy "Anyone can insert files"
  on public.files for insert
  with check ( true ); 


-- JOBS TABLE
create table public.jobs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade, -- Nullable for guests
  tool_used text not null,
  status text not null default 'pending' check (status in ('pending', 'processing', 'completed', 'failed')),
  input_file_ids uuid[] not null, -- Array of file IDs
  result_file_id uuid references public.files(id),
  error_message text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  completed_at timestamp with time zone
);

alter table public.jobs enable row level security;

create policy "Users can view own jobs"
  on public.jobs for select
  using ( auth.uid() = user_id );

create policy "Anyone can insert jobs"
  on public.jobs for insert
  with check ( true );


-- USAGE LOGS TABLE
create table public.usage_logs (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete set null,
  action text not null,
  metadata jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.usage_logs enable row level security;

create policy "Users can view own logs"
  on public.usage_logs for select
  using ( auth.uid() = user_id );


-- STORAGE BUCKETS (Simulated declarative. Actual creation occurs via Dashboard/API usually)
-- insert into storage.buckets (id, name, public) values ('uploads', 'uploads', false);
-- insert into storage.buckets (id, name, public) values ('processed', 'processed', false);
