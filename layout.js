/* Textanalog – shared header, footer & settings.
   Change phone, email, social links and Google review link HERE only. */
document.documentElement.classList.add('js');

window.TA = {
  cfg: {
    phone: "917982803349",
    phoneShow: "+91 79828 03349",
    email: "info@textanalog.com",
    review: "https://g.page/r/YOUR-REVIEW-ID/review",   // ← paste your Google review link
    gmb: "https://www.google.com/maps/search/?api=1&query=Textanalog+Delhi",
    instagram: "https://www.instagram.com/textanalogdotcom/",
    facebook: "https://www.facebook.com/textanalog",      // ← check this
    linkedin: "https://www.linkedin.com/in/bansalshwetas",
    youtube: "https://www.youtube.com/@textanalog"         // ← check this
  },
  pages: [["index.html","Home"],["services.html","Services"],["work.html","Work"],["about.html","About"],["reviews.html","Reviews"],["contact.html","Contact"]],
  wa(msg){ return "https://wa.me/" + this.cfg.phone + "?text=" + encodeURIComponent(msg || "Hi Textanalog, I'd like a free growth audit."); },
  foot(){
    const c = this.cfg;
    const links = this.pages.map(p => `<a href="${p[0]}">${p[1]}</a>`).join('');
    document.currentScript.insertAdjacentHTML('afterend', `
<footer class="ft"><div class="wrap">
  <div><a href="index.html" class="logo"><span>Text</span><b>analog</b></a>
    <p style="margin-top:12px">Digital thinking. Meaningful growth.<br>A 21st century digital marketing agency for brands in India, USA, UK &amp; UAE.</p></div>
  <div><h4>Explore</h4>${links}<a href="privacy-policy.html">Privacy Policy</a></div>
  <div><h4>Contact</h4><a href="tel:+${c.phone}">${c.phoneShow}</a><a href="mailto:${c.email}">${c.email}</a><a href="${this.wa()}" target="_blank" rel="noopener">WhatsApp us</a><p>Delhi, India</p></div>
  <div><h4>Follow</h4><a href="${c.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${c.facebook}" target="_blank" rel="noopener">Facebook</a><a href="${c.linkedin}" target="_blank" rel="noopener">LinkedIn</a><a href="${c.youtube}" target="_blank" rel="noopener">YouTube</a><a href="${c.review}" target="_blank" rel="noopener">★ Review us on Google</a></div>
  <p class="copy">© ${new Date().getFullYear()} Textanalog. All rights reserved.</p>
</div></footer>
<div class="flt"><a class="call" href="tel:+${c.phone}" aria-label="Call us">📞</a><a class="wa" href="${this.wa()}" target="_blank" rel="noopener" aria-label="WhatsApp us">💬</a></div>`);
  }
};

(function(){
  let p = location.pathname.split('/').pop() || 'index.html';
  if (p.indexOf('.') < 0) p += '.html';
  const nav = TA.pages.map(x => `<a href="${x[0]}"${x[0] === p ? ' class="on" aria-current="page"' : ''}>${x[1]}</a>`).join('');
  document.currentScript.insertAdjacentHTML('afterend', `
<a class="skip" href="#main">Skip to content</a>
<header class="hdr"><div class="wrap">
  <a href="index.html" class="logo" aria-label="Textanalog home"><span>Text</span><b>analog</b></a>
  <button class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="nav">☰</button>
  <nav class="nav" id="nav">${nav}<a href="contact.html" class="btn btn-p">Free Audit</a></nav>
</div></header>`);
})();