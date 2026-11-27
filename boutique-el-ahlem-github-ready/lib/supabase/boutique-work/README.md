# Boutique el AHLEM — Next.js + Supabase

A multilingual storefront (Arabic/French/English) with guest ordering, a private owner dashboard, order management, WhatsApp handoff, and a map.

## Vercel environment variables

Set these in **Vercel → Project → Settings → Environment Variables** for Production and Preview:

- `NEXT_PUBLIC_SUPABASE_URL` — Supabase Project URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase **publishable** key (`sb_publishable_...`).
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — `213557790288`.

Do not put a URL or a secret key in the Key field. Never expose `SUPABASE_SECRET_KEY` or a service-role key in a `NEXT_PUBLIC_` variable.

## Database setup

In Supabase → SQL Editor, run the complete `supabase-setup.sql` script. It creates the product and order tables and their row-level security policies. Guest customers can submit orders without accounts; only the authorized store admin can read/manage orders.

The script currently grants admin access to UID `2cf46333-3706-425e-b6d6-97be59d48d0d`, as configured in the original project. Confirm that this is the shop owner's Supabase Auth user UID before running the script. If it is not, replace that UUID with the correct owner UID.

## Owner dashboard

- `/login` — owner sign-in (Supabase Auth email/password).
- `/admin` — add/edit/hide/delete products and view/update order statuses.

## Guest order flow

Customers choose a product, enter contact details and delivery address, and submit without creating an account. The order is saved in Supabase and a WhatsApp message with the order details opens to `213557790288`.

## Location

The map and directions use the coordinates supplied for the shop: `34.87492, -1.3148`. Confirm the pin is exactly at the storefront before public launch.

## Deployment

Push the project contents to the connected GitHub repository. Vercel will build and deploy the new commit. The current live deployment will not change until the updated source is pushed and a successful deployment completes.
