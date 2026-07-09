# IGO Franchise — Website Audit & Rebuild Summary (July 2026)

## 1. What was audited
All 25 HTML pages, the shared design system (`css/style.css`, 1,057 → 1,140+ lines), all JS modules, SEO tags, and conversion flow — benchmarked against DeHaat Franchise (closest direct competitor), IFFCO eBazar, Coromandel Gromor Mitra, BigHaat, AgroStar, FranchiseIndia/FranchiseBazar, and 2026 franchise-website conversion research. This builds on the existing `IGO-Franchise-Competitor-Audit-and-Action-Plan.docx`.

## 2. Key findings

**Strengths (already ahead of DeHaat):** interactive calculators, vertical comparison tool, Find-My-Fit quiz, knowledge center, anti-fraud FAQ notice, Problem→Opportunity→Solution block, Where-We-Operate section, structured data, solid responsive design system.

**Critical issues found and fixed:**

1. **Trust-damaging internal notes visible to visitors.** Text like "Placeholder partner names shown for layout — replace with real logos", "see the data-collection workbook", "draft template, pending legal review" appeared on index, about, gallery, success stories, compare, and all three legal pages. A prospect reading these loses confidence instantly. All converted to HTML comments (kept for the team) with professional visitor-facing copy in their place.
2. **Inconsistent claims.** Hero claimed "28+ States Covered" while the footprint section showed 4 active states. The hero stat was replaced with the monthly-income figure; the 28+ states claim now appears only in its accurate context (projects delivered) on the About page.
3. **Income figure buried.** DeHaat leads with "₹25,000–₹50,000/month". IGO's ₹35K–₹70K equivalent was hidden in an 0.78rem footnote. It now leads: hero trust row, a highlighted income strip above the plans on Home and Franchise Opportunities, and a per-plan "≈ ₹/month" chip on every plan card.
4. **No mobile apply CTA.** The header Apply button is hidden on phones and there was no persistent CTA (DeHaat pins one above the header). Added a sticky bottom apply bar, auto-injected on every page except Apply Now, appearing after 420px of scroll.
5. **Weak/awkward copy.** "One Franchise Gateway Into a 24-Division Agri Empire" → "Build a Profitable Agri Business — Without Building It Alone", plus benefit-led rewrites of the hero sub, intro, CTAs, meta title/description, and all disclaimer fine print (honest but professional).

## 3. Changes by file

- `css/style.css` — new components: sticky apply bar, income strip, plan-income chip, hero badges, assurance chips, unified `.fine-print` style.
- `js/script.js` — sticky mobile apply bar injection (site-wide via shared script).
- `index.html` — hero rewrite + trust badges, income strip, per-plan income chips, partner section reframed as "Ecosystem Network" (no fake company names), internal notes → comments, stronger final CTA, SEO title/description.
- `franchise-opportunities.html` — "Own an Agri Business from ₹4 Lakh" header, income strip, income chips, ROI cards reordered income-first, professional fine print, reassuring final CTA.
- `apply-now.html` — assurance chips above the form (free application, 24-hr response, no payment before agreement); doc-upload note made user-facing.
- `about.html`, `gallery.html`, `success-stories.html`, `compare.html`, `privacy.html`, `terms.html`, `refund-policy.html` — internal notes → comments, professional replacement copy.

## 4. Still blocked on real assets from IGO (unchanged from prior audit)
Real Formspree form ID (both forms still use `YOUR_FORM_ID`), verified partner/award logos and citations, real franchisee testimonials with contactable names, real photography (picsum stock in use, incl. og:image), confirmed state-wise presence, per-vertical brochures, a 60–90s founder/franchisee video, legal review of the three policy pages, and Hindi + one regional language for Home / Franchise / Apply / FAQ (Phase 3).

## 5. Sources
- https://dehaatfranchise.com/
- https://www.agrijob.in/agri-franchise-business-india-2026-brands-rural-distribution/
- https://arc4.com/resources/10-best-franchise-website-designs/
- https://comradeweb.com/blog/best-franchise-websites/
- https://www.elysiummg.com/franchise-development-website/
- https://www.flowvibe.studio/blog/top-10-trust-signals-that-increase-website-conversions
- Existing: IGO-Franchise-Competitor-Audit-and-Action-Plan.docx (July 2026)
