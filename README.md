FESAN SPORTS CLUB
=================

Play • Compete • Relax • Win

AI-powered sports club ERP, CRM and booking platform for a luxury indoor gaming and sports lounge in Althan, Surat. It handles court and table booking, memberships, tournaments, a cash wallet, loyalty and referrals, with WhatsApp and UPI payment flows.

This repository contains the production build (static site) prepared for Hostinger shared hosting.

FEATURES
--------

- Court / pool table booking with WhatsApp reservation links
- Membership tiers (VIP, Gold) with digital pass and QR code
- Tournament registration and management
- Fesan Cash Wallet, loyalty rewards and referral program
- UPI payment flow and invoices
- Admin / ERP and CRM dashboard
- Multi-branch / franchise management
- AI Concierge chat (peak-hour tips, availability suggestions)
- Installable PWA (dark and gold theme)
- SEO ready: Open Graph tags and Schema.org SportsActivityLocation data

TECH STACK
----------

- Single-page web app compiled with Vite (hashed assets in assets/)
- Static hosting on Apache (Hostinger), with .htaccess fallback to index.html
- Google Fonts: Bebas Neue, Montserrat, Poppins

PROJECT STRUCTURE
-----------------


.
├── index.html                # App entry, SEO and PWA meta
├── assets/                   # Compiled JS and CSS bundles
├── manifest.json             # PWA manifest
├── favicon.svg, icons.svg    # Icons
├── fesan-logo.png            # Logo
├── fesan-offer-flyer.jpg     # Offer poster
└── .htaccess                 # SPA routing rules


DEPLOYMENT (HOSTINGER)
----------------------

1. Log in to hPanel and open File Manager.
2. Upload the contents of this repo into public_html/ (not the folder itself).
3. Make sure .htaccess is uploaded (hidden file) so page refreshes do not give a 404.
4. Open your domain and check that the home page loads.

Any static host works the same way (Apache, Nginx with try_files $uri /index.html, Netlify, Vercel, Cloudflare Pages).

BEFORE GOING LIVE
-----------------

- Replace the placeholder phone number, UPI ID and address in index.html and in the app with the real club details.
- Add pwa-192.png and pwa-512.png to the root. manifest.json points to them, but they are not in this build.
- Update fesansportsclub.com links if your domain is different.

CONTACT
-------

FESAN SPORTS CLUB, Main Road, Near Green City, Althan, Surat, Gujarat 395017
Open daily, 9:00 AM to 11:00 PM
