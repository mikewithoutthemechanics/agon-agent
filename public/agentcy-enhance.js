(() => {
  const doc = document
  if (doc.getElementById('agentcy-live-enhancement')) return

  const style = doc.createElement('style')
  style.id = 'agentcy-live-enhancement'
  style.textContent = `
    .footer { display:block !important; }
    .agentcy-footer-clean { display:none !important; }
    .footer .footer-bottom-logo { display:none !important; }
    .footer .footer-link-wrap { display:block !important; }
    .footer .footer-link-list:not(.bottom) { display:none !important; }
    .footer .footer-link-list.bottom { display:flex !important; gap:18px; flex-wrap:wrap; margin:0 !important; }
    .footer .footer-bottom-row { display:flex !important; align-items:flex-end !important; justify-content:space-between !important; gap:20px !important; padding-top:34px !important; }
    .footer .footer-bottom-row:before { content:'✦  agentcy'; color:#f4f5f1; font:700 clamp(1.55rem,3vw,2.3rem)/1 Arial,sans-serif; letter-spacing:-.07em; }
    .footer .footer-bottom-row-inner { display:flex !important; flex-direction:column !important; align-items:flex-end !important; gap:5px; }
    .footer .footer-bottom-row-text { color:rgba(244,245,241,.66) !important; font:500 11px/1.4 Arial,sans-serif !important; }
    .footer .footer-bottom-row-text .footer-bottom-row-text { font:inherit !important; }
    .footer .agentcy-footer-contact { color:#a9e9e0 !important; text-decoration:none; }
    .agentcy-client-carousel { padding:0 5vw 5.5rem; background:#f2f0e8; color:#161a1f; overflow:hidden; }
    .agentcy-client-carousel-head { max-width:1200px; margin:0 auto 18px; display:flex; justify-content:space-between; align-items:end; gap:20px; }
    .agentcy-client-carousel-head h2 { margin:0; font:500 clamp(2rem,4vw,3.4rem)/.95 Georgia,serif; letter-spacing:-.06em; }
    .agentcy-client-carousel-head p { max-width:315px; margin:0; color:#57616a; font-size:13px; line-height:1.45; }
    .agentcy-client-track { display:flex; gap:12px; max-width:1200px; margin:auto; overflow-x:auto; scroll-snap-type:x mandatory; padding-bottom:8px; scrollbar-width:thin; }
    .agentcy-client-card { flex:0 0 255px; min-height:165px; padding:18px; border:1px solid #cdd0cf; border-radius:14px; background:#fafaf7; color:#161a1f; text-decoration:none; scroll-snap-align:start; display:flex; flex-direction:column; justify-content:space-between; transition:transform .2s,box-shadow .2s; }
    .agentcy-client-card:hover { transform:translateY(-4px); box-shadow:0 14px 25px rgba(24,30,32,.12); }
    .agentcy-client-card span { font:500 10px/1 'DM Mono',monospace; letter-spacing:.1em; text-transform:uppercase; color:#6b7779; }
    .agentcy-client-card strong { font:500 22px/1.04 Georgia,serif; letter-spacing:-.045em; }
    .agentcy-client-card em { color:#147b77; font:500 11px/1 Arial,sans-serif; font-style:normal; }
    @media (max-width:700px) { .footer .footer-bottom-row { align-items:flex-start !important; flex-direction:column; } .footer .footer-bottom-row-inner { align-items:flex-start !important; } .agentcy-client-carousel { padding:0 24px 4rem; } .agentcy-client-carousel-head { display:block; } .agentcy-client-carousel-head p { margin-top:12px; } }
  `
  doc.head.append(style)

  const footer = doc.querySelector('.footer')
  if (footer) {
    const footerLinks = footer.querySelector('.footer-link-list.bottom')
    if (footerLinks) {
      footerLinks.innerHTML = `
        <a href="#about-section" class="footer-link">About</a>
        <a href="#service-section" class="footer-link">Services</a>
        <a href="#project-section" class="footer-link">Projects</a>
        <a href="#pricing-section" class="footer-link">Pricing</a>
        <a href="#FAQ-section" class="footer-link">FAQs</a>
        <a class="agentcy-footer-contact footer-link" href="mailto:ai@agentcy.co.za">ai@agentcy.co.za</a>
        <a class="agentcy-footer-contact footer-link" href="https://wa.me/27837915429" target="_blank" rel="noopener">WhatsApp</a>`
    }
    const footerMeta = footer.querySelector('.footer-bottom-row-inner')
    if (footerMeta) {
      footerMeta.innerHTML = `<div class="footer-bottom-row-text">AI engineers on site across South Africa</div><div class="footer-bottom-row-text">Ballito · Knysna · Working nationally</div>`
    }
  }

  const integration = doc.querySelector('#integrations-section')
  if (integration && !doc.querySelector('.agentcy-client-carousel')) {
    const projects = [
      ['Constructwise Engineering', 'Engineering systems', '/projects/constructwise-engineering.html'],
      ['AutoGroup', 'Automotive operations', '/projects/autogroup.html'],
      ['Midlands Berry Farm', 'Farm operations', '/projects/midlands-berry-farm.html'],
      ['G23 Property Investments', 'Property operations', '/projects/g23-property-investments.html'],
      ['Bridge OS', 'Operating systems', '/projects/bridge-os.html'],
      ['Western Solar Co', 'Solar delivery', '/projects/western-solar-co.html'],
      ['RealtyFirst', 'Real estate', '/projects/realtyfirst.html'],
    ]
    const carousel = doc.createElement('section')
    carousel.className = 'agentcy-client-carousel'
    carousel.setAttribute('aria-label', 'Selected Agentcy project environments')
    carousel.innerHTML = `<div class="agentcy-client-carousel-head"><h2>Selected project environments.</h2><p>Practical systems built around the way South African teams actually work.</p></div><div class="agentcy-client-track">${projects.map(([name, industry, href]) => `<a class="agentcy-client-card" href="${href}"><span>${industry}</span><strong>${name}</strong><em>View system story →</em></a>`).join('')}</div>`
    integration.before(carousel)
  }
})()
