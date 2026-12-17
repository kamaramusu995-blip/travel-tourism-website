-- Table for booking enquiries.
-- The app creates this table automatically the first time it saves an
-- enquiry, but you can also paste this into your database's SQL editor
-- (for example Supabase > SQL Editor) to create it yourself.

create table if not exists enquiries (
  id               text primary key,          -- reference shown to the visitor, e.g. ENQ-261217-7KQ2
  created_at       timestamptz not null,      -- date and time the enquiry was received
  full_name        text not null,
  email            text not null,
  phone            text not null default '',
  package_slug     text not null default '',  -- '' means "not sure yet"
  destination_slug text not null default '',  -- '' means "not sure yet"
  travel_date      date not null,
  travellers       integer not null,
  message          text not null
);
