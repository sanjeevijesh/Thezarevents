# THEZAR Events | Cake Thiruvila (கேக் திருவிழா)

Production-oriented event management platform for **THEZAR Events**, featuring **Cake Thiruvila** with online registration (`₹100.00`), Razorpay payment verification, Digital QR Event Passes, Participant Portal, and Admin Operations Dashboard.

---

## Brand Identity & Design Tokens
- **Deep Burgundy:** `#65000B` (`--color-primary`)
- **Royal Red:** `#B50918` (`--color-secondary`)
- **Metallic Gold:** `#D4A33D` (`--color-accent`)
- **Warm Ivory:** `#F8F5EF` (`--color-background`)
- **Charcoal:** `#292929` (`--color-text`)
- **Typography:** `Playfair Display` (headings), `Inter` (UI/body), `Noto Sans Tamil` (Tamil)

---

## Key Routes

### Public Pages
- `/` — Homepage (Hero, Event Info Strip, About, Highlights, Categories, Why Participate, How to Participate, Countdown, Gallery, FAQ, CTA, Footer)
- `/about` — About THEZAR
- `/events` — All Events (status filters + historical archive)
- `/events/cake-thiruvila` — Cake Thiruvila Event Microsite
- `/categories` & `/categories/[slug]` — Competition Categories & Details
- `/schedule` — Event Schedule
- `/rules` — Rules & Guidelines (printable)
- `/gallery` — Gallery with Lightbox
- `/faq` — Searchable FAQs
- `/contact` — Contact Us & Enquiry Form
- `/privacy-policy`, `/terms-and-conditions`, `/refund-policy` — Legal & Policy Pages

### Authentication, Registration & Payment
- `/login`, `/signup`, `/verify-otp` — Mobile OTP Authentication
- `/contestant/register` — 4-Step Registration Wizard (Save & Resume, ₹100.00 fee)
- `/payment`, `/payment/status`, `/registration-success` — Razorpay Checkout, Verification & Receipt

### Participant Portal
- `/dashboard`, `/dashboard/registration`, `/dashboard/pass`, `/dashboard/payments`, `/dashboard/profile`, `/dashboard/notifications`, `/dashboard/support`

### Admin Portal
- `/admin/login`, `/admin/dashboard`, `/admin/participants`, `/admin/payments`, `/admin/events`, `/admin/categories`, `/admin/scanner`, `/admin/attendance`, `/admin/announcements`, `/admin/gallery`, `/admin/enquiries`, `/admin/reports`, `/admin/settings`

---

## Local Development & Build

```bash
# Install dependencies
npm install

# Run web app in development
npm run dev:web

# Build web app for production
npm run build:web
```

---

## Database Setup (Supabase)
1. Apply migrations in `supabase/migrations/` in order (`001` through `004_cake_thiruvila_platform.sql`).
2. Run `supabase/seed_cake_thiruvila.sql` to seed Cake Thiruvila, draft categories, proposed schedule, and initial announcement.
3. Configure `.env.local` in `apps/web/` from `apps/web/.env.example`.

---

## Payment & Webhook Setup (Razorpay)
1. Set `NEXT_PUBLIC_RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` in environment variables.
2. Configure Razorpay Webhook URL to `https://<your-domain>/api/payments/webhook` for `payment.captured` and `payment.failed` events and set `RAZORPAY_WEBHOOK_SECRET`.
3. Server-side fee validation enforces `10000` paise (`₹100.00 INR`) on every order.

---

## Production Launch Checklist
- [ ] Set `SESSION_SECRET`, `QR_SIGNING_SECRET`, and `ADMIN_ACCESS_KEY` in Vercel environment variables.
- [ ] Configure live `NEXT_PUBLIC_RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `RAZORPAY_WEBHOOK_SECRET`.
- [ ] Configure SMS OTP provider (`MSG91_AUTH_KEY` or `TWILIO_ACCOUNT_SID`).
- [ ] Approve final policy copy on `/privacy-policy`, `/terms-and-conditions`, `/refund-policy`, and `/rules`.
- [ ] Set official Event Date and Venue in `/admin/events` when confirmed.
