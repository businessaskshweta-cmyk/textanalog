/* =====================================================
TEXTANALOG – SITE SETTINGS & TRACKING
Edit ONLY the CONFIG block below.
===================================================== */
window.TA_CONFIG = {
// ---- Tracking (leave "" if not using) ----
// Tip: if you set up GA4 / Pixel INSIDE Google Tag Manager, fill only gtmId
// and leave ga4Id / metaPixelId empty, so conversions aren't counted twice.
gtmId: "", // e.g. "GTM-ABC1234"
ga4Id: "", // e.g. "G-XXXXXXXXXX"
googleAdsId: "", // e.g. "AW-123456789"
googleAdsLeadLabel: "", // e.g. "AbC-dEfGhIjKlMn" (Google Ads > Conversions > Tag setup)
metaPixelId: "", // e.g. "123456789012345"

// ---- Contact ----
leadEmail: "shwetabansal783@gmail.com", // form enquiries are delivered here
email: "shwetabansal783@gmail.com", // shown on the website
phone: "+917982803349",
phoneDisplay: "+91 79828 03349",
whatsapp: "917982803349", // country code + number, no "+" or spaces

// ---- Links (leave "" to hide a link) ----
social: {
instagram: "https://www.instagram.com/textanalog/",
facebook: "",
linkedin: "",
youtube: "",
googleReviews: "", // your Google Business Profile reviews link
googleWriteReview: "", // GBP "Ask for reviews" link
shwetaLinkedin: "https://www.linkedin.com/in/bansalshwetas/",
amitLinkedin: ""
}
};

/* ======== Don't edit below this line ======== */
(function () {
var C = window.TA_CONFIG;
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
window.gtag = gtag;
function load(src) { var s = document.createElement('script'); s.async = true; s.src = src; document.head.appendChild(s); }

// Google Tag Manager
if (C.gtmId) {
dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
load('https://www.googletagmanager.com/gtm.js?id=' + C.gtmId);
}
// GA4 / Google Ads (direct)
var gid = C.ga4Id || C.googleAdsId;
if (gid) {
load('https://www.googletagmanager.com/gtag/js?id=' + gid);
gtag('js', new Date());
if (C.ga4Id) gtag('config', C.ga4Id);
if (C.googleAdsId) gtag('config', C.googleAdsId);
}
// Meta Pixel
if (C.metaPixelId) {
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', C.metaPixelId);
fbq('track', 'PageView');
}

// UTM / click-ID capture (kept for the visit so the form can send it)
var KEYS = ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid','fbclid','gbraid','wbraid'];
try {
var p = new URLSearchParams(location.search);
var stored = JSON.parse(localStorage.getItem('ta_attr') || '{}');
var hasNew = KEYS.some(function (k) { return p.get(k); });
if (hasNew) {
stored = {};
KEYS.forEach(function (k) { if (p.get(k)) stored[k] = p.get(k); });
stored.landing_page = location.href;
stored.referrer = document.referrer || 'direct';
localStorage.setItem('ta_attr', JSON.stringify(stored));
} else if (!stored.landing_page) {
stored.landing_page = location.href;
stored.referrer = document.referrer || 'direct';
localStorage.setItem('ta_attr', JSON.stringify(stored));
}
window.TA_ATTR = stored;
} catch (e) {
window.TA_ATTR = { landing_page: location.href, referrer: document.referrer || 'direct' };
}

// Lead conversion (called on thank-you page)
window.taTrackLead = function () {
if (window.fbq) fbq('track', 'Lead');
if (C.ga4Id) gtag('event', 'generate_lead');
if (C.googleAdsId && C.googleAdsLeadLabel) gtag('event', 'conversion', { send_to: C.googleAdsId + '/' + C.googleAdsLeadLabel });
dataLayer.push({ event: 'lead_submitted' });
};
})();