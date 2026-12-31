# AI-DL Virtual Lab — Database

## Overview

The project uses Supabase (PostgreSQL) for authentication and application data.

- **Supabase project:** `ai-dl-virtual-lab`
- **Region:** South Asia (Mumbai)
- **Database:** PostgreSQL
- **Authentication:** Supabase Auth
- **Security:** Row Level Security (RLS)

## Current database schema

### `profiles`

Stores application profile information associated with Supabase Auth users.

| Column | Description |
|---|---|
| `id` | UUID referencing `auth.users(id)` |
| `full_name` | User's full name |
| `role` | `student`, `admin`, or `instructor` |
| `created_at` | Profile creation timestamp |
| `updated_at` | Last update timestamp |

### Automatic profile creation

The `handle_new_user()` database function and `on_auth_user_created` trigger automatically create a profile when a new user registers.

The default role is `student`. Users must not be allowed to assign themselves administrative roles.

### Row Level Security

RLS is enabled on `profiles`.

- Authenticated users can read their own profile.
- Authenticated users can update their own profile.
- Users cannot update their own role through the granted column permissions.

## Database migrations

Database migrations are stored in:

`supabase/migrations/`

The initial migration captures the existing database schema.

### Team workflow

1. Pull the latest changes from GitHub.
2. Make database schema changes through new SQL migrations.
3. Test changes before applying them to the shared project.
4. Commit migration files to GitHub.
5. Coordinate changes before applying migrations to the shared production database.

Never commit `.env.local`, database passwords, service-role keys, or other secrets.

## Environment variables

The application requires:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Each developer should configure their own local `.env.local` file using the project's shared Supabase credentials. Never commit this file.