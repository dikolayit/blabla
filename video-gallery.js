(() => {
  const dialog = document.querySelector('.video-dialog');

  if (!dialog || typeof dialog.showModal !== 'function') {
    return;
  }

  const player = dialog.querySelector('video');
  const title = dialog.querySelector('h2');
  const error = dialog.querySelector('.video-dialog-error');
  const backgroundVideo = document.querySelector('#hero video');
  let opener;
  let resumeBackground = false;

  for (const link of document.querySelectorAll('[data-video-title]')) {
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey) {
        return;
      }

      event.preventDefault();
      opener = link;
      title.textContent = link.dataset.videoTitle;
      error.hidden = true;
      player.poster = link.dataset.videoPoster;
      player.src = link.href;

      resumeBackground = backgroundVideo !== null && !backgroundVideo.paused;
      backgroundVideo?.pause();
      dialog.showModal();
      document.documentElement.classList.add('has-video-dialog');
      player.play().catch(() => {});
    });
  }

  player.addEventListener('error', () => {
    if (dialog.open) {
      error.hidden = false;
    }
  });

  dialog.querySelector('.video-dialog-close').addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      const bounds = dialog.getBoundingClientRect();

      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) {
        dialog.close();
      }
    }
  });

  dialog.addEventListener('close', () => {
    player.pause();
    player.removeAttribute('src');
    player.removeAttribute('poster');
    player.load();
    document.documentElement.classList.remove('has-video-dialog');

    if (resumeBackground) {
      backgroundVideo.play().catch(() => {});
    }

    opener?.focus({ preventScroll: true });
  });
})();
