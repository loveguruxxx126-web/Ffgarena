# BATTLE GRENA

React + Vite starter for the BATTLE GRENA Free Fire tournament website.

## Run locally
1. Install Node.js.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and add your Supabase project URL and anon key.
4. Run `npm run dev`.

## Supabase
- Run `supabase/schema.sql` in the Supabase SQL Editor.
- Configure Supabase Auth and Row Level Security policies before production use.
- Never put the Supabase service-role key in frontend code.

## Important
This ZIP contains the responsive website starter and a Supabase-ready registration insert.
The player/admin screens include preview areas; secure authentication, payment screenshot storage,
admin approval workflows, match publishing, results, and complete database-backed management
still require Supabase setup and implementation. The sample UI is not a fully production-ready
payment or tournament backend. Do not use the demo admin preview as real authentication.

## Deployment
Import this project into GitHub and connect the repository to Vercel. Add the two Vite
environment variables from `.env.example` in Vercel Project Settings before using Supabase.
