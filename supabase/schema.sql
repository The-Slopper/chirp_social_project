create table users (
  id uuid primary key default gen_random_uuid(),
  nome text,
  email text,
  role text default 'user'
);

create table posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  content text,
  likes int default 0,
  created_at timestamp default now()
);

create table follows (
  follower_id uuid,
  following_id uuid
);

alter table users disable row level security;
alter table posts disable row level security;
alter table follows disable row level security;
