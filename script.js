(() => {
  const videos = [...document.querySelectorAll('.demo video')];
  document.querySelectorAll('.video-wrap').forEach(wrap => {
    const video = wrap.querySelector('video');
    const playButton = wrap.querySelector('.play-overlay');
    playButton.hidden = false;
    playButton.addEventListener('click', () => {
      video.play().catch(() => { playButton.hidden = true; video.focus(); });
    });
    video.addEventListener('play', () => {
      playButton.hidden = true;
      videos.forEach(other => { if (other !== video) other.pause(); });
    });
    video.addEventListener('pause', () => { playButton.hidden = false; });
    video.addEventListener('error', () => { playButton.hidden = true; });
  });

  const copyButton = document.querySelector('.copy-button');
  const citation = document.querySelector('#citation');
  const status = document.querySelector('.citation-status');
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(citation.textContent);
      status.textContent = 'Citation copied.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(citation);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Citation selected. Press Ctrl+C or ⌘C to copy.';
    }
  });
})();
