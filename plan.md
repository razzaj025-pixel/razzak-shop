# Razzak.shop — বাস্তবায়ন ও ডিজাইন পরিকল্পনা

## পণ্য ও বাস্তবায়ন

Razzak.shop হবে বাংলা-প্রথম ওয়েবসাইট-তৈরির সার্ভিস সাইট। গ্রাহকরা সেবার ধরন ও প্রাথমিক প্যাকেজ দেখবেন, অর্ডার/প্রকল্প-অনুরোধ জমা দেবেন এবং ফোন, ইমেইল বা WhatsApp-এ যোগাযোগ করতে পারবেন। অর্ডার ডেটাবেসে থাকবে এবং `/admin`-এ শুধুমাত্র অ্যাডমিন লগইন করে দেখা যাবে। ব্যবহারকারীর দেওয়া পরিচিতি সাইটে Razzak-এর ওয়েবসাইট ডিজাইনে ১৫ বছরের অভিজ্ঞতা হিসেবে দেখানো হবে; দেওয়া কালো-সোনালি logo artwork hero-তে থাকবে।

- **Frontend:** বিদ্যমান React + TypeScript + Tailwind; responsive landing page-এ সেবা, প্যাকেজ, কাজের ধাপ, FAQ, contact ও order form। Wouter route `/admin`-এ পৃথক login এবং private order list.
- **Backend:** Express/tRPC; public Zod-validated order mutation, server-side login/session, authenticated order listing, bounded result, basic login/order rate limit, generic error messages.
- **Persistence:** Drizzle/MySQL-এ additive `orderRequests`, `adminUsers` (salted password hash) ও `adminSessions` (hashed opaque token, expiry)। বিদ্যমান MySQL idle-safe pool অক্ষুণ্ণ থাকবে।
- **Authentication:** `ADMIN_LOGIN_EMAIL` ও `ADMIN_LOGIN_PASSWORD` কেবল platform protected secrets-এ; source, database plaintext, client bundle, logs বা UI-তে নয়। `scrypt` salted password hash database-এ; random token-এর SHA-256 hash database-এ; app-specific HttpOnly/Secure/SameSite=None cookie. Manus OAuth contract অক্ষুণ্ণ।
- **Order data:** গ্রাহকের নাম, যোগাযোগের তথ্য, service, optional budget, details, status ও createdAt; শুধু authenticated admin order তালিকা পড়বে।
- **Contact/hosting:** public ফোন `01933166886`, ইমেইল `Razzajkraj@gmail.com` ও WhatsApp link. Admin login email-কে public contact ধরা হবে না। Hosting/storage capacity `500 MB`; কোন প্যাকেজে এটি কীভাবে অন্তর্ভুক্ত, তা প্রস্তাবে নিশ্চিত হবে। নির্দিষ্ট package price দেওয়া হয়নি বলে মূল্য “আলোচনা সাপেক্ষে”; invented price commitment নয়।
- **Routing:** `/` ও `/admin` route; Vite-র configured static directory `client/public/manus-routes.json`-এ route manifest. Bengali page metadata and Razzak.shop title.
- **Project structure:** `client/src/pages/Home.tsx`, `client/src/pages/Admin.tsx`, `client/src/index.css`, optimized `client/public/razzak-shop-logo.webp`, `client/public/manus-routes.json`, `drizzle/schema.ts`/migration, `server/db.ts`, `server/adminAuth.ts`, `server/routers.ts`.

## ডিজাইন

প্রাথমিক নকশা-দিকগুলোর মধ্যে ছিল **ডিজিটাল নীলনকশা** (নীল/সাদা, সম্ভাবনা 0.08), **উষ্ণ কারিগর** (সবুজ/অফ-হোয়াইট/কমলা, 0.07) এবং **ইঙ্ক-এডিটোরিয়াল** (কালি/উজ্জ্বল accent, 0.06)। প্রাথমিকভাবে ইঙ্ক-এডিটোরিয়াল বেছে নেওয়া হয়েছিল। ব্যবহারকারী পরবর্তীতে নিজস্ব কালো-সোনালি Razzak.shop logo দিয়েছেন; এটি এখন colour, logo treatment ও hero artwork-এর নির্দিষ্ট ব্র্যান্ড রেফারেন্স এবং আগের লেমন accent-কে প্রতিস্থাপন করে।

- **Design Movement:** premium editorial web studio—পরিষ্কার বাংলা টাইপের সঙ্গে কালো মার্বেল/সোনালি logo treatment.
- **Core Principles:** order action ও contact সহজে পাওয়া; mobile-এ সব readable; user-supplied brand artwork অক্ষতভাবে উপস্থাপন; fabricated review/price/contact নয়.
- **Color Philosophy:** কালি-কালো `#171A1C`, কাগজ-সাদা `#F7F7F2`, logo-প্রভাবিত সোনালি `#D7A93B`; সোনা CTA, border, icons ও highlights-এ সীমিত।
- **Layout Paradigm:** editorial split hero-তে বড় logo artwork ও Razzak profile; সেবা staggered list, package cards, স্পষ্ট order form; admin-এ সংক্ষিপ্ত তথ্যভিত্তিক table.
- **Signature Elements:** gold hairline, black/gold logo panel, order-reference micro-labels.
- **Interaction:** CTA form-এ স্ক্রল করে, package নির্বাচন form prefill করে; labels/error/success বাংলায়; admin login-এর পরই order data. Reduced-motion মানা হবে.
- **Typography:** Hind Siliguri (fallback Noto Sans Bengali/system) এবং Latin brand/accent-এ Manrope.
- **Brand Essence:** Razzak-এর ১৫ বছরের website-design অভিজ্ঞতায় তৈরি সহজ, ব্যক্তিগত ওয়েবসাইট-সেবা; নির্ভরযোগ্য, আধুনিক, আন্তরিক.
- **Voice:** সহজ ও সরাসরি—“আপনার আইডিয়াটা বলুন—পরিকল্পনাটা আমরা গুছিয়ে দিই।” / “অর্ডার পাঠান, পরের ধাপ নিয়ে কথা বলি।”
- **Wordmark/logo:** ব্যবহারকারীর দেওয়া artwork-ই মূল logo; browser title/accessible alt-এ Razzak.shop স্পষ্ট থাকবে।
