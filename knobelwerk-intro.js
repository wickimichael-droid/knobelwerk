(() => {
  const button = document.querySelector('[data-kw-play]');
  if (!button) return;
  button.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const host = button.closest('[data-kw-video]');
    if (!host || !/^[\w-]{11}$/.test(host.dataset.kwVideo)) return;
    event.preventDefault();
    const frame = document.createElement('iframe');
    frame.title = host.dataset.title;
    frame.src = 'https://www.youtube-nocookie.com/embed/' + host.dataset.kwVideo + '?autoplay=1&playsinline=1';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    host.classList.add('is-playing');
    host.replaceChildren(frame);
    frame.focus();
  });
})();
