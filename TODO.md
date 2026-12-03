# TODO — Razzak.shop

## 1. বাংলা-প্রথম branded website

- [x] Brand/page title `Razzak.shop`, বাংলা-প্রথম এবং mobile-responsive interface.
- [x] User-provided black/gold `client/public/razzak-shop-logo.webp` logo hero art হিসেবে ব্যবহার; কালো/সাদা/সোনালি palette.
- [x] Razzak-এর website designer হিসেবে ১৫ বছরের অভিজ্ঞতার পরিচিতি দেখানো.
- [x] Website services, process, FAQ ও order CTA দেখানো; landing/business/shop package এবং “আলোচনা সাপেক্ষে” মূল্য (invented price নয়).
- [x] Hosting/storage capacity `500 MB` হিসেবে দেখানো; কোন প্যাকেজে অন্তর্ভুক্ত বা কী মূল্যে—তা নিশ্চিত বলে দাবি নয়, প্রস্তাবে নিশ্চিত হবে.
- [x] Public contact হিসেবে user-given ফোন `01933166886`, email `Razzajkraj@gmail.com`, ও WhatsApp link.

## 2. Order intake ও persistence

- [x] Customer name, phone/email contact, service/package, optional budget, project details—এসবসহ form.
- [x] Bengali labels, validation, pending/error/success state; selected package form prefill.
- [x] Server-side validation; MySQL `orderRequests`-এ status/createdAt-সহ request save.
- [x] Generic form error/retry message; honeypot සහ submission throttling.

## 3. Private admin login/order dashboard

- [x] `/admin`-এ admin email/password login, session check/logout; public site-এ admin credential/order data নয়.
- [x] `ADMIN_LOGIN_EMAIL` ও `ADMIN_LOGIN_PASSWORD` protected environment secrets; code, Git, browser bundle বা logs-এ নয়.
- [x] Password salted `scrypt` hash database-এ, plaintext password নয়; session token random, database-এ SHA-256 hash/expiry, HttpOnly/Secure/SameSite=None cookie.
- [x] Admin-only bounded order listing; unauthenticated request থেকে private orders সুরক্ষিত.

## 4. Database, routes ও runtime

- [x] `orderRequests`, `adminUsers`, `adminSessions`-এর additive Drizzle migration; বিদ্যমান `users` ও idle-safe pool অক্ষুণ্ণ.
- [x] `client/public/manus-routes.json`-এ `/` ও `/admin`; HTTP response JSON.
- [x] Platform-managed development server; `/api/health` returns 2xx.
- [x] `pnpm check`, production `pnpm build`, `pnpm test`, database migration ও HTTP health/route validation সফল.
