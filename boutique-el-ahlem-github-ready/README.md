# Boutique el AHLEM

Next.js storefront with a Supabase product catalog, Arabic/French/English language switcher, and WhatsApp ordering.

## Included
- Public product catalog loaded from Supabase
- Admin login at `/login`
- Admin product management at `/admin`
- Product fields: image URL, price (DZD), category, sizes, colors, availability
- WhatsApp order message includes selected product, size and color
- Responsive design and AR/FR/EN interface

## Setup without CMD (GitHub + Vercel)
1. Upload the contents of this folder to a new GitHub repository (upload files/folders using GitHub's web interface).
2. In Vercel, import that GitHub repository and deploy it as a Next.js project.
3. In Vercel > Settings > Environment Variables, add:
   - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase publishable key (`sb_publishable_...`)
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` = `213557790288`
4. In Supabase > SQL Editor, run `supabase-setup.sql` once.
5. In Supabase > Authentication > Users, confirm the store owner's account exists. The SQL currently grants admin access to UID `2cf46333-3706-425e-b6d6-97be59d48d0d` (the account shown in the supplied screenshot). If that account changes, replace the UUID in the SQL before running it.
6. In Supabase > Authentication > URL Configuration, add your deployed Vercel URL to Site URL and Redirect URLs.
7. Open `/login` on the deployed site, sign in with the owner's Supabase Auth email and password, and add the real products.

## Important security notes
- Never upload `.env.local`, a Supabase secret key, or database password to GitHub.
- Only the public publishable key belongs in `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- The catalog starts empty by design. Add the shop's real products and photos in `/admin`; no sample inventory or fake prices are shown.
- Orders are sent to WhatsApp; no online card payment or automatic stock management is included.

## Local development (optional)
Install Node.js, copy `.env.example` to `.env.local`, fill in the values, then run `npm install` and `npm run dev`.
