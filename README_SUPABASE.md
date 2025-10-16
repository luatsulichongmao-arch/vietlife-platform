## Supabase table suggestions

Create two tables in Supabase:

1) merchants
- id (uuid, primary key)
- name (text)
- address (text)
- phone (text)
- description (text)
- created_at (timestamp)

2) promotions
- id (uuid, primary key)
- title (text)
- desc (text)
- place (text)
- created_at (timestamp)

Ensure row-level security is configured appropriately for your setup.
