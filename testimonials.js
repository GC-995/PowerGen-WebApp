(function(){
  // ---- Structured testimonial data — single source of truth ----
  // Sourced from real Google reviews of Swastik Power. Add/remove/edit entries here.
  var testimonials = [
    {
      name: "Rohin Singla",
      reviewCount: "5 reviews",
      rating: 5,
      date: "a year ago",
      text: "Swastik Power has been a game-changer for our business. We recently purchased the Kirloskar CPCB4 compliant genset, and it has performed beyond our expectations. The genset's advanced features, such as the genset controller and on-board diagnostics, have greatly simplified our monitoring and maintenance tasks. The team at Swastik Power was incredibly helpful and professional throughout the purchasing process!",
      color: "orange"
    },
    {
      name: "Sahib Preet",
      reviewCount: "3 reviews",
      rating: 5,
      date: "a year ago",
      text: "great hospitality and found everything I needed",
      color: "green"
    },
    {
      name: "m s",
      reviewCount: "6 reviews",
      rating: 5,
      date: "a year ago",
      text: "Rajneesh Sharma guided me through the Kirloskar 125 KVA Generator Purchase process, extremely satisfied with the service provided 👍",
      color: "navy"
    },
    {
      name: "Aryan Badyal",
      reviewCount: "5 reviews",
      rating: 5,
      date: "a year ago",
      text: "Purchasing a Kirloskar CPCB4 genset from Swastik Power was a seamless experience. The genset's advanced features like real-time monitoring and electronic engine speed control have made our operations smoother. The installation process was quick and professional, and the after-sales service has been excellent! Happy to purchase it 🙏☺️",
      color: "blue"
    },
    {
      name: "Sourish Parashar",
      reviewCount: "",
      rating: 5,
      date: "just now",
      text: "Had a very smooth experience while purchasing 30 KVA Genset from Swastik Power last month, the after sales support really gave me a peace of mind. Thank you!",
      color: "orange"
    }
  ];

  var GOOGLE_G_SVG = '<svg viewBox="0 0 48 48" width="16" height="16" aria-hidden="true"><path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z"/><path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z"/><path fill="#FBBC05" d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24s.85 6.91 2.34 9.88z"/><path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z"/></svg>';

  var STAR_SVG = '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M10 1.5l2.59 5.25 5.79.84-4.19 4.09.99 5.77L10 14.9l-5.18 2.55.99-5.77-4.19-4.09 5.79-.84z"/></svg>';

  function esc(s){ return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

  function initials(name){
    var parts = name.trim().split(/\s+/);
    var first = parts[0] ? parts[0][0] : '';
    var last = parts.length>1 ? parts[parts.length-1][0] : '';
    return (first+last).toUpperCase();
  }

  function starsHTML(rating){
    var html = '';
    for(var i=0;i<5;i++){
      html += '<span class="tm-star'+(i<rating?' filled':'')+'">'+STAR_SVG+'</span>';
    }
    return html;
  }

  function cardHTML(t){
    return ''
      + '<div class="tm-card">'
      +   '<div class="tm-head">'
      +     '<div class="tm-avatar '+t.color+'">'+esc(initials(t.name))+'</div>'
      +     '<div class="tm-who">'
      +       '<p class="tm-name">'+esc(t.name)+'</p>'
      +       (t.reviewCount ? '<p class="tm-meta">'+esc(t.reviewCount)+'</p>' : '')
      +     '</div>'
      +     '<div class="tm-google" title="Posted on Google">'+GOOGLE_G_SVG+'</div>'
      +   '</div>'
      +   '<div class="tm-stars" role="img" aria-label="'+t.rating+' out of 5 stars">'+starsHTML(t.rating)+'</div>'
      +   '<p class="tm-text">'+esc(t.text)+'</p>'
      +   (t.date ? '<p class="tm-date">'+esc(t.date)+'</p>' : '')
      + '</div>';
  }

  // ---- Render cards ----
  var wrapper = document.querySelector('.tm-swiper .swiper-wrapper');
  if(wrapper){
    wrapper.innerHTML = testimonials.map(function(t){ return '<div class="swiper-slide">'+cardHTML(t)+'</div>'; }).join('');
  }

  // ---- Swiper init (respects prefers-reduced-motion) ----
  // Desktop/tablet slide counts are capped by how many testimonials actually exist,
  // so loop mode stays smooth as reviews are added or removed later.
  var n = testimonials.length;
  var desktopPV = n >= 6 ? 3 : Math.max(1, Math.min(2, n - 1));
  var tabletPV = Math.max(1, Math.min(2, n - 1));
  var canLoop = n > desktopPV;

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var el = document.querySelector('.tm-swiper');
  if(el && window.Swiper){
    new Swiper(el, {
      loop: canLoop,
      centeredSlides: true,
      spaceBetween: 24,
      slidesPerView: 1,
      speed: reduceMotion ? 0 : 550,
      autoplay: reduceMotion ? false : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true },
      keyboard: { enabled: true, onlyInViewport: true },
      grabCursor: true,
      navigation: {
        nextEl: el.querySelector('.swiper-button-next'),
        prevEl: el.querySelector('.swiper-button-prev')
      },
      pagination: {
        el: el.querySelector('.swiper-pagination'),
        clickable: true
      },
      breakpoints: {
        0:    { slidesPerView: 1, spaceBetween: 16 },
        768:  { slidesPerView: tabletPV, spaceBetween: 20 },
        1100: { slidesPerView: desktopPV, spaceBetween: 24 }
      }
    });
  }
})();
