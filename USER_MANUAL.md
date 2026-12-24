# J-Cloud Website — User Navigation Guide

## Quick Start
The site is at: **https://site-eef67e11b52d49dba4fe0e2f8a5dce96.freebuff.page** (production)

---

## Top Navigation Bar
Always visible at the top of every page:

| Link | Purpose |
|------|---------|
| **J-Cloud logo** | Returns to homepage |
| **How it works** | Architecture & connection methods |
| **Download** | Get the Windows Server installer |
| **Pricing** | Compare Basic vs Premium plans |
| **Installation** | Step-by-step setup guide |
| **Docs** | Same as "How it works" |
| **About** | Company & product background |
| **Support** | Help, security, contact emails |
| **Legal** | Privacy, Terms, and all policies |

---

## Key Pages

### 🏠 Homepage (`/`)
- Hero: value proposition + CTA to Download
- Feature highlights (3 cards)
- Pricing preview
- Footer with all links

### ⬇️ Download (`/download`)
- **Active download button** → GitHub Releases (verified)
- SHA-256 checksum displayed
- Release notes & version info
- System requirements & installer filename
- Link to full release history on GitHub

### 💰 Pricing (`/pricing`)
- **Basic (Free)** — LAN only, 1 device
- **Premium (Paid)** — Relay, Cloudflare Tunnel, multiple devices
- Feature comparison table
- CTA to Download

### 🔧 Installation (`/installation`)
- Prerequisites checklist
- Step-by-step: Download → Install → Pair → Connect
- Troubleshooting common issues
- Pairing methods: LAN, Relay, Tunnel

### ❓ How It Works (`/how-it-works`)
- Architecture diagram (laptop ↔ phone)
- Connection methods explained
- Security model (pairing, encryption)
- Data flow: your files never leave your laptop

### ℹ️ About (`/about`)
- Mission & philosophy
- Team / operator info
- Why "your computer, your cloud"

### 🆘 Support (`/support`)
- Installation & pairing help
- Security reporting
- Contact emails (support, security, privacy, complaints)

### ⚖️ Legal (`/legal` + subpages)
- Privacy Policy
- Terms of Service
- Acceptable Use
- Cookies, Data Protection, EULA, Refunds, Security, Subscriptions, Complaints, Disclaimer

---

## Mobile Navigation
- Tap the **☰ hamburger menu** (top-right) to open the drawer
- All same links, stacked vertically
- "Download for Windows" button at bottom of drawer

---

## Footer (Every Page)
- Brand + tagline
- Product links (How it works, Download, Pricing, Installation)
- Resources (About, Support, Legal, 404)
- Legal links (Privacy, Terms)
- Copyright + legal disclaimer

---

## Tips
- **Download button** appears in header (top-right) and on Download page — both go to the same verified GitHub Release
- **Release verification**: The Download page shows a green shield ✅ with "Verified public release" and the SHA-256 checksum
- **External links** (GitHub, email) open in new tabs
- **No account needed** to browse — only the Windows Server installer requires download

---

## For Developers / Admins
- Site built with **Astro + Cloudflare Workers** (static output)
- Config: `src/config/downloads.js` (release details), `src/config/site.js` (site metadata), `src/config/legal.js` (contact emails)
- Deploy: `npm run build` → `sites_deploy` to preview/production