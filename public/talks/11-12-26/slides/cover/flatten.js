// The scene is built as SVGs with one <rect> per pixel (about 39,000 on this slide), which runs iOS Safari out of memory.
// Swap each SVG for one image of itself: same size, same look, a single element instead of thousands.
(function () {
  const ser = new XMLSerializer();
  document.querySelectorAll('.inside-page svg').forEach(svg => {
    if (svg.querySelectorAll('rect').length < 40) return;
    const img = new Image();
    img.width = +svg.getAttribute('width');
    img.height = +svg.getAttribute('height');
    img.alt = '';
    img.style.cssText = 'image-rendering:pixelated;display:block';
    img.src = URL.createObjectURL(new Blob([ser.serializeToString(svg)], { type: 'image/svg+xml' }));
    svg.replaceWith(img);
  });
})();
