<div align="center">
  <img src="public/favicon.ico" width="80" alt="BrandAPI Logo" />
  <h1>BrandAPI - The Ultimate Brand Data Platform</h1>
  <p><em>Complete website data. One request.</em></p>
</div>

---

**BrandAPI** is a high-performance, real-time intelligence API that replaces weeks of manual research and scraping. With a single API call to `api.brandapi.io/v2/brands/:domain`, you can fetch comprehensive data for over **44 Million brands**, including high-quality logos, brand colors, typography, and company metadata.

This repository contains the **premium, dark-themed landing page** designed to showcase the power of BrandAPI, acting as a direct competitor to platforms like Brandfetch.

## ✨ Why BrandAPI?
- **Stop Scraping Manually:** No more broken scrapers or inconsistent data formats.
- **Stop Stitching APIs:** Replaces the need to combine Clearbit (for logos), Hunter (for emails), and other services.
- **Always Updated:** Real-time fetching ensures that when a brand rebrands, your data updates instantly.

## 🚀 Key Features of the Landing Page
This landing page is built to convert, using a mix of state-of-the-art UI/UX patterns:

- **Live Interactive Demo:** Users can type a domain (e.g., `stripe.com`) and watch the UI fetch and render exact logos, hex colors, fonts, and metadata (Valuation, Industry) in real-time, accompanied by code snippets (JSON, cURL, Python, JS).
- **Glassmorphic Dark Theme:** A stunning UI using `bg-[#06080D]` as the base, layered with glowing `#C8FF57` (Volt) accents, smooth gradients, and blurred light blobs.
- **Scroll-Aware Components:** Navigation and floating UI elements dynamically show/hide based on user scroll behavior to maintain a distraction-free experience.
- **Framer Motion Animations:** Professional entrance animations, staggered grid reveals, and hover effects.
- **Developer-First Design:** Features IDE-like code blocks, terminal mockups, and one-click copy buttons to appeal directly to engineers.

## 🛠 Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, Server & Client Components)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) + Custom CSS Variables (`theme.css`)
- **Animations:** [Framer Motion](https://motion.dev/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **UI Primitives:** [Radix UI](https://www.radix-ui.com/)
- **Documentation:** [Mintlify](https://mintlify.com/) (Integrated into `/docs`)

## 📁 Repository Structure

```text
brandsapi-landing/
├── docs/                 # Mintlify API Documentation
├── public/               # Static assets
├── src/
│   ├── app/
│   │   ├── components/   # Contains Hero, LiveDemo, ProblemSection, FeaturedBrands, etc.
│   │   ├── page.tsx      # Main assembly file for the landing page
│   │   └── globals.css   # Main CSS entry point
│   └── styles/
│       └── theme.css     # Core Design System (CSS Variables for the Volt Dark Theme)
├── tailwind.config.*     # Tailwind v4 configuration
└── package.json          # Dependencies and scripts
```

## 🎯 Project Purpose

The primary objective of this project is to serve as a high-converting, state-of-the-art **marketing and demonstration platform** for the BrandAPI service. It is designed to accomplish the following goals:

1. **Educate Users:** Clearly communicate the pain points of manual brand data collection (scraping, stitching APIs) and present BrandAPI as the ultimate, single-call solution.
2. **Demonstrate Capability (Show, Don't Tell):** Provide an interactive playground where prospective users and developers can fetch real-time brand data (logos, typography, colors, and metadata) directly from the browser before they even sign up.
3. **Establish Premium Brand Identity:** Utilize a cutting-edge dark theme (Volt) with glassmorphic elements and high-quality animations to build trust and convey enterprise-grade reliability.
4. **Developer Experience (DX) Focus:** Cater directly to engineers with copy-pasteable code snippets, live terminal mockups, and seamless integration with comprehensive Mintlify API documentation.

Ultimately, this landing page is built to bridge the gap between complex data infrastructure and a simple, beautiful developer experience—turning visitors into API subscribers.

## 🤝 Contributing
Have ideas for better UI components or want to add a new section? Open an issue or submit a PR! 