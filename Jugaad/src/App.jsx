import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
// Note: All styles from jugaad_bazar.css are embedded below so this file previews
// standalone without bundler errors. In a local Vite project, you may alternatively
// remove <style>{APP_STYLES}</style> and uncomment: import './jugaad_bazar.css';

/* ==========================================================================
   1. EMBEDDED STYLESHEET (1:1 MATCH WITH jugaad_bazar.css)
   ========================================================================== */
const APP_STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

:root {
  --navy: #0F2537;
  --tangerine: #FF5E1A;
  --amber: #FF9E1B;
  --teal: #00B392;
  --purple: #6B4FD6;
  --bg: #F7F9FC;
  --white: #FFFFFF;
  --ink: #14202E;
  --muted: #5A6778;
  --line: #E2E8F0;
  --radius: 14px;
  --shadow: 0 8px 26px rgba(15, 37, 55, 0.07);
  --shadow-lg: 0 18px 44px rgba(15, 37, 55, 0.16);
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  background: var(--bg);
  color: var(--ink);
  font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 15px;
  line-height: 1.55;
  overflow-x: hidden;
}
h1, h2, h3, h4, .font-h { font-family: 'Montserrat', sans-serif; letter-spacing: -0.02em; }
button, input, select, textarea { font: inherit; color: inherit; }
button { cursor: pointer; }
a { color: inherit; text-decoration: none; }
img { max-width: 100%; display: block; }
.container { max-width: 1240px; margin: 0 auto; padding: 0 20px; }

/* TOP UTILITY BAR */
.util-bar { background: var(--navy); color: #D2DCE8; font-size: 13px; border-bottom: 1px solid rgba(255,255,255,0.08); }
.util-bar .container { display: flex; justify-content: space-between; align-items: center; padding-top: 8px; padding-bottom: 8px; gap: 12px; flex-wrap: wrap; }
.util-pill { display: inline-flex; align-items: center; gap: 6px; background: rgba(0, 179, 146, 0.16); color: #4CE2C6; padding: 2px 10px; border-radius: 999px; font-weight: 700; font-size: 11.5px; margin-right: 8px; }

/* STICKY HEADER & BRAND WORDMARK */
header.site-header { position: sticky; top: 0; z-index: 40; background: rgba(255, 255, 255, 0.96); backdrop-filter: blur(10px); border-bottom: 1px solid var(--line); box-shadow: 0 2px 12px rgba(15, 37, 55, 0.04); }
.header-inner { display: flex; align-items: center; gap: 14px; padding-top: 10px; padding-bottom: 10px; flex-wrap: wrap; }
.brand-link { display: inline-flex; align-items: center; gap: 10px; flex-shrink: 0; cursor: pointer; }
.brand-wordmark { display: flex; flex-direction: column; line-height: 1; }
.brand-title { font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 21px; letter-spacing: -0.02em; }
.grad-jugaad { background: linear-gradient(90deg, #0F2537 0%, #00B392 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.grad-jugaad-dark { background: linear-gradient(90deg, #FFFFFF 0%, #00B392 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.grad-bazar { background: linear-gradient(90deg, #FF9E1B 0%, #FF5E1A 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.brand-tag { font-family: 'Montserrat', sans-serif; font-size: 8.5px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--navy); margin-top: 4px; }

.search-box { flex: 1; min-width: 220px; display: flex; border: 2px solid var(--navy); border-radius: 12px; overflow: hidden; background: var(--white); transition: border-color 0.15s, box-shadow 0.15s; }
.search-box:focus-within { border-color: var(--tangerine); box-shadow: 0 0 0 3px rgba(255, 94, 26, 0.14); }
.search-box input { flex: 1; min-width: 0; border: 0; padding: 10px 14px; outline: none; font-size: 14.5px; }
.search-box button { border: 0; background: var(--navy); color: var(--white); font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 14px; padding: 0 18px; transition: background 0.15s; }
.search-box button:hover { background: #183954; }
.nav-actions { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
.nav-btn { border: 1px solid transparent; background: transparent; color: var(--navy); font-weight: 600; font-size: 14px; padding: 8px 11px; border-radius: 10px; display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; transition: background 0.15s, border-color 0.15s; }
.nav-btn:hover { background: var(--bg); border-color: var(--line); }
.badge-num { background: rgba(255, 94, 26, 0.12); color: var(--tangerine); font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 11.5px; padding: 1px 7px; border-radius: 999px; }
.acc-btn { border-color: var(--line); background: var(--bg); font-family: 'Montserrat', sans-serif; font-weight: 700; }
.plan-chip { background: var(--teal); color: var(--white); font-size: 10px; font-weight: 800; padding: 2px 6px; border-radius: 6px; letter-spacing: 0.04em; }
.sell-cta { border: 0; background: linear-gradient(135deg, var(--amber), var(--tangerine)); color: var(--white); font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 14px; padding: 10px 18px; border-radius: 11px; white-space: nowrap; box-shadow: 0 5px 15px rgba(255, 94, 26, 0.28); transition: transform 0.15s, box-shadow 0.15s; }
.sell-cta:hover { transform: translateY(-1px); box-shadow: 0 7px 20px rgba(255, 94, 26, 0.36); }

/* HERO SECTION */
.hero { background: linear-gradient(125deg, var(--navy) 52%, #123D54 100%); color: var(--white); position: relative; overflow: hidden; }
.hero-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 32px; align-items: center; padding-top: 52px; padding-bottom: 66px; }
.hero-eyebrow { color: #6CE4CE; font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 12.5px; letter-spacing: 0.14em; text-transform: uppercase; margin-bottom: 12px; }
.hero h1 { font-size: clamp(34px, 5vw, 58px); line-height: 1.06; font-weight: 800; margin-bottom: 16px; }
.hero h1 span { color: var(--tangerine); }
.hero p { color: #CFDCE8; font-size: 16.5px; max-width: 34em; margin-bottom: 26px; }
.hero-actions { display: flex; gap: 12px; flex-wrap: wrap; }
.btn-primary { border: 0; background: linear-gradient(135deg, var(--amber), var(--tangerine)); color: var(--white); font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 15px; padding: 13px 24px; border-radius: 12px; box-shadow: 0 8px 22px rgba(255, 94, 26, 0.3); transition: transform 0.15s; }
.btn-primary:hover { transform: translateY(-1px); }
.btn-outline-light { border: 2px solid rgba(255,255,255,0.45); background: rgba(255,255,255,0.06); color: var(--white); font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 15px; padding: 11px 22px; border-radius: 12px; transition: background 0.15s; }
.btn-outline-light:hover { background: rgba(255,255,255,0.16); }
.hero-visual { position: relative; }
.mosaic { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.mosaic img { width: 100%; aspect-ratio: 1 / 1.05; object-fit: cover; border-radius: 18px; background: #1B3B54; border: 2px solid rgba(255,255,255,0.14); }
.mosaic img:nth-child(odd) { transform: translateY(-10px); }
.mosaic img:nth-child(even) { transform: translateY(10px); }
.float-badge { position: absolute; background: var(--white); color: var(--ink); border-radius: 14px; padding: 11px 16px; box-shadow: 0 12px 30px rgba(0, 0, 0, 0.28); line-height: 1.2; }
.float-badge b { display: block; font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 16px; color: var(--navy); }
.float-badge span { font-size: 12.5px; color: var(--muted); }
.fb-left { left: -14px; bottom: 24px; }
.fb-right { right: -10px; top: 10px; }

/* CATEGORY STRIP & TRUST PILLARS */
.cat-strip { display: grid; grid-template-columns: repeat(7, 1fr); gap: 12px; margin-top: -28px; position: relative; z-index: 5; }
.cat-card { background: var(--white); border: 1.5px solid var(--line); border-radius: 16px; padding: 14px; text-align: left; box-shadow: var(--shadow); transition: border-color 0.15s, transform 0.15s; }
.cat-card:hover, .cat-card.active { border-color: var(--tangerine); transform: translateY(-2px); }
.cat-icon { width: 38px; height: 38px; border-radius: 11px; display: grid; place-items: center; margin-bottom: 10px; }
.cat-icon svg { width: 21px; height: 21px; stroke: var(--white); fill: none; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.cat-card b { display: block; font-family: 'Montserrat', sans-serif; font-size: 13.5px; font-weight: 700; color: var(--navy); }
.cat-card small { font-size: 12px; color: var(--muted); }
.trust-strip { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin: 26px 0 30px; }
.trust-item { background: var(--white); border: 1px solid var(--line); border-radius: 14px; padding: 14px 16px; display: flex; align-items: center; gap: 12px; font-size: 13.5px; color: var(--muted); }
.trust-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--teal); flex-shrink: 0; }
.trust-item b { display: block; font-family: 'Montserrat', sans-serif; color: var(--navy); font-size: 14px; }

/* MARKETPLACE LAYOUT & FILTERS */
.market-layout { display: grid; grid-template-columns: 255px 1fr; gap: 24px; padding-bottom: 48px; scroll-margin-top: 90px; }
.sidebar { background: var(--white); border: 1px solid var(--line); border-radius: 16px; padding: 20px; align-self: start; position: sticky; top: 90px; box-shadow: var(--shadow); }
.sidebar h3 { font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); margin: 18px 0 8px; }
.sidebar h3:first-child { margin-top: 0; }
.check-list label { display: flex; align-items: center; gap: 9px; padding: 4px 0; font-size: 14px; cursor: pointer; }
.check-list input { accent-color: var(--tangerine); width: 16px; height: 16px; }
.check-list small { margin-left: auto; color: var(--muted); font-size: 12px; }
.field-input, .field-select, .field-textarea { width: 100%; background: var(--white); border: 1.5px solid var(--line); border-radius: 10px; padding: 9px 12px; font-size: 14px; outline: none; transition: border-color 0.15s; }
.field-input:focus, .field-select:focus, .field-textarea:focus { border-color: var(--navy); }
input[type="range"] { width: 100%; accent-color: var(--tangerine); cursor: pointer; }
.feed-header { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 16px; }
.feed-header h2 { font-size: 24px; color: var(--navy); }
.feed-controls { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.feed-controls .field-select { width: auto; }
.mobile-filter-btn { display: none; }

/* PRODUCT CARDS GRID */
.product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; }
.p-card { background: var(--white); border: 1px solid var(--line); border-radius: 16px; overflow: hidden; cursor: pointer; position: relative; display: flex; flex-direction: column; transition: transform 0.18s, box-shadow 0.18s, border-color 0.18s; }
.p-card:hover { transform: translateY(-3px); border-color: var(--navy); box-shadow: var(--shadow-lg); }
.p-img-wrap { aspect-ratio: 4 / 3; background: #E9EFF6; position: relative; overflow: hidden; }
.p-img-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s; }
.p-card:hover .p-img-wrap img { transform: scale(1.03); }
.p-badge { position: absolute; top: 10px; left: 10px; font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 11px; padding: 4px 9px; border-radius: 7px; color: var(--white); background: var(--teal); }
.p-badge.used { background: var(--tangerine); }
.p-promo { position: absolute; bottom: 10px; left: 10px; font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 11px; padding: 4px 9px; border-radius: 7px; background: var(--purple); color: var(--white); }
.p-save-pct { position: absolute; bottom: 10px; right: 10px; background: rgba(15, 37, 55, 0.86); color: #6CE4CE; font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 11px; padding: 3px 8px; border-radius: 7px; }
.p-sold-overlay { position: absolute; inset: 0; background: rgba(15, 37, 55, 0.72); color: var(--white); display: grid; place-items: center; font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 20px; letter-spacing: 0.12em; }
.p-wish-btn { position: absolute; top: 8px; right: 8px; width: 34px; height: 34px; border: 0; border-radius: 50%; background: rgba(255,255,255,0.95); color: var(--tangerine); font-size: 17px; box-shadow: 0 2px 8px rgba(0,0,0,0.16); z-index: 2; display: grid; place-items: center; }
.p-body { padding: 13px 14px 15px; flex: 1; display: flex; flex-direction: column; }
.p-price { font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 19px; color: var(--navy); }
.p-price s { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 500; font-size: 13px; color: var(--muted); margin-left: 6px; }
.p-title { font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 600; font-size: 14.5px; color: var(--ink); margin: 4px 0 6px; line-height: 1.35; }
.p-meta { font-size: 12.5px; color: var(--muted); margin-top: auto; }

/* PAGINATION */
.pagination-bar { display: flex; justify-content: center; align-items: center; gap: 8px; margin-top: 24px; flex-wrap: wrap; }
.page-btn { border: 1.5px solid var(--line); background: var(--white); color: var(--navy); font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 13px; padding: 8px 13px; border-radius: 10px; transition: all 0.15s; }
.page-btn:hover { border-color: var(--navy); }
.page-btn.active { background: var(--navy); border-color: var(--navy); color: var(--white); }
.page-btn.show-all { border-color: var(--tangerine); color: var(--tangerine); }
.page-btn.show-all.active { background: var(--tangerine); color: var(--white); }

/* SECTIONS */
.section { padding: 54px 0; }
.section-white { background: var(--white); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.section-title { font-size: 30px; color: var(--navy); margin-bottom: 8px; }
.section-lead { color: var(--muted); max-width: 46em; margin-bottom: 26px; font-size: 15.5px; }
.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
.info-card { background: var(--white); border: 1px solid var(--line); border-radius: 16px; padding: 22px; box-shadow: var(--shadow); }
.section-white .info-card { background: var(--bg); box-shadow: none; }
.info-num { width: 36px; height: 36px; border-radius: 10px; display: grid; place-items: center; color: var(--white); font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 15px; margin-bottom: 12px; }
.info-card h3 { font-size: 17px; color: var(--navy); margin-bottom: 6px; }
.info-card p { font-size: 14.5px; color: var(--muted); }
.step-list { list-style: none; }
.step-list li { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 12px; font-size: 14.5px; color: #2A3848; }
.step-list li b { width: 26px; height: 26px; border-radius: 50%; background: var(--navy); color: var(--white); display: grid; place-items: center; font-family: 'Montserrat', sans-serif; font-size: 12.5px; flex-shrink: 0; }

/* MEMBERSHIP PLANS */
.mem-controls { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px; margin-bottom: 28px; }
.seg-group { display: inline-flex; background: var(--white); border: 1.5px solid var(--line); border-radius: 12px; padding: 4px; gap: 4px; }
.seg-btn { border: 0; background: transparent; color: var(--muted); font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 13.5px; padding: 9px 18px; border-radius: 9px; display: inline-flex; align-items: center; gap: 7px; transition: all 0.15s; }
.seg-btn.active { background: var(--navy); color: var(--white); }
.seg-btn.cycle-active { background: var(--tangerine); color: var(--white); }
.save-pill { background: var(--teal); color: var(--white); font-size: 10.5px; font-weight: 800; padding: 2px 7px; border-radius: 999px; text-transform: uppercase; }
.plan-card { background: var(--white); border: 1.5px solid var(--line); border-radius: 18px; padding: 26px 24px; position: relative; display: flex; flex-direction: column; box-shadow: var(--shadow); transition: transform 0.18s; }
.plan-card:hover { transform: translateY(-3px); }
.plan-card.popular { border-color: var(--tangerine); box-shadow: 0 14px 34px rgba(255, 94, 26, 0.14); }
.plan-card.is-active { border-color: var(--teal); box-shadow: 0 14px 34px rgba(0, 179, 146, 0.16); }
.plan-ribbon { position: absolute; top: -12px; right: 18px; background: linear-gradient(135deg, var(--amber), var(--tangerine)); color: var(--white); font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em; padding: 4px 12px; border-radius: 999px; }
.plan-ribbon.active-rib { background: var(--teal); }
.plan-name { font-size: 20px; color: var(--navy); margin-bottom: 6px; }
.plan-price-row { display: flex; align-items: baseline; gap: 6px; margin: 10px 0 16px; padding-bottom: 14px; border-bottom: 1px solid var(--line); }
.plan-price { font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 34px; color: var(--navy); }
.plan-period { font-size: 13.5px; color: var(--muted); font-weight: 600; }
.plan-strike { font-size: 14px; color: var(--muted); text-decoration: line-through; margin-left: 6px; }
.plan-features { list-style: none; margin-bottom: 22px; flex: 1; }
.plan-features li { display: flex; align-items: flex-start; gap: 9px; font-size: 14px; color: #2B3949; margin-bottom: 9px; }
.plan-features li::before { content: "✓"; color: var(--teal); font-weight: 800; flex-shrink: 0; }

/* FAQ, CTA & FOOTER */
.faq-wrap { max-width: 820px; margin: 0 auto; }
details.faq-item { background: var(--white); border: 1px solid var(--line); border-radius: 14px; padding: 16px 20px; margin-bottom: 10px; }
details.faq-item summary { font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 15.5px; color: var(--navy); cursor: pointer; }
details.faq-item p { color: var(--muted); margin-top: 8px; font-size: 14.5px; }
.cta-banner { background: linear-gradient(125deg, var(--amber) 0%, var(--tangerine) 100%); color: var(--white); border-radius: 22px; padding: 34px 36px; margin: 10px auto 48px; display: flex; justify-content: space-between; align-items: center; gap: 20px; flex-wrap: wrap; box-shadow: 0 14px 32px rgba(255, 94, 26, 0.25); }
.cta-banner h2 { font-size: 28px; margin-bottom: 4px; }
.cta-banner p { color: rgba(255,255,255,0.92); font-size: 15.5px; }
.btn-navy { border: 0; background: var(--navy); color: var(--white); font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 15px; padding: 13px 24px; border-radius: 12px; }
.btn-navy:hover { background: #173752; }
footer.site-footer { background: var(--navy); color: #B9C8D9; padding: 46px 0 24px; font-size: 14px; }
.footer-grid { display: grid; grid-template-columns: 1.5fr 1fr 1fr 1.3fr; gap: 28px; }
.site-footer h4 { color: var(--white); font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 12px; }
.site-footer a, .footer-link { display: block; background: none; border: 0; padding: 4px 0; color: #B9C8D9; text-align: left; font-size: 14px; }
.site-footer a:hover, .footer-link:hover { color: var(--amber); }
.footer-bottom { border-top: 1px solid rgba(255,255,255,0.12); margin-top: 30px; padding-top: 18px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; font-size: 12.5px; color: #8EA3B8; }

/* BUTTONS */
.btn { border: 1.5px solid var(--navy); background: var(--white); color: var(--navy); border-radius: 11px; padding: 9px 15px; font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 13.5px; display: inline-flex; align-items: center; justify-content: center; gap: 6px; transition: all 0.15s; }
.btn:hover { background: var(--bg); }
.btn.solid-navy { background: var(--navy); color: var(--white); }
.btn.solid-navy:hover { background: #173752; }
.btn.solid-orange { background: linear-gradient(135deg, var(--amber), var(--tangerine)); border-color: var(--tangerine); color: var(--white); }
.btn.solid-teal { background: var(--teal); border-color: var(--teal); color: var(--white); }
.btn.danger { border-color: #DC2626; color: #DC2626; }
.btn.danger:hover { background: #FEF2F2; }
.btn:disabled { opacity: 0.45; cursor: not-allowed; }
.btn-row { display: flex; gap: 9px; flex-wrap: wrap; margin-top: 16px; }

/* MODALS, AUTH & OTP */
.modal-overlay { position: fixed; inset: 0; background: rgba(15, 37, 55, 0.72); backdrop-filter: blur(4px); display: none; overflow-y: auto; padding: 4vh 16px; z-index: 60; }
.modal-overlay.open { display: block; }
.modal-box { background: var(--white); border-radius: 20px; max-width: 900px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; position: relative; overflow: hidden; box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35); }
.modal-box.single { grid-template-columns: 1fr; max-width: 520px; }
.modal-close { position: absolute; top: 12px; right: 12px; z-index: 5; width: 36px; height: 36px; border-radius: 50%; border: 0; background: rgba(255,255,255,0.95); color: var(--navy); font-size: 20px; font-weight: 700; box-shadow: 0 2px 10px rgba(0,0,0,0.18); }
.modal-gallery { background: #E9EFF6; display: flex; flex-direction: column; min-height: 320px; }
.modal-main-img { flex: 1; min-height: 300px; }
.modal-main-img img { width: 100%; height: 100%; max-height: 460px; object-fit: cover; }
.modal-thumbs { display: flex; gap: 8px; padding: 10px; background: var(--white); }
.modal-thumbs img { width: 58px; height: 58px; object-fit: cover; border-radius: 8px; cursor: pointer; opacity: 0.6; border: 2px solid transparent; }
.modal-thumbs img.active { opacity: 1; border-color: var(--tangerine); }
.modal-content { padding: 26px; }
.modal-tag { display: inline-block; background: rgba(0, 179, 146, 0.14); color: #00826A; font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 11.5px; padding: 4px 10px; border-radius: 7px; margin-bottom: 8px; }
.modal-content h2 { font-size: 24px; color: var(--navy); margin-bottom: 6px; }
.modal-price { font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 30px; color: var(--navy); margin: 6px 0 10px; }
.modal-price s { font-size: 15px; font-weight: 500; color: var(--muted); margin-left: 8px; }
.detail-box { background: var(--bg); border: 1px solid var(--line); border-radius: 12px; padding: 12px 14px; margin-top: 12px; font-size: 14px; line-height: 1.7; }
.detail-box a { color: var(--tangerine); font-weight: 700; text-decoration: underline; }
.form-label { display: block; font-size: 12.5px; font-weight: 700; color: var(--navy); margin: 12px 0 4px; }
.form-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.field-err { color: #DC2626; font-size: 12px; font-weight: 600; margin-top: 4px; min-height: 16px; }
.phone-wrap { display: flex; border: 1.5px solid var(--line); border-radius: 10px; overflow: hidden; background: var(--white); }
.phone-wrap:focus-within { border-color: var(--navy); }
.phone-prefix { background: var(--bg); border-right: 1px solid var(--line); padding: 9px 12px; font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 13.5px; color: var(--navy); }
.phone-wrap input { border: 0; padding: 9px 12px; flex: 1; outline: none; font-size: 14px; }
.pw-wrap { position: relative; display: flex; align-items: center; }
.pw-wrap input { padding-right: 68px; }
.pw-toggle { position: absolute; right: 8px; border: 0; background: var(--bg); color: var(--navy); font-size: 12px; font-weight: 700; padding: 5px 10px; border-radius: 7px; }
.captcha-row { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
#captcha-canvas { border: 1.5px solid var(--line); border-radius: 10px; background: var(--bg); }
.demo-fill-link { background: none; border: 0; color: var(--teal); font-size: 12.5px; font-weight: 700; text-decoration: underline; padding: 0; margin-top: 6px; }

.auth-tabs { display: grid; grid-template-columns: 1fr 1fr; background: var(--bg); border: 1px solid var(--line); border-radius: 12px; padding: 4px; gap: 4px; margin-bottom: 14px; }
.auth-tabs button { border: 0; background: transparent; padding: 9px 12px; border-radius: 9px; font-family: 'Montserrat', sans-serif; font-size: 13.5px; font-weight: 700; color: var(--muted); transition: all 0.15s; }
.auth-tabs button.active { background: var(--navy); color: var(--white); box-shadow: 0 2px 8px rgba(15, 37, 55, 0.16); }
.otp-demo-banner { display: flex; justify-content: space-between; align-items: center; gap: 10px; background: rgba(0, 179, 146, 0.12); border: 1px solid rgba(0, 179, 146, 0.35); border-left: 4px solid var(--teal); border-radius: 10px; padding: 10px 14px; font-size: 13.5px; color: var(--navy); margin: 10px 0 12px; }
.otp-demo-banner strong { font-family: 'Montserrat', sans-serif; letter-spacing: 0.16em; color: #00826A; font-size: 15px; }
.otp-autofill-btn { border: 0; background: var(--teal); color: var(--white); font-family: 'Montserrat', sans-serif; font-size: 12px; font-weight: 700; padding: 5px 10px; border-radius: 7px; white-space: nowrap; }
.otp-boxes { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; margin-top: 6px; }
.otp-digit { height: 50px; width: 100%; text-align: center; font-family: 'Montserrat', sans-serif; font-size: 20px; font-weight: 800; color: var(--navy); border: 1.5px solid var(--line); border-radius: 10px; background: var(--white); outline: none; transition: border-color 0.15s, box-shadow 0.15s; }
.otp-digit:focus { border-color: var(--tangerine); box-shadow: 0 0 0 3px rgba(255, 94, 26, 0.16); }
.otp-meta-row { display: flex; justify-content: space-between; align-items: center; margin-top: 12px; font-size: 13px; color: var(--muted); }
.otp-link-btn { border: 0; background: none; color: var(--tangerine); font-weight: 700; font-size: 13px; padding: 0; }
.otp-link-btn:hover { text-decoration: underline; }
.otp-verified-badge { display: inline-flex; align-items: center; gap: 4px; background: rgba(0, 179, 146, 0.16); color: #007F67; font-size: 11px; font-weight: 800; padding: 2px 8px; border-radius: 999px; margin-left: 6px; vertical-align: middle; }

/* SLIDE-OVER DRAWER & CHAT */
.drawer-backdrop { position: fixed; inset: 0; background: rgba(15, 37, 55, 0.45); display: none; z-index: 65; }
.drawer-backdrop.open { display: block; }
.drawer-panel { position: fixed; top: 0; right: 0; bottom: 0; width: min(430px, 100%); background: var(--white); z-index: 70; padding: 20px; display: flex; flex-direction: column; transform: translateX(100%); transition: transform 0.24s ease; box-shadow: -12px 0 36px rgba(0, 0, 0, 0.22); }
.drawer-panel.open { transform: translateX(0); }
.drawer-head { display: flex; justify-content: space-between; align-items: center; padding-bottom: 12px; border-bottom: 1px solid var(--line); }
.drawer-head h2 { font-size: 20px; color: var(--navy); }
.drawer-list { flex: 1; overflow-y: auto; margin: 12px 0; display: flex; flex-direction: column; gap: 10px; }
.list-row { display: flex; align-items: center; gap: 12px; padding: 10px; border: 1px solid var(--line); border-radius: 12px; cursor: pointer; transition: border-color 0.15s; }
.list-row:hover { border-color: var(--navy); }
.list-row img { width: 54px; height: 54px; border-radius: 9px; object-fit: cover; flex-shrink: 0; }
.list-row-info { flex: 1; min-width: 0; }
.list-row-info b { display: block; font-size: 14px; color: var(--navy); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.list-row-info span { font-size: 12.5px; color: var(--muted); }
.chat-ctx { background: var(--bg); border: 1px solid var(--line); border-radius: 10px; padding: 9px 12px; font-size: 13px; color: var(--muted); margin-top: 10px; }
.bubble { max-width: 82%; padding: 10px 13px; border-radius: 14px; font-size: 14px; line-height: 1.45; word-wrap: break-word; }
.bubble.me { align-self: flex-end; background: var(--navy); color: var(--white); border-bottom-right-radius: 4px; }
.bubble.them { align-self: flex-start; background: var(--bg); border: 1px solid var(--line); color: var(--ink); border-bottom-left-radius: 4px; }
.chat-form { display: flex; gap: 8px; padding-top: 8px; border-top: 1px solid var(--line); }
.chat-form input { flex: 1; border: 1.5px solid var(--line); border-radius: 10px; padding: 10px 12px; outline: none; }
.chat-form input:focus { border-color: var(--navy); }
.profile-card { background: var(--bg); border: 1px solid var(--line); border-radius: 12px; padding: 13px 14px; margin-top: 10px; font-size: 13.5px; }
.profile-badges { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.p-pill { font-size: 11px; font-weight: 700; padding: 3px 9px; border-radius: 999px; background: rgba(0, 179, 146, 0.14); color: #007F67; }
.p-pill.seller { background: rgba(255, 94, 26, 0.14); color: #C94108; }

/* TOAST */
.toast { position: fixed; left: 50%; bottom: 22px; transform: translateX(-50%); background: var(--navy); color: var(--white); padding: 12px 22px; border-radius: 12px; font-size: 14px; font-weight: 600; z-index: 95; box-shadow: 0 12px 30px rgba(0,0,0,0.28); max-width: 90vw; text-align: center; }

/* RESPONSIVE */
@media (max-width: 1080px) {
  .cat-strip { grid-template-columns: repeat(4, 1fr); }
  .trust-strip, .grid-4 { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 900px) {
  .hero-grid { grid-template-columns: 1fr; padding-top: 34px; padding-bottom: 48px; }
  .hero-visual { display: none; }
  .market-layout { grid-template-columns: 1fr; }
  .sidebar { display: none; position: static; }
  .sidebar.open { display: block; }
  .mobile-filter-btn { display: inline-flex; }
  .modal-box { grid-template-columns: 1fr; }
  .grid-3, .grid-2 { grid-template-columns: 1fr; }
  .footer-grid { grid-template-columns: 1fr 1fr; }
  .search-box { order: 9; flex-basis: 100%; }
}
@media (max-width: 600px) {
  .cat-strip { grid-template-columns: repeat(2, 1fr); }
  .trust-strip, .grid-4, .footer-grid { grid-template-columns: 1fr; }
  .brand-title { font-size: 17px; }
  .brand-tag { display: none; }
  .nav-btn span.hide-sm { display: none; }
  .cta-banner { padding: 24px; }
  .form-row-2 { grid-template-columns: 1fr; }
}
`;

/* ==========================================================================
   2. CONSTANTS, CATEGORIES, MEMBERSHIP PLANS & 54 KOLKATA LISTINGS
   ========================================================================== */
const px = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=700`;

const fmtINR = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');

const CAT_COLORS = {
  Electronics: '#00B392',
  Books: '#0F2537',
  'Home Accessories': '#FF5E1A',
  Furniture: '#6B4FD6',
  Kitchen: '#00B392',
  Sports: '#0F2537',
  Other: '#FF9E1B',
};

const CATEGORIES = [
  ['Electronics', '#00B392', 'M4 5h16v11H4zM8 20h8M12 16v4'],
  ['Books', '#0F2537', 'M4 4h6a2 2 0 012 2v14a2 2 0 00-2-2H4zM20 4h-6a2 2 0 00-2 2v14a2 2 0 012-2h6z'],
  ['Home Accessories', '#FF5E1A', 'M3 11l9-7 9 7v9H3zM9 20v-6h6v6'],
  ['Furniture', '#6B4FD6', 'M4 11V8a2 2 0 012-2h12a2 2 0 012 2v3M2 13h20v4H2zM4 17v3M20 17v3'],
  ['Kitchen', '#00B392', 'M4 11h16M6 11a6 6 0 0112 0M9 17v3M15 17v3'],
  ['Sports', '#0F2537', 'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 4 3 14 0 18'],
  ['Other', '#FF9E1B', 'M4 7h16M4 12h16M4 17h10'],
];

const CONDITIONS = ['New', 'Like New', 'Good', 'Fair'];
const LOCATIONS = [
  'Park Street', 'Salt Lake', 'New Town', 'Ballygunge', 'Behala',
  'Howrah', 'Dum Dum', 'Jadavpur', 'Gariahat', 'College Street',
];
const REPORT_REASONS = [
  'Prohibited or unsafe item',
  'Misleading description or photos',
  'Suspected scam',
  'Duplicate listing',
  'Other',
];
const SELLER_REPLIES = [
  'Hi! Yes, this item is still available in Kolkata.',
  'Thanks for messaging. You can inspect it in person before paying.',
  'The price is slightly negotiable for a quick local pickup.',
  'Sure! Which area in Kolkata are you coming from?',
];

function makeFallbackSvg(cat) {
  const bg = CAT_COLORS[cat] || '#0F2537';
  const safeCat = String(cat || 'Jugaad Bazar').replace(/[<>&"']/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
    <rect width="600" height="450" fill="${bg}"/>
    <circle cx="300" cy="185" r="54" fill="rgba(255,255,255,0.16)"/>
    <text x="300" y="198" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="34" font-weight="700">JB</text>
    <text x="300" y="285" text-anchor="middle" fill="#FFFFFF" font-family="Arial,sans-serif" font-size="24" font-weight="700">${safeCat}</text>
    <text x="300" y="318" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-family="Arial,sans-serif" font-size="14">Jugaad Bazar · Kolkata</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// 54 realistic Kolkata pre-owned & new listings
// [title, category, type, price, orig, cond, loc, seller, desc, defects, pexelsId, promoted]
const RAW_SEED = [
  // Electronics (9)
  ['Nikon FM2 film camera', 'Electronics', 'Used', 12500, 34000, 'Good', 'Park Street', 'Ankita Dey', 'Mechanical SLR with 50mm lens. Light seals replaced and shutter fires cleanly.', 'Small scuff on top plate.', 11264343, true],
  ['Vinyl turntable with 20 records', 'Electronics', 'Used', 8400, 21000, 'Like New', 'Ballygunge', 'Dev Sen', 'Belt-drive player in great working order with a box of classic vinyl records.', 'None declared', 8336013, false],
  ['Slim work laptop 8GB RAM', 'Electronics', 'Used', 17500, 52000, 'Good', 'New Town', 'Priya Bose', '5-hour battery backup, 256GB SSD, fresh OS install with original charger.', 'Light scratch near left hinge.', 3847509, true],
  ['Sony WH-1000XM4 headphones', 'Electronics', 'Used', 11800, 24990, 'Like New', 'Salt Lake', 'Rohan Mitra', 'Active noise cancellation with original carry case and USB-C cable.', 'Light crease on earpads.', 3394650, false],
  ['iPad 9th Gen 64GB Wi-Fi', 'Electronics', 'Used', 18500, 32900, 'Good', 'Gariahat', 'Sneha Gupta', 'Great for notes and streaming. Tempered glass applied plus magnetic cover.', 'Tiny nick near charging port.', 1334597, false],
  ['Canon EOS 1500D DSLR kit', 'Electronics', 'Used', 21500, 41995, 'Like New', 'Park Street', 'Ayan Banerjee', '24.1MP DSLR with 18-55mm kit lens, battery charger, and padded camera bag.', 'None declared', 51383, false],
  ['LG 24-inch IPS monitor', 'Electronics', 'Used', 5400, 12500, 'Good', 'Jadavpur', 'Subham Roy', 'Full HD 75Hz borderless IPS panel with HDMI port and zero dead pixels.', 'Minor scuff on rear panel.', 1714208, false],
  ['Mechanical gaming keyboard RGB', 'Electronics', 'Used', 1950, 4500, 'Like New', 'New Town', 'Hridam Ghosh', 'Compact 87-key backlit mechanical keyboard with tactile blue switches.', 'None declared', 1772123, false],
  ['JBL Flip 6 Bluetooth speaker', 'Electronics', 'Used', 4800, 11999, 'Good', 'Dum Dum', 'Tania Dutta', 'Waterproof portable speaker with deep bass and 12-hour playtime.', 'Light mark on fabric mesh.', 1279107, false],

  // Books (8)
  ['Set of 40 classic paperbacks', 'Books', 'Used', 1800, 8000, 'Good', 'College Street', 'Ishita Roy', 'Fiction, mystery, and poetry collection in one neat box. Great starter library.', 'A few underlined pages.', 20566078, false],
  ['BCA & Engineering semester textbooks', 'Books', 'Used', 900, 2400, 'Good', 'Gariahat', 'Ritu Das', 'Core DBMS, Operating Systems, and Data Structures textbooks with clean spines.', 'Pencil notes in two chapters.', 9718555, false],
  ['UPSC & WBCS prep complete set', 'Books', 'Used', 1450, 4200, 'Good', 'College Street', 'Arnab Mukherjee', 'Polity, Modern History, Geography, and solved previous year papers.', 'Highlighted key points.', 159711, false],
  ['Harry Potter 7-book hardcover box', 'Books', 'Used', 2800, 6999, 'Like New', 'Park Street', 'Meghna Saha', 'Complete Bloomsbury hardcover edition with original collector slipcase.', 'Minor corner wear on box.', 694740, false],
  ['Bengali Sahitya Samagra collection', 'Books', 'Used', 1100, 2900, 'Good', 'Jadavpur', 'Trisha Das', 'Selected works of Rabindranath Tagore, Satyajit Ray, and Sarat Chandra.', 'Name written on flyleaf.', 256450, false],
  ['Clean Code & DSA coding bundle', 'Books', 'Used', 1350, 3400, 'Like New', 'Salt Lake', 'Koushik Sen', 'Essential software engineering and interview prep books for CS students.', 'None declared', 1181671, false],
  ['Medical NEET reference guides', 'Books', 'Used', 950, 2600, 'Fair', 'Howrah', 'Suman Mondal', 'Biology, Physics, and Organic Chemistry MCQ banks with formula sheets.', 'Dog-eared corners on Bio Vol 1.', 267586, false],
  ['Graphic novel & manga 12-pack', 'Books', 'New', 1600, 3600, 'New', 'Dum Dum', 'Sneha Paul', 'Crisp unread manga volumes received as a duplicate birthday gift.', 'None declared', 3747468, false],

  // Home Accessories (7)
  ['Brass vintage desk lamp', 'Home Accessories', 'Used', 1300, 3800, 'Fair', 'Jadavpur', 'Kabir Ghosh', 'Warm LED bulb included, heavy weighted base, and smooth toggle switch.', 'Small dent on base rim.', 5824536, false],
  ['Hand-painted ceramic vase', 'Home Accessories', 'New', 900, 1500, 'New', 'Ballygunge', 'Noor Ahmed', '30 cm artisan floral ceramic vase. Never used, still in protective box.', 'None declared', 36312202, false],
  ['Full-length teak wall mirror', 'Home Accessories', 'Used', 2600, 6200, 'Good', 'Gariahat', 'Aditi Chatterjee', '5.5 ft solid teak-framed dressing mirror with rear wall-mount hooks.', 'Tiny scratch on lower frame.', 6585757, false],
  ['Handwoven jute area rug 5x7ft', 'Home Accessories', 'Used', 2100, 5200, 'Like New', 'Salt Lake', 'Poulomi Ray', 'Natural braided Bengal jute rug. Freshly cleaned, pet-free home.', 'None declared', 6489107, false],
  ['Terracotta planter set of 6', 'Home Accessories', 'Used', 650, 1500, 'Good', 'Howrah', 'Bikramjit Pal', 'Breathable clay balcony pots with drainage holes and matching saucers.', 'Light water mineral marks.', 4503273, false],
  ['Warm LED floor standing lamp', 'Home Accessories', 'Used', 1850, 4400, 'Like New', 'Park Street', 'Sohini Bose', 'Linen drum shade on a matte-black tripod stand for cozy room lighting.', 'None declared', 2082087, false],
  ['Framed Kolkata tram art prints (set of 3)', 'Home Accessories', 'New', 1200, 2500, 'New', 'College Street', 'Rakesh Verma', 'A3 archival prints of vintage Kolkata trams in black wooden frames.', 'None declared', 1571460, false],

  // Furniture (8)
  ['Tan leather armchair', 'Furniture', 'Used', 9800, 26000, 'Good', 'Howrah', 'Rahul Chatterjee', 'Deep-buttoned lounge chair with solid teak legs and soft leather finish.', 'Natural light patina on arms.', 14110168, false],
  ['Solid teak study table with drawers', 'Furniture', 'Used', 4900, 12500, 'Good', 'Jadavpur', 'Hridam Ghosh', 'Spacious study desk with two lockable drawers. Moving-out sale.', 'Minor edge wear on corner.', 1957477, false],
  ['Ergonomic mesh office chair', 'Furniture', 'Used', 3400, 8500, 'Like New', 'New Town', 'Anirban Sen', 'Adjustable lumbar support, pneumatic height lift, and smooth caster wheels.', 'None declared', 1957478, false],
  ['3-seater fabric sofa set', 'Furniture', 'Used', 13500, 32000, 'Good', 'Salt Lake', 'Debashis Roy', 'Charcoal grey high-density foam sofa with washable cushion covers.', 'Light pilling on right arm.', 1866149, false],
  ['4-shelf engineered wood bookshelf', 'Furniture', 'Used', 3200, 7800, 'Like New', 'College Street', 'Nandini Das', 'Walnut-finish open bookcase holding 100+ books with zero wobble.', 'None declared', 2067569, false],
  ['Queen size wooden bed frame', 'Furniture', 'Used', 11500, 28000, 'Good', 'Behala', 'Sujit Chakraborty', 'Solid Sheesham wood frame with under-bed storage boxes. Easy to assemble.', 'Minor scuff on footboard.', 164595, false],
  ['Foldable dining table (4-seater)', 'Furniture', 'Used', 6800, 16500, 'Good', 'Ballygunge', 'Sampa Ghosh', 'Space-saving drop-leaf wooden dining table with 4 cushioned chairs.', 'Small scratch on one leg.', 1080696, false],
  ['Shoe rack cabinet with cushioned seat', 'Furniture', 'Used', 2200, 5500, 'Good', 'Dum Dum', 'Pratik Dutta', 'Holds 15 pairs of shoes neatly with a padded top bench for entryway.', 'Bottom magnet slightly loose.', 667838, false],

  // Kitchen (7)
  ['Turquoise stand mixer with whisk', 'Kitchen', 'Used', 3200, 9000, 'Good', 'Salt Lake', 'Meera Banerjee', '6-speed baking mixer with glass bowl, dough hook, and whisk attachment.', 'Minor wear on whisk.', 6996347, false],
  ['5L stainless steel pressure cooker', 'Kitchen', 'Used', 650, 1600, 'Good', 'Behala', 'Samir Paul', 'Heavy induction-friendly base, new rubber gasket installed last month.', 'Light heat tint on base.', 18789103, false],
  ['Philips 4.1L digital air fryer', 'Kitchen', 'Like New', 4600, 9995, 'Like New', 'New Town', 'Shreya Roy', 'Rapid Air technology with digital touch presets. Used fewer than 10 times.', 'Outer carton slightly dented.', 6489663, false],
  ['Prestige 3-burner glass gas stove', 'Kitchen', 'Used', 2400, 6200, 'Good', 'Jadavpur', 'Soham Mondal', 'Toughened black glass top with brass burners and spill-proof trays.', 'Normal use marks on grates.', 4259140, false],
  ['IFB 20L solo microwave oven', 'Kitchen', 'Used', 3600, 7990, 'Good', 'Gariahat', 'Rina Sen', 'Clean cavity, intact glass turntable, heats evenly. Upgraded to convection.', 'Slight yellowing on handle.', 5824883, false],
  ['Cast iron dosa tawa & kadai set', 'Kitchen', 'Used', 1150, 2600, 'Good', 'Howrah', 'Barnali Das', 'Pre-seasoned heavy cast iron cookware pair, naturally non-stick.', 'None declared', 4109998, false],
  ['Espresso & filter coffee maker', 'Kitchen', 'Like New', 2900, 6500, 'Like New', 'Park Street', 'Vikramjit Bose', 'Compact 4-cup espresso machine with milk frother wand and glass carafe.', 'None declared', 302899, false],

  // Sports (7)
  ['Adjustable iron dumbbell pair 10kg', 'Sports', 'Used', 1800, 4200, 'Good', 'Dum Dum', 'Arjun Saha', 'Cast-iron plates with spin-lock collars. Great for compact home workouts.', 'Paint chip on one collar.', 669580, false],
  ['Vintage roadster bicycle with basket', 'Sports', 'Used', 6200, 15000, 'Fair', 'Salt Lake', 'Samir Paul', 'Classic steel frame with front basket and rear carrier. Smooth ride.', 'Rear tyre tread is worn.', 8545563, false],
  ['Yonex graphite badminton rackets (pair)', 'Sports', 'Used', 1650, 3800, 'Like New', 'Ballygunge', 'Ananya Sen', 'Lightweight carbon-graphite frames with fresh grips and full zip cover.', 'None declared', 3660204, false],
  ['English willow cricket bat + kit bag', 'Sports', 'Used', 3200, 7500, 'Good', 'Behala', 'Rishi Banerjee', 'Full-size knocked-in bat with toe guard, batting gloves, and padded bag.', 'Normal ball marks on face.', 3628912, false],
  ['Foldable home treadmill motorized', 'Sports', 'Used', 14500, 34000, 'Good', 'New Town', 'Sourav Ghosh', '2HP motor, LCD speed/calorie console, folds vertically to save space.', 'Minor scuff on side rail.', 1954524, false],
  ['Anti-slip 6mm TPE yoga mat & blocks', 'Sports', 'New', 750, 1699, 'New', 'Gariahat', 'Koyel Mitra', 'Dual-tone cushioning mat with alignment lines, carry strap, and 2 foam blocks.', 'None declared', 4056723, false],
  ['Cosco size-5 football & pump kit', 'Sports', 'Used', 550, 1250, 'Good', 'Jadavpur', 'Neelabh Roy', 'Hand-stitched match football with dual-action hand pump and extra needles.', 'Light grass scuffs.', 46798, false],

  // Other (8)
  ['Acoustic guitar with padded gig bag', 'Other', 'Used', 5600, 13000, 'Like New', 'Dum Dum', 'Arjun Saha', 'Spruce top cutaway acoustic guitar with fresh bronze strings and bag.', 'None declared', 7558112, false],
  ['American Tourister 65L hard-shell trolley', 'Other', 'Used', 2800, 7200, 'Good', 'Salt Lake', 'Pallavi Ghosh', '360-degree spinner wheels, TSA lock, lightweight polycarbonate shell.', 'Airport handling scuffs.', 1008155, false],
  ['Casio 61-key digital synthesizer', 'Other', 'Used', 6800, 14500, 'Good', 'College Street', 'Sagnik Das', 'Touch-responsive keys with Indian rhythms, adapter, and foldable X-stand.', 'Faint sticker mark on side.', 164743, false],
  ['Baby stroller foldable lightweight', 'Other', 'Used', 3100, 7800, 'Like New', 'Ballygunge', 'Oindrila Sen', 'One-hand fold stroller with canopy, 5-point harness, and storage basket.', 'None declared', 3933275, false],
  ['Bosch 12V cordless power drill kit', 'Other', 'Used', 3400, 7499, 'Good', 'Howrah', 'Souvik Paul', 'Rechargeable lithium-ion drill with charger, carry case, and 20 drill bits.', 'Light dust on case.', 162553, false],
  ['4-person waterproof camping tent', 'Other', 'Used', 2500, 5800, 'Good', 'Park Street', 'Tirtha Mukherjee', 'Easy pop-up dome tent with rainfly, fiberglass poles, and carry sleeve.', 'Used twice; clean fabric.', 2398220, false],
  ['Singer portable electric sewing machine', 'Other', 'Used', 4200, 9500, 'Good', 'Behala', 'Mousumi Sen', '12 built-in stitch patterns with foot pedal and bobbin accessory kit.', 'Minor wear on foot pedal.', 461035, false],
  ['Royal Enfield riding helmet & gloves', 'Other', 'Like New', 2100, 4800, 'Like New', 'New Town', 'Dipankar Das', 'ISI-certified full-face matte helmet (size L) with knuckle-guard gloves.', 'Light scratch on visor edge.', 1119796, false],
];

const buildSeedListings = () =>
  RAW_SEED.map((r, i) => ({
    id: 1001 + i,
    ts: 2000000 - i * 100,
    title: r[0],
    category: r[1],
    type: r[2],
    price: r[3],
    orig: r[4],
    cond: r[5],
    loc: r[6],
    seller: r[7],
    desc: r[8],
    defects: r[9],
    imgs: [px(r[10])],
    promoted: !!r[11],
    sold: false,
    reports: 0,
    removed: false,
  }));

const MEMBERSHIP_DATA = {
  buyer: [
    {
      id: 'buyer-basic',
      name: 'Buyer Basic',
      popular: false,
      ribbonText: '',
      monthly: 0,
      yearly: 0,
      yearlyOrig: 0,
      features: [
        'Browse all 54+ Kolkata local listings',
        'Direct seller chat & offer negotiation',
        'Save unlimited favourite items',
        'Report suspicious listings anytime',
      ],
    },
    {
      id: 'buyer-plus',
      name: 'Buyer Plus',
      popular: true,
      ribbonText: 'Most Popular',
      monthly: 99,
      yearly: 950,
      yearlyOrig: 1188,
      features: [
        '2-hour early access to fresh Kolkata deals',
        'Instant price-drop alerts on saved items',
        'Verified Buyer trust badge in seller chats',
        'Priority support on reported listing disputes',
      ],
    },
    {
      id: 'buyer-pro',
      name: 'Buyer Pro',
      popular: false,
      ribbonText: '',
      monthly: 199,
      yearly: 1910,
      yearlyOrig: 2388,
      features: [
        'Everything included in Buyer Plus',
        '2 free quality-check inspection passes/month',
        'Zero convenience fee on future online pay',
        'Dedicated Kolkata handover assistance',
      ],
    },
  ],
  seller: [
    {
      id: 'seller-starter',
      name: 'Seller Starter',
      popular: false,
      ribbonText: '',
      monthly: 0,
      yearly: 0,
      yearlyOrig: 0,
      features: [
        'Up to 5 active listings at zero cost',
        'Upload up to 4 compressed photos per ad',
        'Built-in buyer chat & offer tools',
        'Edit price or mark sold anytime',
      ],
    },
    {
      id: 'seller-growth',
      name: 'Seller Growth',
      popular: true,
      ribbonText: 'Best Value',
      monthly: 149,
      yearly: 1430,
      yearlyOrig: 1788,
      features: [
        'Up to 25 active listings simultaneously',
        '3 Promoted Listings/month (top of feed)',
        'Verified Seller badge on all ads',
        'Priority placement in Kolkata area search',
      ],
    },
    {
      id: 'seller-pro',
      name: 'Seller Pro / Reseller',
      popular: false,
      ribbonText: '',
      monthly: 299,
      yearly: 2870,
      yearlyOrig: 3588,
      features: [
        'Unlimited active listings across categories',
        '10 Promoted Listings/month included',
        'Featured Kolkata Reseller storefront tag',
        'Listing views & buyer enquiry analytics',
      ],
    },
  ],
};

const DEFAULT_ACCOUNTS = [
  {
    name: 'Ankita Dey',
    gmail: 'ankita.dey@gmail.com',
    mobile: '9830123456',
    password: 'jugaad2026',
  },
];

/* ==========================================================================
   3. SAFE STORAGE & HELPER UTILITIES
   ========================================================================== */
const storeGet = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw !== null) return JSON.parse(raw);
  } catch {
    // Graceful fallback inside sandboxed iframes
  }
  return fallback;
};

const storeSet = (key, val) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // Ignore storage quota errors
  }
};

const savePct = (item) =>
  item.orig > item.price ? Math.round((1 - item.price / item.orig) * 100) : 0;

const generateCaptchaCode = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let out = '';
  for (let i = 0; i < 6; i += 1) {
    out += chars[Math.floor(Math.random() * chars.length)];
  }
  return out;
};

const generateOtpCode = () => String(Math.floor(100000 + Math.random() * 900000));

/* ==========================================================================
   4. BRAND LOGO COMPONENT (CLEAN HEADER & FOOTER SVG)
   ========================================================================== */
function BrandLogo({ prefix = 'hdr', dark = false, size = 48 }) {
  return (
    <div className="brand-link" style={dark ? { marginBottom: 10, cursor: 'default' } : undefined}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Jugaad Bazar Logo"
      >
        <defs>
          <linearGradient id={`${prefix}-handle`} x1="28" y1="30" x2="72" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF9E1B" />
            <stop offset="45%" stopColor={dark ? '#FF5E1A' : '#0F2537'} />
            <stop offset="100%" stopColor="#00B392" />
          </linearGradient>
          <linearGradient id={`${prefix}-orange`} x1="20" y1="28" x2="86" y2="82" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF9E1B" />
            <stop offset="100%" stopColor="#FF5E1A" />
          </linearGradient>
          <linearGradient id={`${prefix}-teal`} x1="14" y1="78" x2="84" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={dark ? '#1E4C6A' : '#0F2537'} />
            <stop offset="55%" stopColor="#0B6274" />
            <stop offset="100%" stopColor="#00B392" />
          </linearGradient>
        </defs>
        <path d="M35 33C35 17 42 11 50 11C58 11 65 17 65 33" stroke={`url(#${prefix}-handle)`} strokeWidth="7.5" strokeLinecap="round" />
        <path d="M22 34H62C74 34 82 41 82 52C82 61 75 67 65 67" stroke={`url(#${prefix}-orange)`} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 34L18 54" stroke={`url(#${prefix}-orange)`} strokeWidth="8.5" strokeLinecap="round" />
        <path d="M34 60C23 60 16 66 16 75C16 84 24 89 34 89C46 89 53 77 60 64C66 53 72 48 78 52" stroke={`url(#${prefix}-teal)`} strokeWidth="8.5" strokeLinecap="round" />
        <path d="M53 74C59 84 66 89 75 89C83 89 88 82 88 74C88 65 81 60 71 60" stroke={`url(#${prefix}-teal)`} strokeWidth="8" strokeLinecap="round" />
        <path d="M26 85C35 89 43 84 48 74L60 50C64 41 72 37 79 42" stroke={`url(#${prefix}-orange)`} strokeWidth="8.5" strokeLinecap="round" />
        <polygon points="44,60 32,51 32,69" fill="#00B392" />
        <polygon points="58,60 70,51 70,69" fill="#FF5E1A" />
      </svg>
      <div className="brand-wordmark">
        <span className="brand-title">
          <span className={dark ? 'grad-jugaad-dark' : 'grad-jugaad'}>JUGAAD</span>{' '}
          <span className="grad-bazar">BAZAR</span>
        </span>
        <span className="brand-tag" style={dark ? { color: '#6CE4CE' } : undefined}>
          BECHO AASANI SE, KHARIDO JUGAAD SE.
        </span>
      </div>
    </div>
  );
}

/* ==========================================================================
   5. AUTH MODAL COMPONENT (LOG IN / SIGN UP + CAPTCHA + 6-DIGIT OTP)
   ========================================================================== */
function AuthModal({ accounts, onRegisterAccount, onAuthenticated, onClose, showToast }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [step, setStep] = useState('form');  // 'form' | 'otp'
  const [form, setForm] = useState({
    identifier: '',
    name: '',
    gmail: '',
    mobile: '',
    password: '',
    captcha: '',
  });
  const [errors, setErrors] = useState({});
  const [showPw, setShowPw] = useState(false);
  const [captchaCode, setCaptchaCode] = useState(() => generateCaptchaCode());

  // Step 2: 6-digit OTP verification state
  const [pendingUser, setPendingUser] = useState(null);
  const [otpCode, setOtpCode] = useState('');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [otpTimer, setOtpTimer] = useState(0);
  const [otpErr, setOtpErr] = useState('');

  const canvasRef = useRef(null);
  const otpRefs = useRef([]);

  // Render randomized captcha onto canvas whenever Step 1 is visible
  useEffect(() => {
    if (step !== 'form' || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#F7F9FC';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const palette = ['#0F2537', '#FF5E1A', '#00B392', '#6B4FD6'];
    for (let i = 0; i < 5; i += 1) {
      ctx.strokeStyle = `${palette[i % palette.length]}40`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.stroke();
    }
    for (let i = 0; i < 30; i += 1) {
      ctx.fillStyle = `${palette[i % palette.length]}55`;
      ctx.beginPath();
      ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }
    captchaCode.split('').forEach((ch, idx) => {
      ctx.save();
      ctx.translate(18 + idx * 25, 31 + (Math.random() * 6 - 3));
      ctx.rotate(Math.random() * 0.36 - 0.18);
      ctx.font = '800 22px Montserrat, Arial, sans-serif';
      ctx.fillStyle = palette[idx % palette.length];
      ctx.fillText(ch, 0, 0);
      ctx.restore();
    });
  }, [step, mode, captchaCode]);

  // 30-second OTP resend countdown
  useEffect(() => {
    if (step !== 'otp' || otpTimer <= 0) return undefined;
    const timer = setInterval(() => {
      setOtpTimer((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [step, otpTimer]);

  const refreshCaptcha = () => {
    setCaptchaCode(generateCaptchaCode());
    setForm((prev) => ({ ...prev, captcha: '' }));
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setStep('form');
    setErrors({});
    setOtpErr('');
    refreshCaptcha();
  };

  const quickFillDemo = () => {
    setErrors({});
    if (mode === 'login') {
      setForm((prev) => ({
        ...prev,
        identifier: '9830123456',
        password: 'jugaad2026',
        captcha: captchaCode,
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        name: 'Hridam Ghosh',
        gmail: 'hridam.ghosh@gmail.com',
        mobile: '9830654321',
        password: 'jugaad2026',
        captcha: captchaCode,
      }));
    }
    showToast('Demo credentials & captcha filled! Click Send 6-Digit OTP.');
  };

  // Step 1 validation -> generate & dispatch 6-digit OTP
  const handleStep1Submit = (e) => {
    e.preventDefault();
    const nextErr = {};
    const cap = form.captcha.trim().toUpperCase();
    const pw = form.password;

    if (!cap || cap !== captchaCode.toUpperCase()) {
      setErrors({ captcha: 'Captcha mismatch. Please enter the new code.' });
      refreshCaptcha();
      return;
    }

    if (mode === 'login') {
      const rawId = form.identifier.trim().toLowerCase();
      const digits = rawId.replace(/\D/g, '');
      const matched = accounts.find(
        (a) => (a.gmail.toLowerCase() === rawId || a.mobile === digits) && a.password === pw
      );
      if (!matched) {
        setErrors({
          identifier: 'Invalid Gmail/Mobile or password. Use "Quick Fill Demo" or Sign Up.',
        });
        return;
      }
      setPendingUser({ ...matched, isNew: false });
    } else {
      const name = form.name.trim();
      const gmail = form.gmail.trim().toLowerCase();
      const mobile = form.mobile.replace(/\D/g, '');
      if (name.length < 2) nextErr.name = 'Enter your full name (at least 2 characters).';
      if (!/^[a-z0-9._%+-]+@gmail\.com$/i.test(gmail)) {
        nextErr.gmail = 'Enter a valid @gmail.com address.';
      }
      if (!/^[6-9]\d{9}$/.test(mobile)) {
        nextErr.mobile = 'Enter a valid 10-digit Indian mobile number.';
      }
      if (pw.length < 6) nextErr.password = 'Password must be at least 6 characters.';
      if (Object.keys(nextErr).length) {
        setErrors(nextErr);
        return;
      }
      const exists = accounts.some(
        (a) => a.gmail.toLowerCase() === gmail || a.mobile === mobile
      );
      if (exists) {
        setErrors({
          gmail: 'An account with this Gmail or mobile already exists. Please Log In.',
        });
        return;
      }
      setPendingUser({ name, gmail, mobile, password: pw, isNew: true });
    }

    const freshOtp = generateOtpCode();
    setErrors({});
    setOtpCode(freshOtp);
    setOtpDigits(['', '', '', '', '', '']);
    setOtpTimer(30);
    setOtpErr('');
    setStep('otp');
    showToast(`Demo OTP sent: ${freshOtp}`);
    setTimeout(() => otpRefs.current[0]?.focus(), 40);
  };

  // OTP box handlers
  const handleOtpChange = (idx, raw) => {
    const val = raw.replace(/\D/g, '').slice(-1);
    setOtpDigits((prev) => {
      const copy = [...prev];
      copy[idx] = val;
      return copy;
    });
    setOtpErr('');
    if (val && idx < 5) otpRefs.current[idx + 1]?.focus();
  };

  const handleOtpKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !otpDigits[idx] && idx > 0) {
      otpRefs.current[idx - 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pasted = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    const next = ['', '', '', '', '', ''];
    pasted.split('').forEach((ch, idx) => {
      next[idx] = ch;
    });
    setOtpDigits(next);
    setOtpErr('');
    otpRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleResendOtp = () => {
    if (otpTimer > 0) return;
    const freshOtp = generateOtpCode();
    setOtpCode(freshOtp);
    setOtpDigits(['', '', '', '', '', '']);
    setOtpTimer(30);
    setOtpErr('');
    showToast(`New Demo OTP sent: ${freshOtp}`);
    otpRefs.current[0]?.focus();
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    const entered = otpDigits.join('');
    if (entered.length < 6) {
      setOtpErr('Please enter all 6 digits of your OTP.');
      return;
    }
    if (entered !== otpCode) {
      setOtpErr('Incorrect OTP. Please check the code and try again.');
      return;
    }
    if (pendingUser.isNew) {
      onRegisterAccount({
        name: pendingUser.name,
        gmail: pendingUser.gmail,
        mobile: pendingUser.mobile,
        password: pendingUser.password,
      });
    }
    onAuthenticated({
      name: pendingUser.name,
      gmail: pendingUser.gmail,
      mobile: pendingUser.mobile,
      verifiedOtp: true,
      buyerPlan: { id: 'buyer-basic', name: 'Buyer Basic', cycle: 'Monthly', price: 0 },
      sellerPlan: { id: 'seller-starter', name: 'Seller Starter', cycle: 'Monthly', price: 0 },
    });
  };

  const isLogin = mode === 'login';

  return (
    <div className="modal-content">
      <div className="auth-tabs" role="tablist">
        <button
          type="button"
          className={isLogin ? 'active' : ''}
          onClick={() => switchMode('login')}
        >
          Log In
        </button>
        <button
          type="button"
          className={!isLogin ? 'active' : ''}
          onClick={() => switchMode('signup')}
        >
          Sign Up
        </button>
      </div>

      {step === 'form' ? (
        <form onSubmit={handleStep1Submit}>
          <h2>{isLogin ? 'Welcome back' : 'Create your account'}</h2>
          <p style={{ color: 'var(--muted)', fontSize: 13.5 }}>
            {isLogin
              ? 'Log in with your Gmail or +91 mobile number and verify via 6-digit OTP.'
              : 'Sign up with Gmail, +91 mobile, password, and 6-digit OTP verification.'}
          </p>
          <button type="button" className="demo-fill-link" onClick={quickFillDemo}>
            ⚡ Quick Fill Demo Credentials
          </button>

          {isLogin ? (
            <>
              <label className="form-label" htmlFor="auth-identifier">
                Gmail Address or 10-Digit Mobile *
              </label>
              <input
                id="auth-identifier"
                className="field-input"
                type="text"
                placeholder="ankita.dey@gmail.com or 9830123456"
                value={form.identifier}
                onChange={(e) => setForm({ ...form, identifier: e.target.value })}
              />
              <div className="field-err">{errors.identifier || ''}</div>
            </>
          ) : (
            <>
              <label className="form-label" htmlFor="auth-name">
                Full Name *
              </label>
              <input
                id="auth-name"
                className="field-input"
                type="text"
                placeholder="e.g. Hridam Ghosh"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <div className="field-err">{errors.name || ''}</div>

              <label className="form-label" htmlFor="auth-gmail">
                Gmail Address *
              </label>
              <input
                id="auth-gmail"
                className="field-input"
                type="email"
                placeholder="yourname@gmail.com"
                value={form.gmail}
                onChange={(e) => setForm({ ...form, gmail: e.target.value })}
              />
              <div className="field-err">{errors.gmail || ''}</div>

              <label className="form-label" htmlFor="auth-mobile">
                Mobile Number (OTP sent here) *
              </label>
              <div className="phone-wrap">
                <span className="phone-prefix">+91</span>
                <input
                  id="auth-mobile"
                  type="tel"
                  maxLength={10}
                  placeholder="9830654321"
                  value={form.mobile}
                  onChange={(e) =>
                    setForm({ ...form, mobile: e.target.value.replace(/\D/g, '') })
                  }
                />
              </div>
              <div className="field-err">{errors.mobile || ''}</div>
            </>
          )}

          <label className="form-label" htmlFor="auth-pw">
            Password (min 6 characters) *
          </label>
          <div className="pw-wrap">
            <input
              id="auth-pw"
              className="field-input"
              type={showPw ? 'text' : 'password'}
              placeholder="Enter password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <button
              type="button"
              className="pw-toggle"
              onClick={() => setShowPw((v) => !v)}
            >
              {showPw ? 'Hide' : 'Show'}
            </button>
          </div>
          <div className="field-err">{errors.password || ''}</div>

          <label className="form-label" htmlFor="auth-captcha">
            Security Captcha *
          </label>
          <div className="captcha-row">
            <canvas ref={canvasRef} id="captcha-canvas" width={176} height={44} />
            <button
              type="button"
              className="btn"
              style={{ padding: '8px 12px' }}
              onClick={refreshCaptcha}
            >
              ↻ Refresh
            </button>
          </div>
          <input
            id="auth-captcha"
            className="field-input"
            type="text"
            maxLength={6}
            placeholder="Type the 6 characters above"
            value={form.captcha}
            onChange={(e) => setForm({ ...form, captcha: e.target.value })}
          />
          <div className="field-err">{errors.captcha || ''}</div>

          <div className="btn-row">
            <button type="submit" className="btn solid-orange" style={{ flex: 1 }}>
              Send 6-Digit OTP →
            </button>
            <button type="button" className="btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp}>
          <span className="modal-tag">Step 2 of 2 · OTP Verification</span>
          <h2>Verify 6-Digit OTP</h2>
          <p style={{ color: 'var(--muted)', fontSize: 13.5 }}>
            Enter the 6-digit code sent to <b>+91 {pendingUser?.mobile}</b> &amp;{' '}
            <b>{pendingUser?.gmail}</b>.
          </p>

          <div className="otp-demo-banner">
            <span>
              Demo OTP: <strong>{otpCode}</strong>
            </span>
            <button
              type="button"
              className="otp-autofill-btn"
              onClick={() => {
                setOtpDigits(otpCode.split(''));
                setOtpErr('');
              }}
            >
              Auto-Fill
            </button>
          </div>

          <label className="form-label">Enter 6-Digit OTP</label>
          <div className="otp-boxes" onPaste={handleOtpPaste}>
            {otpDigits.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => {
                  otpRefs.current[idx] = el;
                }}
                className="otp-digit"
                type="text"
                inputMode="numeric"
                maxLength={1}
                aria-label={`OTP digit ${idx + 1}`}
                value={digit}
                onChange={(e) => handleOtpChange(idx, e.target.value)}
                onKeyDown={(e) => handleOtpKeyDown(idx, e)}
              />
            ))}
          </div>

          <div className="otp-meta-row">
            {otpTimer > 0 ? (
              <span>
                Resend OTP in <b>{otpTimer}s</b>
              </span>
            ) : (
              <button type="button" className="otp-link-btn" onClick={handleResendOtp}>
                Resend OTP
              </button>
            )}
            <button
              type="button"
              className="otp-link-btn"
              onClick={() => {
                setStep('form');
                setOtpErr('');
                refreshCaptcha();
              }}
            >
              ← Edit Details
            </button>
          </div>

          <div className="field-err">{otpErr}</div>

          <div className="btn-row">
            <button type="submit" className="btn solid-orange" style={{ flex: 1 }}>
              Verify OTP &amp; {isLogin ? 'Log In' : 'Create Account'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

/* ==========================================================================
   6. MAIN APPLICATION COMPONENT
   ========================================================================== */
export default function App() {
  // Persistent state (localStorage v5)
  const [items, setItems] = useState(() => {
    const saved = storeGet('jb_items_v5', null);
    return Array.isArray(saved) && saved.length >= 50 ? saved : buildSeedListings();
  });
  const [accounts, setAccounts] = useState(() => {
    const saved = storeGet('jb_accounts_v5', null);
    return Array.isArray(saved) && saved.length ? saved : DEFAULT_ACCOUNTS;
  });
  const [wishlist, setWishlist] = useState(() => storeGet('jb_wish_v5', []));
  const [messages, setMessages] = useState(() => storeGet('jb_msgs_v5', {}));
  const [user, setUser] = useState(() => storeGet('jb_user_v5', null));

  // Filter, search, sort & pagination state
  const [search, setSearch] = useState('');
  const [selectedCats, setSelectedCats] = useState([]);
  const [selectedConds, setSelectedConds] = useState([]);
  const [selectedLoc, setSelectedLoc] = useState('');
  const [maxPrice, setMaxPrice] = useState(50000);
  const [sortBy, setSortBy] = useState('new');
  const [page, setPage] = useState(1);
  const [showAll, setShowAll] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Membership switcher state
  const [memRole, setMemRole] = useState('buyer');
  const [memCycle, setMemCycle] = useState('monthly');

  // Modal, Drawer, Chat & Toast state
  const [modal, setModal] = useState(null); // { type, id?, sellerName?, pendingCb? }
  const [activeThumbIdx, setActiveThumbIdx] = useState(0);
  const [drawer, setDrawer] = useState(null); // { type: 'wish'|'msgs'|'chat'|'account', id? }
  const [chatText, setChatText] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  // Modal form states
  const [editPriceVal, setEditPriceVal] = useState('');
  const [reportReason, setReportReason] = useState(REPORT_REASONS[0]);
  const [offerForm, setOfferForm] = useState({ amount: '', msg: '' });
  const [sellForm, setSellForm] = useState({
    title: '',
    category: 'Electronics',
    type: 'Used',
    price: '',
    orig: '',
    cond: 'Good',
    loc: 'Park Street',
    defects: '',
    desc: '',
    imgs: [],
  });

  const feedRef = useRef(null);
  const chatLogRef = useRef(null);
  const toastTimerRef = useRef(null);

  // Sync to localStorage
  useEffect(() => storeSet('jb_items_v5', items), [items]);
  useEffect(() => storeSet('jb_accounts_v5', accounts), [accounts]);
  useEffect(() => storeSet('jb_wish_v5', wishlist), [wishlist]);
  useEffect(() => storeSet('jb_msgs_v5', messages), [messages]);
  useEffect(() => storeSet('jb_user_v5', user), [user]);

  // Escape key closes overlays
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setModal(null);
        setDrawer(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Keep chat scrolled to latest message
  useEffect(() => {
    if (drawer?.type === 'chat' && chatLogRef.current) {
      chatLogRef.current.scrollTop = chatLogRef.current.scrollHeight;
    }
  }, [drawer, messages]);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 2800);
  }, []);

  const liveItems = useMemo(() => items.filter((i) => !i.removed), [items]);
  const findItem = useCallback((id) => items.find((i) => i.id === Number(id)), [items]);
  const isOwner = useCallback((item) => Boolean(user && item && item.seller === user.name), [user]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = liveItems.filter(
      (i) =>
        (!selectedCats.length || selectedCats.includes(i.category)) &&
        (!selectedConds.length || selectedConds.includes(i.cond)) &&
        (!selectedLoc || i.loc === selectedLoc) &&
        (maxPrice >= 50000 || i.price <= maxPrice) &&
        (!q || `${i.title} ${i.desc} ${i.category} ${i.loc} ${i.seller}`.toLowerCase().includes(q))
    );
    return [...list].sort((a, b) => {
      if (a.sold !== b.sold) return a.sold ? 1 : -1;
      const ap = a.promoted && !a.sold ? 1 : 0;
      const bp = b.promoted && !b.sold ? 1 : 0;
      if (ap !== bp) return bp - ap;
      if (sortBy === 'lo') return a.price - b.price;
      if (sortBy === 'hi') return b.price - a.price;
      if (sortBy === 'sv') return savePct(b) - savePct(a);
      return b.ts - a.ts;
    });
  }, [liveItems, selectedCats, selectedConds, selectedLoc, maxPrice, search, sortBy]);

  const perPage = 12;
  const totalPages = Math.max(1, Math.ceil(filteredItems.length / perPage));
  const safePage = Math.min(page, totalPages);
  const visibleItems = showAll
    ? filteredItems
    : filteredItems.slice((safePage - 1) * perPage, safePage * perPage);

  useEffect(() => {
    setPage(1);
  }, [search, selectedCats, selectedConds, selectedLoc, maxPrice, sortBy]);

  const scrollToFeed = () => feedRef.current?.scrollIntoView({ behavior: 'smooth' });

  const toggleFilter = (setter, val) => {
    setter((prev) => (prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val]));
  };

  const pickCatCard = (cat) => {
    setSelectedCats((prev) => (prev.length === 1 && prev[0] === cat ? [] : [cat]));
    scrollToFeed();
  };

  const jumpCategory = (cat) => {
    setSelectedCats([cat]);
    scrollToFeed();
  };

  const clearFilters = () => {
    setSelectedCats([]);
    setSelectedConds([]);
    setSelectedLoc('');
    setMaxPrice(50000);
    setSearch('');
    setPage(1);
    setShowAll(false);
  };

  const toggleWish = (id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const requireAuth = (cb) => {
    if (user) cb();
    else setModal({ type: 'auth', pendingCb: cb });
  };

  /* ---------- Item Detail & Owner Actions ---------- */
  const openDetailModal = (id) => {
    setActiveThumbIdx(0);
    setModal({ type: 'detail', id });
  };

  const handleSaveNewPrice = (e, id) => {
    e.preventDefault();
    const v = Number(editPriceVal);
    if (!v || v < 1) return showToast('Please enter a valid price.');
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, price: v } : it)));
    setModal(null);
    showToast(`Price updated to ${fmtINR(v)}.`);
  };

  const handleToggleSold = (id) => {
    const target = findItem(id);
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, sold: !it.sold } : it)));
    setModal(null);
    showToast(target && !target.sold ? 'Listing marked as sold.' : 'Listing is live again.');
  };

  const handlePromoteItem = (id) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, promoted: true } : it)));
    setModal(null);
    showToast('Promoted for ₹49 (Demo)! It now appears at the top.');
  };

  const handleConfirmRemove = (id) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, removed: true } : it)));
    setModal(null);
    showToast('Listing removed.');
  };

  /* ---------- Report, Offer & Non-Interrupting Chat ---------- */
  const handleSubmitReport = (e, id) => {
    e.preventDefault();
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, reports: (it.reports || 0) + 1 } : it))
    );
    setModal(null);
    showToast(`Report submitted (${reportReason}). Check Admin Review Queue in the footer.`);
  };

  const pushMessage = useCallback((id, from, text) => {
    setMessages((prev) => ({
      ...prev,
      [id]: [...(prev[id] || []), { from, text, ts: Date.now() }],
    }));
  }, []);

  const scheduleSellerReply = useCallback(
    (id, customText) => {
      setTimeout(() => {
        const reply =
          customText || SELLER_REPLIES[Math.floor(Math.random() * SELLER_REPLIES.length)];
        pushMessage(id, 'them', reply);
      }, 1100);
    },
    [pushMessage]
  );

  const handleSubmitOffer = (e, id) => {
    e.preventDefault();
    const amt = Number(offerForm.amount);
    if (!amt || amt < 1) return showToast('Enter a valid offer amount.');
    const note = offerForm.msg.trim();
    pushMessage(id, 'me', `Offer: ${fmtINR(amt)}${note ? ` · ${note}` : ''}`);
    setModal(null);
    setDrawer({ type: 'chat', id });
    scheduleSellerReply(
      id,
      `Thanks for your offer of ${fmtINR(amt)}! Let me check and confirm pickup timing.`
    );
  };

  const handleSendChat = (e, id) => {
    e.preventDefault();
    const text = chatText.trim();
    if (!text) return;
    pushMessage(id, 'me', text);
    setChatText('');
    scheduleSellerReply(id);
  };

  /* ---------- Sell an Item ---------- */
  const openSellModal = () => {
    requireAuth(() => {
      setSellForm({
        title: '',
        category: 'Electronics',
        type: 'Used',
        price: '',
        orig: '',
        cond: 'Good',
        loc: 'Park Street',
        defects: '',
        desc: '',
        imgs: [],
      });
      setModal({ type: 'sell' });
    });
  };

  const resizeImage = (file) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      const objUrl = URL.createObjectURL(file);
      img.onload = () => {
        const scale = Math.min(1, 760 / Math.max(img.width, img.height));
        const cv = document.createElement('canvas');
        cv.width = Math.round(img.width * scale);
        cv.height = Math.round(img.height * scale);
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        URL.revokeObjectURL(objUrl);
        resolve(cv.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = reject;
      img.src = objUrl;
    });

  const handleSellPhotos = async (e) => {
    const files = Array.from(e.target.files || []).slice(0, 4);
    const out = [];
    for (const f of files) {
      try {
        out.push(await resizeImage(f));
      } catch {
        // skip unreadable file
      }
    }
    setSellForm((prev) => ({ ...prev, imgs: out }));
  };

  const handleUseSamplePhoto = () => {
    setSellForm((prev) => ({ ...prev, imgs: [makeFallbackSvg(prev.category)] }));
    showToast('Sample demo photo attached!');
  };

  const handlePublishListing = (e) => {
    e.preventDefault();
    const title = sellForm.title.trim();
    const price = Number(sellForm.price);
    if (!title) return showToast('Please add a listing title.');
    if (!price || price < 1) return showToast('Please enter a valid price.');
    if (!sellForm.imgs.length) {
      return showToast('Add a photo or click "+ Use Sample Photo (Demo)".');
    }

    const newItem = {
      id: Date.now(),
      ts: Date.now(),
      title,
      category: sellForm.category,
      type: sellForm.type,
      price,
      orig: Number(sellForm.orig) || 0,
      cond: sellForm.cond,
      loc: sellForm.loc,
      seller: user.name,
      desc: sellForm.desc.trim() || 'No additional description provided.',
      defects: sellForm.defects.trim() || 'None declared',
      imgs: sellForm.imgs.slice(),
      promoted: false,
      sold: false,
      reports: 0,
      removed: false,
    };
    setItems((prev) => [newItem, ...prev]);
    clearFilters();
    setModal(null);
    showToast('Your listing is now live in Kolkata!');
    scrollToFeed();
  };

  /* ---------- Membership Activation ---------- */
  const handleActivatePlan = (role, plan) => {
    requireAuth(() => {
      const cycleLabel = memCycle === 'monthly' ? 'Monthly' : 'Yearly';
      const price = memCycle === 'monthly' ? plan.monthly : plan.yearly;
      const payload = { id: plan.id, name: plan.name, cycle: cycleLabel, price };
      setUser((prev) =>
        role === 'buyer' ? { ...prev, buyerPlan: payload } : { ...prev, sellerPlan: payload }
      );
      showToast(`${plan.name} (${cycleLabel}) activated on your account!`);
    });
  };

  /* ---------- Admin Moderation ---------- */
  const handleAdminKeep = (id) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, reports: 0 } : it)));
    showToast('Listing approved and kept live.');
  };
  const handleAdminRemove = (id) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, removed: true } : it)));
    showToast('Reported listing removed.');
  };
  const handleResetDemo = () => {
    setItems(buildSeedListings());
    setWishlist([]);
    setMessages({});
    clearFilters();
    setModal(null);
    showToast('Demo data reset to all 54 Kolkata listings.');
  };

  const handleSignOut = () => {
    setUser(null);
    setDrawer(null);
    showToast('Signed out.');
  };

  const activeThreads = Object.keys(messages).filter((k) => messages[k]?.length && findItem(k));
  const flaggedItems = items.filter((i) => !i.removed && i.reports > 0);
  const modalItem = modal?.id ? findItem(modal.id) : null;
  const chatItem = drawer?.type === 'chat' ? findItem(drawer.id) : null;
  const hasPaidPlan = Boolean(
    user && ((user.buyerPlan && user.buyerPlan.price > 0) || (user.sellerPlan && user.sellerPlan.price > 0))
  );

  return (
    <>
      <style>{APP_STYLES}</style>

      {/* 1. TOP UTILITY STRIP */}
      <div className="util-bar">
        <div className="container">
          <div>
            <span className="util-pill">Kolkata Launch</span>
            <span>Becho Aasani Se, Kharido Jugaad Se.</span>
          </div>
          <div>Kolkata Launch · 54+ Verified Local Listings · Free to Start</div>
        </div>
      </div>

      {/* 2. STICKY HEADER */}
      <header className="site-header">
        <div className="container header-inner">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <BrandLogo prefix="hdr" size={48} />
          </a>

          <div className="search-box">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && scrollToFeed()}
              placeholder="Search books, cameras, sofas, laptops, cookers..."
              aria-label="Search listings"
            />
            <button type="button" onClick={scrollToFeed}>
              Search
            </button>
          </div>

          <div className="nav-actions">
            <a className="nav-btn" href="#membership-plans">
              Plans
            </a>
            <button
              type="button"
              className="nav-btn"
              onClick={() => setDrawer({ type: 'wish' })}
              aria-label="Saved items"
            >
              <span style={{ color: 'var(--tangerine)' }}>♥</span>
              <span className="badge-num">{wishlist.length}</span>
            </button>
            <button
              type="button"
              className="nav-btn"
              onClick={() => requireAuth(() => setDrawer({ type: 'msgs' }))}
              aria-label="Messages"
            >
              <span className="hide-sm">Messages</span>
              <span className="badge-num">{activeThreads.length}</span>
            </button>
            <button
              type="button"
              className="nav-btn acc-btn"
              onClick={() => (user ? setDrawer({ type: 'account' }) : setModal({ type: 'auth' }))}
            >
              {user ? (
                <>
                  {user.name.split(' ')[0]}
                  {hasPaidPlan && <span className="plan-chip">PRO</span>}
                </>
              ) : (
                'Sign In'
              )}
            </button>
            <button type="button" className="sell-cta" onClick={openSellModal}>
              + Sell
            </button>
          </div>
        </div>
      </header>

      {/* 3. HERO SECTION */}
      <section className="hero" id="top">
        <div className="container hero-grid">
          <div>
            <div className="hero-eyebrow">Kolkata's Hyperlocal C2C Marketplace</div>
            <h1>
              Give it a <span>second life.</span>
            </h1>
            <p>
              Buy and sell pre-owned electronics, college books, furniture, kitchenware, sports
              gear, and everyday essentials across Kolkata. Free to list, honest condition grades,
              and instant local chat.
            </p>
            <div className="hero-actions">
              <button type="button" className="btn-primary" onClick={scrollToFeed}>
                Browse 54+ listings
              </button>
              <button type="button" className="btn-outline-light" onClick={openSellModal}>
                Sell something
              </button>
            </div>
          </div>

          <div className="hero-visual">
            <div className="mosaic">
              {[
                [11264343, 'Film camera', 'Electronics'],
                [14110168, 'Leather armchair', 'Furniture'],
                [8545563, 'Vintage bicycle', 'Sports'],
                [6996347, 'Stand mixer', 'Kitchen'],
              ].map(([pid, alt, cat]) => (
                <img
                  key={pid}
                  src={px(pid)}
                  alt={alt}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = makeFallbackSvg(cat);
                  }}
                />
              ))}
            </div>
            <div className="float-badge fb-left">
              <b>Free to list in Kolkata</b>
              <span>Zero commission at launch</span>
            </div>
            <div className="float-badge fb-right">
              <b>54+ local items</b>
              <span>Across 10 Kolkata areas</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CATEGORY CARDS & TRUST PILLARS */}
      <div className="container">
        <div className="cat-strip">
          {CATEGORIES.map(([name, col, path]) => {
            const count = liveItems.filter((i) => i.category === name && !i.sold).length;
            const active = selectedCats.length === 1 && selectedCats[0] === name;
            return (
              <button
                key={name}
                type="button"
                className={`cat-card ${active ? 'active' : ''}`}
                onClick={() => pickCatCard(name)}
              >
                <span className="cat-icon" style={{ background: col }}>
                  <svg viewBox="0 0 24 24">
                    <path d={path} />
                  </svg>
                </span>
                <b>{name}</b>
                <small>
                  {count} {count === 1 ? 'listing' : 'listings'}
                </small>
              </button>
            );
          })}
        </div>

        <div className="trust-strip">
          <div className="trust-item">
            <span className="trust-dot" />
            <div>
              <b>Free Listings</b>No seller fees at launch
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-dot" />
            <div>
              <b>Structured Condition</b>Grade &amp; defects disclosed
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-dot" />
            <div>
              <b>Direct Offers &amp; Chat</b>Negotiate with locals
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-dot" />
            <div>
              <b>OTP &amp; Admin Safety</b>Verified accounts &amp; moderation
            </div>
          </div>
        </div>
      </div>

      {/* 5. MAIN MARKETPLACE FEED */}
      <main className="container">
        <div className="market-layout" id="market-feed" ref={feedRef}>
          <aside className={`sidebar ${mobileFiltersOpen ? 'open' : ''}`}>
            <h3>Category</h3>
            <div className="check-list">
              {CATEGORIES.map(([name]) => (
                <label key={name}>
                  <input
                    type="checkbox"
                    checked={selectedCats.includes(name)}
                    onChange={() => toggleFilter(setSelectedCats, name)}
                  />
                  <span>{name}</span>
                  <small>{liveItems.filter((i) => i.category === name).length}</small>
                </label>
              ))}
            </div>

            <h3>Condition</h3>
            <div className="check-list">
              {CONDITIONS.map((c) => (
                <label key={c}>
                  <input
                    type="checkbox"
                    checked={selectedConds.includes(c)}
                    onChange={() => toggleFilter(setSelectedConds, c)}
                  />
                  <span>{c}</span>
                </label>
              ))}
            </div>

            <h3>Area in Kolkata</h3>
            <select
              className="field-select"
              value={selectedLoc}
              onChange={(e) => setSelectedLoc(e.target.value)}
            >
              <option value="">All Kolkata areas</option>
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>

            <h3>Max Price</h3>
            <input
              type="range"
              min="500"
              max="50000"
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
            <div
              style={{
                fontWeight: 700,
                fontSize: 13.5,
                color: 'var(--tangerine)',
                marginTop: 4,
              }}
            >
              {maxPrice >= 50000 ? 'Any price' : `Up to ${fmtINR(maxPrice)}`}
            </div>

            <button
              type="button"
              className="btn"
              style={{ width: '100%', marginTop: 16 }}
              onClick={clearFilters}
            >
              Clear filters
            </button>
          </aside>

          <section>
            <div className="feed-header">
              <h2>{filteredItems.length} listings</h2>
              <div className="feed-controls">
                <button
                  type="button"
                  className="btn mobile-filter-btn"
                  onClick={() => setMobileFiltersOpen((v) => !v)}
                >
                  Filters
                </button>
                <select
                  className="field-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="new">Newest</option>
                  <option value="lo">Price: Low to High</option>
                  <option value="hi">Price: High to Low</option>
                  <option value="sv">Biggest Saving</option>
                </select>
              </div>
            </div>

            <div className="product-grid">
              {visibleItems.length ? (
                visibleItems.map((i) => {
                  const pct = savePct(i);
                  return (
                    <article
                      key={i.id}
                      className="p-card"
                      onClick={() => openDetailModal(i.id)}
                    >
                      <div className="p-img-wrap">
                        <img
                          loading="lazy"
                          src={i.imgs[0]}
                          alt={i.title}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = makeFallbackSvg(i.category);
                          }}
                        />
                        <span className={`p-badge ${i.type === 'Used' ? 'used' : ''}`}>
                          {i.type}
                        </span>
                        {i.promoted && !i.sold && <span className="p-promo">Promoted</span>}
                        {pct > 0 && !i.sold && <span className="p-save-pct">{pct}% off</span>}
                        {i.sold && <div className="p-sold-overlay">SOLD</div>}
                      </div>

                      <button
                        type="button"
                        className="p-wish-btn"
                        aria-label="Save item"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleWish(i.id);
                        }}
                      >
                        {wishlist.includes(i.id) ? '♥' : '♡'}
                      </button>

                      <div className="p-body">
                        <div className="p-price">
                          {fmtINR(i.price)}
                          {i.orig > i.price && <s>{fmtINR(i.orig)}</s>}
                        </div>
                        <h3 className="p-title">{i.title}</h3>
                        <div className="p-meta">
                          {i.cond} · {i.loc}
                        </div>
                      </div>
                    </article>
                  );
                })
              ) : (
                <div
                  style={{
                    gridColumn: '1 / -1',
                    textAlign: 'center',
                    padding: '48px 16px',
                    color: 'var(--muted)',
                  }}
                >
                  No listings match your filters. Try clearing a filter or list the item yourself.
                </div>
              )}
            </div>

            {filteredItems.length > perPage && (
              <div className="pagination-bar">
                {!showAll &&
                  Array.from({ length: totalPages }, (_, idx) => idx + 1).map((p) => (
                    <button
                      key={p}
                      type="button"
                      className={`page-btn ${p === safePage ? 'active' : ''}`}
                      onClick={() => {
                        setPage(p);
                        scrollToFeed();
                      }}
                    >
                      {p}
                    </button>
                  ))}
                <button
                  type="button"
                  className={`page-btn show-all ${showAll ? 'active' : ''}`}
                  onClick={() => {
                    setShowAll((v) => !v);
                    setPage(1);
                  }}
                >
                  {showAll ? 'Paginate (12/page)' : `Show All (${filteredItems.length})`}
                </button>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* 6. WHY JUGAAD BAZAR */}
      <section className="section section-white">
        <div className="container">
          <h2 className="section-title">Why Jugaad Bazar</h2>
          <p className="section-lead">
            Traditional classifieds and social groups lack structured product details, easy local
            search, and reliable communication. Jugaad Bazar is built to solve that gap in Kolkata.
          </p>
          <div className="grid-3">
            <div className="info-card">
              <div className="info-num" style={{ background: 'var(--teal)' }}>1</div>
              <h3>Local-First Kolkata</h3>
              <p>Find sellers in Park Street, Salt Lake, New Town, Jadavpur, College Street, and more.</p>
            </div>
            <div className="info-card">
              <div className="info-num" style={{ background: 'var(--tangerine)' }}>2</div>
              <h3>Simple 60s Listing</h3>
              <p>Add photos, condition, defects, and price in one clean form. Edit or mark sold anytime.</p>
            </div>
            <div className="info-card">
              <div className="info-num" style={{ background: 'var(--navy)' }}>3</div>
              <h3>Structured Condition</h3>
              <p>Every listing displays a clear condition grade and declared defects so there are no surprises.</p>
            </div>
            <div className="info-card">
              <div className="info-num" style={{ background: 'var(--purple)' }}>4</div>
              <h3>Transparent Sellers</h3>
              <p>Click any seller's name to view their profile and all other items they are offering.</p>
            </div>
            <div className="info-card">
              <div className="info-num" style={{ background: 'var(--teal)' }}>5</div>
              <h3>Built-In Chat &amp; Offers</h3>
              <p>Ask questions, negotiate prices, and arrange local pickup directly inside the platform.</p>
            </div>
            <div className="info-card">
              <div className="info-num" style={{ background: 'var(--amber)' }}>6</div>
              <h3>7 Everyday Categories</h3>
              <p>Electronics, books, furniture, home accessories, kitchen, sports, and more in one place.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. HOW IT WORKS */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <p className="section-lead">
            Products stay with their owners while Jugaad Bazar connects local buyers and sellers
            directly.
          </p>
          <div className="grid-2">
            <div className="info-card">
              <h3 style={{ marginBottom: 14 }}>If You're Buying</h3>
              <ul className="step-list">
                <li><b>1</b>Browse or filter by category, condition, price, and Kolkata locality.</li>
                <li><b>2</b>Open any listing to inspect photos, declared defects, and seller profile.</li>
                <li><b>3</b>Chat with the seller or send a structured price offer.</li>
                <li><b>4</b>Inspect the item in person and pay directly at pickup.</li>
              </ul>
            </div>
            <div className="info-card">
              <h3 style={{ marginBottom: 14 }}>If You're Selling</h3>
              <ul className="step-list">
                <li><b>1</b>Sign in with Gmail, +91 mobile &amp; 6-digit OTP verification, then click + Sell.</li>
                <li><b>2</b>Upload up to 4 photos and fill in price, condition, and defects.</li>
                <li><b>3</b>Publish instantly to the live Kolkata marketplace feed.</li>
                <li><b>4</b>Reply to interested buyers and mark the item sold once handed over.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8. STAY SAFE */}
      <section className="section section-white">
        <div className="container">
          <h2 className="section-title">Stay Safe</h2>
          <p className="section-lead">
            Trust makes second-hand commerce work. Follow these four simple safety rules for every
            local deal.
          </p>
          <div className="grid-4">
            <div className="info-card">
              <h3>Inspect First</h3>
              <p>Always see and test the product in person before making any payment.</p>
            </div>
            <div className="info-card">
              <h3>Keep Banking Private</h3>
              <p>Never share OTPs, UPI PINs, or sensitive banking details with anyone.</p>
            </div>
            <div className="info-card">
              <h3>Meet in Public</h3>
              <p>Choose a busy metro station, café, or well-lit public spot for handover.</p>
            </div>
            <div className="info-card">
              <h3>Report Suspicious Ads</h3>
              <p>Tap Report on any questionable listing so our moderation team can review it.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. MEMBERSHIP PLANS (MONTHLY & YEARLY FOR BUYERS & SELLERS) */}
      <section className="section" id="membership-plans" style={{ scrollMarginTop: 86 }}>
        <div className="container">
          <h2 className="section-title">Membership Plans</h2>
          <p className="section-lead">
            Start free or unlock early Kolkata deals, verified badges, and promoted boosts with
            flexible Monthly and Yearly plans for Buyers and Sellers.
          </p>

          <div className="mem-controls">
            <div className="seg-group" role="tablist" aria-label="Membership role">
              <button
                type="button"
                className={`seg-btn ${memRole === 'buyer' ? 'active' : ''}`}
                onClick={() => setMemRole('buyer')}
              >
                For Buyers
              </button>
              <button
                type="button"
                className={`seg-btn ${memRole === 'seller' ? 'active' : ''}`}
                onClick={() => setMemRole('seller')}
              >
                For Sellers
              </button>
            </div>

            <div className="seg-group" role="tablist" aria-label="Billing cycle">
              <button
                type="button"
                className={`seg-btn ${memCycle === 'monthly' ? 'cycle-active' : ''}`}
                onClick={() => setMemCycle('monthly')}
              >
                Monthly
              </button>
              <button
                type="button"
                className={`seg-btn ${memCycle === 'yearly' ? 'cycle-active' : ''}`}
                onClick={() => setMemCycle('yearly')}
              >
                Yearly <span className="save-pill">Save 20%</span>
              </button>
            </div>
          </div>

          <div className="grid-3">
            {MEMBERSHIP_DATA[memRole].map((p) => {
              const price = memCycle === 'monthly' ? p.monthly : p.yearly;
              const period = memCycle === 'monthly' ? '/month' : '/year';
              const activeObj = user ? (memRole === 'buyer' ? user.buyerPlan : user.sellerPlan) : null;
              const isCurrent = Boolean(
                activeObj &&
                  activeObj.id === p.id &&
                  (price === 0 || activeObj.cycle.toLowerCase() === memCycle)
              );

              return (
                <div
                  key={p.id}
                  className={`plan-card ${isCurrent ? 'is-active' : p.popular ? 'popular' : ''}`}
                >
                  {isCurrent ? (
                    <span className="plan-ribbon active-rib">Current Plan</span>
                  ) : (
                    p.ribbonText && <span className="plan-ribbon">{p.ribbonText}</span>
                  )}
                  <h3 className="plan-name">{p.name}</h3>
                  <div className="plan-price-row">
                    <span className="plan-price">{fmtINR(price)}</span>
                    <span className="plan-period">{period}</span>
                    {memCycle === 'yearly' && p.yearlyOrig > p.yearly && (
                      <span className="plan-strike">{fmtINR(p.yearlyOrig)}</span>
                    )}
                  </div>
                  <ul className="plan-features">
                    {p.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={`btn ${
                      isCurrent ? 'solid-teal' : p.popular ? 'solid-orange' : 'solid-navy'
                    }`}
                    disabled={isCurrent}
                    onClick={() => handleActivatePlan(memRole, p)}
                  >
                    {isCurrent ? '✓ Current Plan' : 'Activate Plan'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. FAQ ACCORDION */}
      <section className="section section-white">
        <div className="container faq-wrap">
          <h2 className="section-title" style={{ textAlign: 'center' }}>
            Questions, Answered
          </h2>
          <p
            className="section-lead"
            style={{ textAlign: 'center', marginLeft: 'auto', marginRight: 'auto' }}
          >
            Quick answers about listing, safety, OTP login, and memberships on Jugaad Bazar.
          </p>
          <details className="faq-item">
            <summary>Is it free to list an item on Jugaad Bazar?</summary>
            <p>
              Yes. Standard listings are 100% free at launch in Kolkata. Optional promoted boosts
              and Pro Seller plans are available whenever you want extra visibility.
            </p>
          </details>
          <details className="faq-item">
            <summary>How do I pay for a pre-owned item?</summary>
            <p>
              You negotiate and agree on the price with the seller via in-app chat, then inspect the
              item and pay directly in person via cash or UPI.
            </p>
          </details>
          <details className="faq-item">
            <summary>How does OTP login work in this demo?</summary>
            <p>
              After validating your Gmail/mobile, password, and canvas captcha, a 6-digit OTP is
              generated and shown in a teal demo banner so you can verify seamlessly during live
              demos.
            </p>
          </details>
          <details className="faq-item">
            <summary>What happens when I report a suspicious listing?</summary>
            <p>
              Reported listings go straight to the Admin Review queue (accessible in the footer)
              where moderators can inspect and either keep or remove them.
            </p>
          </details>
        </div>
      </section>

      {/* 11. BOTTOM CTA BANNER */}
      <div className="container">
        <div className="cta-banner">
          <div>
            <h2>Something gathering dust at home?</h2>
            <p>Turn unused items into instant cash and give them a new owner in Kolkata.</p>
          </div>
          <button type="button" className="btn-navy" onClick={openSellModal}>
            + List an item free
          </button>
        </div>
      </div>

      {/* 12. BRANDED FOOTER */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <BrandLogo prefix="ftr" dark size={44} />
              <p style={{ marginTop: 8 }}>
                Kolkata, West Bengal, India · Consumer-to-Consumer (C2C) Pre-Owned Products
                Marketplace.
              </p>
            </div>
            <div>
              <h4>Categories</h4>
              {['Electronics', 'Books', 'Furniture', 'Kitchen', 'Sports'].map((c) => (
                <button
                  key={c}
                  type="button"
                  className="footer-link"
                  onClick={() => jumpCategory(c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <div>
              <h4>Account</h4>
              <button type="button" className="footer-link" onClick={openSellModal}>
                Sell an item
              </button>
              <button
                type="button"
                className="footer-link"
                onClick={() => requireAuth(() => setDrawer({ type: 'account' }))}
              >
                My Account &amp; Listings
              </button>
              <button
                type="button"
                className="footer-link"
                onClick={() => setDrawer({ type: 'wish' })}
              >
                Saved items
              </button>
              <a href="#membership-plans">Membership Plans</a>
            </div>
            <div>
              <h4>Project Info</h4>
              <p style={{ marginBottom: 8 }}>
                BCA Major Project Demo · Techno India University, West Bengal (Batch 2023–2027).
              </p>
              <button
                type="button"
                className="footer-link"
                style={{ color: '#6CE4CE', fontWeight: 700 }}
                onClick={() => setModal({ type: 'admin' })}
              >
                Admin Review Queue (Demo){flaggedItems.length ? ` · ${flaggedItems.length}` : ''}
              </button>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Jugaad Bazar · Becho Aasani Se, Kharido Jugaad Se.</span>
            <span>React Single-File Prototype</span>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          MODALS
         ==================================================================== */}
      <div
        className={`modal-overlay ${modal ? 'open' : ''}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) setModal(null);
        }}
      >
        {modal && (
          <div className={`modal-box ${modal.type === 'detail' ? '' : 'single'}`}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setModal(null)}
              aria-label="Close"
            >
              ×
            </button>

            {/* AUTH MODAL (LOG IN / SIGN UP + CAPTCHA + 6-DIGIT OTP) */}
            {modal.type === 'auth' && (
              <AuthModal
                accounts={accounts}
                showToast={showToast}
                onClose={() => setModal(null)}
                onRegisterAccount={(acc) => setAccounts((prev) => [...prev, acc])}
                onAuthenticated={(verifiedUser) => {
                  const cb = modal.pendingCb;
                  setUser(verifiedUser);
                  setModal(null);
                  showToast(`OTP verified! Welcome, ${verifiedUser.name}.`);
                  if (cb) cb();
                }}
              />
            )}

            {/* PRODUCT DETAIL MODAL */}
            {modal.type === 'detail' && modalItem && (
              <>
                <div className="modal-gallery">
                  <div className="modal-main-img">
                    <img
                      src={modalItem.imgs[activeThumbIdx] || modalItem.imgs[0]}
                      alt={modalItem.title}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = makeFallbackSvg(modalItem.category);
                      }}
                    />
                  </div>
                  {modalItem.imgs.length > 1 && (
                    <div className="modal-thumbs">
                      {modalItem.imgs.map((src, idx) => (
                        <img
                          key={idx}
                          src={src}
                          alt=""
                          className={idx === activeThumbIdx ? 'active' : ''}
                          onClick={() => setActiveThumbIdx(idx)}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="modal-content">
                  <span className="modal-tag">
                    {modalItem.category} · {modalItem.type}
                    {savePct(modalItem) > 0 ? ` · Save ${savePct(modalItem)}%` : ''}
                  </span>
                  <h2>{modalItem.title}</h2>
                  <div className="modal-price">
                    {fmtINR(modalItem.price)}
                    {modalItem.orig > modalItem.price && <s>{fmtINR(modalItem.orig)}</s>}
                  </div>
                  <p style={{ color: 'var(--muted)', fontSize: 14.5 }}>{modalItem.desc}</p>
                  <div className="detail-box">
                    <b>Condition:</b> {modalItem.cond}
                    <br />
                    <b>Declared Defects:</b> {modalItem.defects || 'None declared'}
                    <br />
                    <b>Kolkata Area:</b> {modalItem.loc}
                    <br />
                    <b>Seller:</b>{' '}
                    <a
                      href="#seller"
                      onClick={(e) => {
                        e.preventDefault();
                        setModal({ type: 'seller', sellerName: modalItem.seller });
                      }}
                    >
                      {modalItem.seller}
                    </a>
                    {isOwner(modalItem) ? ' (you)' : ''}
                  </div>

                  <div className="btn-row">
                    {isOwner(modalItem) ? (
                      <>
                        <button
                          type="button"
                          className="btn"
                          onClick={() => {
                            setEditPriceVal(String(modalItem.price));
                            setModal({ type: 'editPrice', id: modalItem.id });
                          }}
                        >
                          Edit Price
                        </button>
                        <button
                          type="button"
                          className="btn"
                          onClick={() => handleToggleSold(modalItem.id)}
                        >
                          {modalItem.sold ? 'Relist' : 'Mark as Sold'}
                        </button>
                        {!modalItem.promoted && (
                          <button
                            type="button"
                            className="btn solid-orange"
                            onClick={() => handlePromoteItem(modalItem.id)}
                          >
                            Promote ₹49 (Demo)
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn danger"
                          onClick={() => setModal({ type: 'confirmRemove', id: modalItem.id })}
                        >
                          Remove
                        </button>
                      </>
                    ) : (
                      <>
                        {modalItem.sold ? (
                          <button type="button" className="btn" disabled>
                            Sold
                          </button>
                        ) : (
                          <>
                            <button
                              type="button"
                              className="btn solid-orange"
                              onClick={() =>
                                requireAuth(() => {
                                  setModal(null);
                                  setDrawer({ type: 'chat', id: modalItem.id });
                                })
                              }
                            >
                              Chat with Seller
                            </button>
                            <button
                              type="button"
                              className="btn"
                              onClick={() =>
                                requireAuth(() => {
                                  setOfferForm({
                                    amount: String(Math.round(modalItem.price * 0.85)),
                                    msg: `Hi, is this still available for pickup in ${modalItem.loc}?`,
                                  });
                                  setModal({ type: 'offer', id: modalItem.id });
                                })
                              }
                            >
                              Make Offer
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          className="btn"
                          onClick={() => toggleWish(modalItem.id)}
                        >
                          {wishlist.includes(modalItem.id) ? '♥ Saved' : '♡ Save'}
                        </button>
                        <button
                          type="button"
                          className="btn"
                          onClick={() => {
                            setReportReason(REPORT_REASONS[0]);
                            setModal({ type: 'report', id: modalItem.id });
                          }}
                        >
                          Report
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </>
            )}

            {/* SELLER PROFILE MODAL */}
            {modal.type === 'seller' && (
              <div className="modal-content">
                <span className="modal-tag">Seller Profile</span>
                <h2>{modal.sellerName}</h2>
                <p style={{ color: 'var(--muted)', fontSize: 14, marginBottom: 14 }}>
                  {liveItems.filter((x) => x.seller === modal.sellerName).length} listing(s) in
                  Kolkata
                </p>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    maxHeight: 360,
                    overflowY: 'auto',
                  }}
                >
                  {liveItems
                    .filter((x) => x.seller === modal.sellerName)
                    .map((x) => (
                      <div
                        key={x.id}
                        className="list-row"
                        onClick={() => openDetailModal(x.id)}
                      >
                        <img
                          src={x.imgs[0]}
                          alt=""
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = makeFallbackSvg(x.category);
                          }}
                        />
                        <div className="list-row-info">
                          <b>{x.title}</b>
                          <span>
                            {fmtINR(x.price)} · {x.cond} · {x.loc}
                            {x.sold ? ' · SOLD' : ''}
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* EDIT PRICE MODAL */}
            {modal.type === 'editPrice' && modalItem && (
              <form
                className="modal-content"
                onSubmit={(e) => handleSaveNewPrice(e, modalItem.id)}
              >
                <h2>Edit Price</h2>
                <p style={{ color: 'var(--muted)', fontSize: 14 }}>{modalItem.title}</p>
                <label className="form-label" htmlFor="edit-price-val">
                  New Price (₹)
                </label>
                <input
                  id="edit-price-val"
                  className="field-input"
                  type="number"
                  min="1"
                  value={editPriceVal}
                  onChange={(e) => setEditPriceVal(e.target.value)}
                />
                <div className="btn-row">
                  <button type="submit" className="btn solid-orange">
                    Save Price
                  </button>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => openDetailModal(modalItem.id)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* CONFIRM REMOVE MODAL */}
            {modal.type === 'confirmRemove' && modalItem && (
              <div className="modal-content">
                <h2>Remove Listing?</h2>
                <p style={{ color: 'var(--muted)', fontSize: 14.5, marginTop: 6 }}>
                  Are you sure you want to remove <b>{modalItem.title}</b> from the marketplace?
                </p>
                <div className="btn-row">
                  <button
                    type="button"
                    className="btn danger"
                    onClick={() => handleConfirmRemove(modalItem.id)}
                  >
                    Yes, Remove
                  </button>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => openDetailModal(modalItem.id)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* REPORT LISTING MODAL */}
            {modal.type === 'report' && modalItem && (
              <form
                className="modal-content"
                onSubmit={(e) => handleSubmitReport(e, modalItem.id)}
              >
                <h2>Report Listing</h2>
                <p style={{ color: 'var(--muted)', fontSize: 14 }}>
                  Tell us what looks wrong. Our moderation team reviews every report.
                </p>
                <label className="form-label" htmlFor="report-reason">
                  Reason
                </label>
                <select
                  id="report-reason"
                  className="field-select"
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                >
                  {REPORT_REASONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                <div className="btn-row">
                  <button type="submit" className="btn solid-orange">
                    Submit Report
                  </button>
                  <button type="button" className="btn" onClick={() => setModal(null)}>
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* MAKE OFFER MODAL */}
            {modal.type === 'offer' && modalItem && (
              <form
                className="modal-content"
                onSubmit={(e) => handleSubmitOffer(e, modalItem.id)}
              >
                <h2>Make an Offer</h2>
                <p style={{ color: 'var(--muted)', fontSize: 14 }}>
                  Asking {fmtINR(modalItem.price)} for {modalItem.title}
                </p>
                <label className="form-label" htmlFor="offer-amt">
                  Your Offer (₹)
                </label>
                <input
                  id="offer-amt"
                  className="field-input"
                  type="number"
                  min="1"
                  value={offerForm.amount}
                  onChange={(e) => setOfferForm({ ...offerForm, amount: e.target.value })}
                />
                <label className="form-label" htmlFor="offer-msg">
                  Message
                </label>
                <textarea
                  id="offer-msg"
                  className="field-textarea"
                  rows={3}
                  value={offerForm.msg}
                  onChange={(e) => setOfferForm({ ...offerForm, msg: e.target.value })}
                />
                <div className="btn-row">
                  <button type="submit" className="btn solid-orange">
                    Send Offer
                  </button>
                  <button type="button" className="btn" onClick={() => setModal(null)}>
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* SELL AN ITEM MODAL */}
            {modal.type === 'sell' && (
              <form className="modal-content" onSubmit={handlePublishListing}>
                <span className="modal-tag">Free Kolkata Listing</span>
                <h2>Sell an Item</h2>

                <label className="form-label" htmlFor="sell-photos">
                  Photos (up to 4)
                </label>
                <input
                  id="sell-photos"
                  className="field-input"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleSellPhotos}
                />
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    marginTop: 6,
                  }}
                >
                  <span style={{ fontSize: 12.5, color: 'var(--muted)' }}>
                    {sellForm.imgs.length
                      ? `${sellForm.imgs.length} photo${sellForm.imgs.length > 1 ? 's' : ''} ready`
                      : 'No photos selected yet.'}
                  </span>
                  <button
                    type="button"
                    className="demo-fill-link"
                    style={{ margin: 0 }}
                    onClick={handleUseSamplePhoto}
                  >
                    + Use Sample Photo (Demo)
                  </button>
                </div>

                <label className="form-label" htmlFor="sell-title">
                  Title *
                </label>
                <input
                  id="sell-title"
                  className="field-input"
                  type="text"
                  placeholder="e.g. Solid teak study table"
                  value={sellForm.title}
                  onChange={(e) => setSellForm({ ...sellForm, title: e.target.value })}
                />

                <div className="form-row-2">
                  <div>
                    <label className="form-label" htmlFor="sell-cat">
                      Category
                    </label>
                    <select
                      id="sell-cat"
                      className="field-select"
                      value={sellForm.category}
                      onChange={(e) => setSellForm({ ...sellForm, category: e.target.value })}
                    >
                      {CATEGORIES.map(([n]) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="form-label" htmlFor="sell-type">
                      Type
                    </label>
                    <select
                      id="sell-type"
                      className="field-select"
                      value={sellForm.type}
                      onChange={(e) => setSellForm({ ...sellForm, type: e.target.value })}
                    >
                      <option value="Used">Used</option>
                      <option value="New">New</option>
                    </select>
                  </div>
                </div>

                <div className="form-row-2">
                  <div>
                    <label className="form-label" htmlFor="sell-price">
                      Price (₹) *
                    </label>
                    <input
                      id="sell-price"
                      className="field-input"
                      type="number"
                      min="1"
                      placeholder="2500"
                      value={sellForm.price}
                      onChange={(e) => setSellForm({ ...sellForm, price: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="form-label" htmlFor="sell-orig">
                      Original Price (optional)
                    </label>
                    <input
                      id="sell-orig"
                      className="field-input"
                      type="number"
                      min="0"
                      placeholder="6000"
                      value={sellForm.orig}
                      onChange={(e) => setSellForm({ ...sellForm, orig: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row-2">
                  <div>
                    <label className="form-label" htmlFor="sell-cond">
                      Condition
                    </label>
                    <select
                      id="sell-cond"
                      className="field-select"
                      value={sellForm.cond}
                      onChange={(e) => setSellForm({ ...sellForm, cond: e.target.value })}
                    >
                      {CONDITIONS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="form-label" htmlFor="sell-loc">
                      Area in Kolkata
                    </label>
                    <select
                      id="sell-loc"
                      className="field-select"
                      value={sellForm.loc}
                      onChange={(e) => setSellForm({ ...sellForm, loc: e.target.value })}
                    >
                      {LOCATIONS.map((l) => (
                        <option key={l} value={l}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <label className="form-label" htmlFor="sell-defects">
                  Declared Defects
                </label>
                <input
                  id="sell-defects"
                  className="field-input"
                  type="text"
                  placeholder="None, or describe any minor wear"
                  value={sellForm.defects}
                  onChange={(e) => setSellForm({ ...sellForm, defects: e.target.value })}
                />

                <label className="form-label" htmlFor="sell-desc">
                  Description
                </label>
                <textarea
                  id="sell-desc"
                  className="field-textarea"
                  rows={3}
                  placeholder="Share age, accessories included, and pickup preference..."
                  value={sellForm.desc}
                  onChange={(e) => setSellForm({ ...sellForm, desc: e.target.value })}
                />

                <div className="btn-row">
                  <button type="submit" className="btn solid-orange" style={{ flex: 1 }}>
                    Publish Listing
                  </button>
                  <button type="button" className="btn" onClick={() => setModal(null)}>
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {/* ADMIN MODERATION MODAL */}
            {modal.type === 'admin' && (
              <div className="modal-content">
                <span className="modal-tag">Admin Review (Demo)</span>
                <h2>Reported Listings ({flaggedItems.length})</h2>
                <p style={{ color: 'var(--muted)', fontSize: 14, marginBottom: 14 }}>
                  Review buyer reports. Keep valid listings or remove policy violators.
                </p>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    maxHeight: 300,
                    overflowY: 'auto',
                  }}
                >
                  {flaggedItems.length ? (
                    flaggedItems.map((i) => (
                      <div key={i.id} className="list-row" style={{ cursor: 'default' }}>
                        <img
                          src={i.imgs[0]}
                          alt=""
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = makeFallbackSvg(i.category);
                          }}
                        />
                        <div className="list-row-info">
                          <b>{i.title}</b>
                          <span>
                            {i.reports} report{i.reports > 1 ? 's' : ''} · {i.seller}
                          </span>
                        </div>
                        <button
                          type="button"
                          className="btn solid-teal"
                          style={{ padding: '6px 10px', fontSize: 12 }}
                          onClick={() => handleAdminKeep(i.id)}
                        >
                          Keep
                        </button>
                        <button
                          type="button"
                          className="btn danger"
                          style={{ padding: '6px 10px', fontSize: 12 }}
                          onClick={() => handleAdminRemove(i.id)}
                        >
                          Remove
                        </button>
                      </div>
                    ))
                  ) : (
                    <p style={{ color: 'var(--muted)', fontSize: 14, padding: '12px 0' }}>
                      No reported listings right now. Open any item and click Report to test.
                    </p>
                  )}
                </div>
                <div
                  className="btn-row"
                  style={{ borderTop: '1px solid var(--line)', paddingTop: 14 }}
                >
                  <button type="button" className="btn" onClick={handleResetDemo}>
                    Reset Demo Data (54 Items)
                  </button>
                  <button
                    type="button"
                    className="btn solid-navy"
                    onClick={() => setModal(null)}
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ====================================================================
          SLIDE-OVER DRAWERS (WISHLIST, MESSAGES, CHAT, ACCOUNT)
         ==================================================================== */}
      <div
        className={`drawer-backdrop ${drawer ? 'open' : ''}`}
        onClick={() => setDrawer(null)}
      />
      <aside className={`drawer-panel ${drawer ? 'open' : ''}`}>
        {drawer && (
          <>
            <div className="drawer-head">
              <h2>
                {drawer.type === 'wish' &&
                  `Saved Items (${wishlist.map(findItem).filter((i) => i && !i.removed).length})`}
                {drawer.type === 'msgs' && `Messages (${activeThreads.length})`}
                {drawer.type === 'chat' && chatItem && `Chat with ${chatItem.seller}`}
                {drawer.type === 'account' && 'My Account & Listings'}
              </h2>
              <button
                type="button"
                className="btn"
                style={{ padding: '5px 11px' }}
                onClick={() => setDrawer(null)}
              >
                ×
              </button>
            </div>

            {/* WISHLIST DRAWER */}
            {drawer.type === 'wish' && (
              <div className="drawer-list">
                {wishlist.map(findItem).filter((i) => i && !i.removed).length ? (
                  wishlist
                    .map(findItem)
                    .filter((i) => i && !i.removed)
                    .map((i) => (
                      <div
                        key={i.id}
                        className="list-row"
                        onClick={() => {
                          setDrawer(null);
                          openDetailModal(i.id);
                        }}
                      >
                        <img
                          src={i.imgs[0]}
                          alt=""
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = makeFallbackSvg(i.category);
                          }}
                        />
                        <div className="list-row-info">
                          <b>{i.title}</b>
                          <span>
                            {fmtINR(i.price)} · {i.loc}
                          </span>
                        </div>
                      </div>
                    ))
                ) : (
                  <p style={{ color: 'var(--muted)', fontSize: 14, padding: '20px 0' }}>
                    Tap ♡ on any listing to save it here.
                  </p>
                )}
              </div>
            )}

            {/* MESSAGES INBOX DRAWER */}
            {drawer.type === 'msgs' && (
              <div className="drawer-list">
                {activeThreads.length ? (
                  activeThreads.map((k) => {
                    const it = findItem(k);
                    const last = messages[k][messages[k].length - 1];
                    return (
                      <div
                        key={k}
                        className="list-row"
                        onClick={() => setDrawer({ type: 'chat', id: it.id })}
                      >
                        <img
                          src={it.imgs[0]}
                          alt=""
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = makeFallbackSvg(it.category);
                          }}
                        />
                        <div className="list-row-info">
                          <b>{it.title}</b>
                          <span>{last.text.slice(0, 48)}</span>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p style={{ color: 'var(--muted)', fontSize: 14, padding: '20px 0' }}>
                    No conversations yet. Open a listing and tap Chat with Seller.
                  </p>
                )}
              </div>
            )}

            {/* ACTIVE CHAT DRAWER */}
            {drawer.type === 'chat' && chatItem && (
              <>
                <div className="chat-ctx">
                  <b>{chatItem.title}</b> · {fmtINR(chatItem.price)} · {chatItem.loc}
                </div>
                <div className="drawer-list" ref={chatLogRef}>
                  {(messages[chatItem.id] || []).length ? (
                    messages[chatItem.id].map((m, idx) => (
                      <div key={idx} className={`bubble ${m.from}`}>
                        {m.text}
                      </div>
                    ))
                  ) : (
                    <p style={{ color: 'var(--muted)', fontSize: 14 }}>
                      Say hi and ask about condition, price, or pickup in Kolkata.
                    </p>
                  )}
                </div>
                <form
                  className="chat-form"
                  onSubmit={(e) => handleSendChat(e, chatItem.id)}
                >
                  <input
                    type="text"
                    value={chatText}
                    onChange={(e) => setChatText(e.target.value)}
                    placeholder="Type a message..."
                    autoComplete="off"
                  />
                  <button type="submit" className="btn solid-navy">
                    Send
                  </button>
                </form>
              </>
            )}

            {/* ACCOUNT & MY LISTINGS DRAWER */}
            {drawer.type === 'account' && user && (
              <>
                <div className="profile-card">
                  <b style={{ fontSize: 15.5, color: 'var(--navy)' }}>{user.name}</b>
                  {user.verifiedOtp && (
                    <span className="otp-verified-badge">✓ OTP Verified</span>
                  )}
                  <br />
                  <span style={{ color: 'var(--muted)' }}>✉ {user.gmail}</span>
                  <br />
                  <span style={{ color: 'var(--muted)' }}>📱 +91 {user.mobile}</span>
                  <div className="profile-badges">
                    <span className="p-pill">
                      Buyer:{' '}
                      {user.buyerPlan
                        ? `${user.buyerPlan.name} (${user.buyerPlan.cycle})`
                        : 'Buyer Basic'}
                    </span>
                    <span className="p-pill seller">
                      Seller:{' '}
                      {user.sellerPlan
                        ? `${user.sellerPlan.name} (${user.sellerPlan.cycle})`
                        : 'Seller Starter'}
                    </span>
                  </div>
                </div>

                <div className="drawer-list">
                  {liveItems.filter(isOwner).length ? (
                    liveItems.filter(isOwner).map((i) => (
                      <div
                        key={i.id}
                        className="list-row"
                        onClick={() => {
                          setDrawer(null);
                          openDetailModal(i.id);
                        }}
                      >
                        <img
                          src={i.imgs[0]}
                          alt=""
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = makeFallbackSvg(i.category);
                          }}
                        />
                        <div className="list-row-info">
                          <b>{i.title}</b>
                          <span>
                            {fmtINR(i.price)} ·{' '}
                            {i.sold ? 'Sold' : i.promoted ? 'Promoted' : 'Live'}
                          </span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p style={{ color: 'var(--muted)', fontSize: 14, padding: '12px 0' }}>
                      You have not posted any listings yet.
                    </p>
                  )}
                </div>

                <div className="btn-row">
                  <button
                    type="button"
                    className="btn solid-orange"
                    style={{ flex: 1 }}
                    onClick={() => {
                      setDrawer(null);
                      openSellModal();
                    }}
                  >
                    + New Listing
                  </button>
                  <button type="button" className="btn" onClick={handleSignOut}>
                    Sign Out
                  </button>
                </div>
              </>
            )}
          </>
        )}
      </aside>

      {/* TOAST NOTIFICATION */}
      {toastMsg && (
        <div className="toast" style={{ display: 'block' }}>
          {toastMsg}
        </div>
      )}
    </>
  );
}