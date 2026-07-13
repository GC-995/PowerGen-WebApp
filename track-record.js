(function(){
  var el = document.querySelector('.tr-gallery');
  if(!el || !window.Swiper) return;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  new Swiper(el, {
    loop: true,
    speed: reduceMotion ? 0 : 500,
    autoplay: reduceMotion ? false : { delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true },
    keyboard: { enabled: true, onlyInViewport: true },
    grabCursor: true,
    navigation: {
      nextEl: el.querySelector('.swiper-button-next'),
      prevEl: el.querySelector('.swiper-button-prev')
    },
    pagination: {
      el: el.querySelector('.swiper-pagination'),
      clickable: true
    }
  });
})();
