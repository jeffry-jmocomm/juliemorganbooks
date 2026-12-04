# Update v3: pre-order links and Formspree

Overwrite these 5 files, then delete the old Resend route:
- src/lib/mercy-config.ts
- src/app/globals.css
- src/app/(site)/mercy/page.tsx
- src/app/(site)/books/page.tsx
- src/components/mercy/SponsorshipForm.tsx
DELETE: src/app/api/sponsorship/route.ts (no longer used, no env vars needed)

Pre-order link and Formspree endpoint are set once in src/lib/mercy-config.ts.
