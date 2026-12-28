// ==UserScript==
// @name         JP Game Wiki Ad Blocker
// @namespace    https://github.com/hide77777/rule-sets
// @version      1.0.0
// @description  Hide ads, empty ad wrappers, sticky footer overlays, and side takeover ads on major Japanese game wikis
// @author       Gemini
// @match        *://*.game8.jp/*
// @match        *://*.gamewith.jp/*
// @match        *://*.kamigame.jp/*
// @match        *://*.altema.jp/*
// @match        *://*.appmedia.jp/*
// @match        *://*.gamepedia.jp/*
// @match        *://*.gamerch.com/*
// @match        *://*.wikiwiki.jp/*
// @match        *://*.atwiki.jp/*
// @match        *://*.wicurio.com/*
// @updateURL    https://raw.githubusercontent.com/hide77777/rule-sets/main/Userscripts/jp-game-wiki-adblock.user.js
// @downloadURL  https://raw.githubusercontent.com/hide77777/rule-sets/main/Userscripts/jp-game-wiki-adblock.user.js
// @run-at       document-start
// @grant        none
// ==/UserScript==

const css = `
  /* 1. Common: Google AdSense / external ad network containers */
  .l-sideAd,
  .p-ad,
  .a-ad,
  .ad-wrapper,
  .c-ad,
  [class*="side-ad"],
  [class*="sideAd"],
  [id*="div-gpt-ad"],
  [id*="google_ads_iframe"],
  iframe[src*="googlesyndication"],
  iframe[src*="doubleclick"],
  ins.adsbygoogle {
    display: none !important;
  }

  /* 2. Common: Sticky footer / overlay / anchor ads */
  div:has(> #gCloseButton),
  #gCloseButton,
  .p-floatingBanner,
  .l-footerAd,
  .ad-overlay,
  .overlay-ad,
  .sticky-ad,
  .fixed-ad,
  .footer-ad,
  .c-overlay-ad,
  .gdb-overlay,
  .kamigame-ad,
  .kg-overlay-ad,
  [id*="overlay-ad"],
  [id*="footer-ad"],
  [id*="anchor-ad"],
  [class*="overlay-ad"],
  [class*="overlayAd"],
  [class*="footer-ad"],
  [class*="footerAd"],
  [class*="anchor-ad"],
  [class*="anchorAd"],
  [class*="sticky-ad"],
  [class*="stickyAd"],
  [class*="fixed-ad"],
  [class*="wipe-ad"],
  [class*="wipeAd"],
  div[style*="position: fixed"][style*="bottom: 0"]:has(ins.adsbygoogle),
  div[style*="position: fixed"][style*="bottom: 0"]:has([id*="div-gpt-ad"]),
  div[style*="position: fixed"][style*="bottom: 0"]:has(iframe[src*="google"]) {
    display: none !important;
    height: 0 !important;
    min-height: 0 !important;
  }

  /* 3. Game8: Hide ad-free plan links and buttons */
  a[href*="ad_free"],
  a[href*="ad-free"] {
    display: none !important;
  }

  /* 4. AppMedia: Hide side takeover ads */
  .jack_ad_container {
    display: none !important;
  }
`;

function injectStyle() {
  if (document.getElementById('jp-game-wiki-adblock-style')) return;
  const style = document.createElement('style');
  style.id = 'jp-game-wiki-adblock-style';
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);
}

injectStyle();
document.addEventListener('DOMContentLoaded', injectStyle);
new MutationObserver(injectStyle).observe(document.documentElement, { childList: true, subtree: true });
