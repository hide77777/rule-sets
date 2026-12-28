// ==UserScript==
// @name         Baidu Ad Blocker
// @namespace    https://github.com/hide77777/rule-sets
// @version      1.0.3
// @description  Hide search ads, sidebar promo blocks, and brand ads (品牌广告) on Baidu desktop and mobile
// @author       Gemini
// @match        *://*.baidu.com/*
// @updateURL    https://raw.githubusercontent.com/hide77777/rule-sets/main/Userscripts/baidu.user.js
// @downloadURL  https://raw.githubusercontent.com/hide77777/rule-sets/main/Userscripts/baidu.user.js
// @run-at       document-start
// @grant        none
// ==/UserScript==

const css = `
  /* 1. Desktop (www.baidu.com): Standard search ads, brand ads, and sidebar promo */
  #content_left > div:has(.c-text-public),
  #content_left > div:has([data-tuiguang]),
  #content_left > div:has(.c-tuiguang),
  #content_left > div:has(.ec-tuiguang),
  #content_left > div:has(span:is([class*="tuiguang"], [data-click*="v2"])),
  #content_left > div:has(a[data-landurl]),
  #content_left > div:has([cmatchid]),
  #content_left > div:has([tpl*="brand"]),
  #content_left > div:has([tpl*="pinzhuan"]),
  #content_left > div:has([srcid="4525"]),
  #content_left > div:has([class*="brand_ad"]),
  #content_left > div:has([class*="ec_wise_pp"]),
  #content_right div:has(a[href*="e.baidu.com"]),
  #content_right > div:has([class*="brand"]),
  #content_right > div:has([class*="ec_"]),

  /* 2. Mobile (m.baidu.com): Standard search ad containers */
  .ec_wise_ad,
  .ec_ad_results,
  [class*="ec_wise_ad"],
  [class*="ec-ad"],
  [data-cmatchid],
  .c-result[tpl="ad"],
  .c-result[data-ad],
  .c-result:has(.ec-tuiguang),
  .c-result:has([data-tuiguang]),
  .c-result:has(.ec_label),
  .c-result:has(.ec-ad-icon),
  .result-op:has([data-tuiguang]),
  .ec_ad_banner,
  .ad-banner,
  #page-relative .ec_wise_ad,
  div[class*="ad_result"],
  div[class*="ad-wrapper"],

  /* 3. Brand ads (品牌广告 / Pinzhuan) */
  .ec_wise_pp,
  [class*="ec_wise_pp"],
  [class*="brand_ad"],
  [class*="brand-ad"],
  .c-result[tpl*="brand"],
  .c-result[tpl*="pinzhuan"] {
    display: none !important;
  }
`;

function injectStyle() {
  if (document.getElementById('baidu-ad-blocker-style')) return;
  const style = document.createElement('style');
  style.id = 'baidu-ad-blocker-style';
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);
}

// Hide desktop & mobile cards containing "品牌广告" or "广告" label text
function hideBrandAds() {
  const roots = [
    ...document.querySelectorAll('#content_left > div, #content_right > div, .c-result, .result, .result-op, .ec_wise_ad')
  ];

  for (const card of roots) {
    if (card.style.display === 'none') continue;
    const labels = card.querySelectorAll('span, a, div, em, i');
    for (const el of labels) {
      if (el.children.length > 0) continue;
      const text = (el.textContent || '').replace(/\s+/g, '').trim();
      if (text === '品牌广告' || text === '广告' || text.includes('品牌广告')) {
        card.style.setProperty('display', 'none', 'important');
        break;
      }
    }
  }
}

function run() {
  injectStyle();
  hideBrandAds();
}

run();
document.addEventListener('DOMContentLoaded', run);
new MutationObserver(run).observe(document.documentElement, { childList: true, subtree: true });
