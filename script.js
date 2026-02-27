console.log('js started');

var lineDrawing = anime({
  targets: '#lineDrawing .lines path',
  strokeDashoffset: [anime.setDashoffset, 0],
  easing: 'easeInOutSine',
  duration: 10000,
  delay: function(el,i) { return i * 100},
  direction: 'alternate',
  loop: true
});