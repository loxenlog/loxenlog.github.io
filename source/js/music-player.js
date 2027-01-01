(function () {
  var songs = [
    { name: 'Colorful', artist: 'H△G, Mili', url: '/music/colorful.mp3', cover: '/music/colorful.jpg', lrc: '/music/colorful.lrc' },
    { name: 'Chocological (Key Ingredient ver.)', artist: 'Mili', url: '/music/chocological.mp3', cover: '/music/chocological.jpg', lrc: '/music/chocological.lrc' },
    { name: 'Ceremony', artist: 'New Order', url: '/music/ceremony.mp3', cover: '/music/ceremony.jpg', lrc: '/music/ceremony.lrc' },
    { name: '25', artist: 'The Fur.', url: '/music/25.mp3', cover: '/music/25.jpg', lrc: '/music/25.lrc' },
    { name: 'Undertale', artist: 'Toby Fox', url: '/music/undertale.mp3', cover: '/music/undertale.jpg', lrc: '/music/undertale.lrc' },
    { name: '最終公演', artist: '大森靖子', url: '/music/saishuu-kouen.mp3', cover: '/music/saishuu-kouen.jpg', lrc: '/music/saishuu-kouen.lrc' },
    { name: '転がる岩、君に朝が降る', artist: '結束バンド', url: '/music/korogaru-iwa.mp3', cover: '/music/korogaru-iwa.jpg', lrc: '/music/korogaru-iwa.lrc' }
  ];
  function init() {
    if (window.__loxenPlayer || typeof APlayer === 'undefined') return;
    var el = document.createElement('div');
    el.id = 'loxen-music-player';
    document.body.appendChild(el);
    window.__loxenPlayer = new APlayer({
      container: el,
      fixed: true,
      autoplay: false,
      order: 'random',
      volume: 0.7,
      lrcType: 3,
      audio: songs
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
