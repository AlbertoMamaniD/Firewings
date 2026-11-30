export function initVideoGallery(): () => void {
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-video-card]'));
  if (cards.length === 0) {
    return () => {};
  }

  const videos = cards
    .map((card) => card.querySelector<HTMLVideoElement>('video'))
    .filter((video): video is HTMLVideoElement => video !== null);

  const cleanups: Array<() => void> = [];

  for (const card of cards) {
    const video = card.querySelector<HTMLVideoElement>('video');
    const playButton = card.querySelector<HTMLButtonElement>('[data-video-play]');
    if (!video || !playButton) continue;

    // Progressive enhancement: replace default native overlay with custom play trigger until playback begins
    video.controls = false;
    card.dataset.videoEnhanced = 'true';
    card.dataset.videoState = 'idle';

    const pauseOthers = (): void => {
      for (const other of videos) {
        if (other !== video && !other.paused) {
          other.pause();
        }
      }
    };

    const startPlayback = (): void => {
      pauseOthers();
      video.controls = true;
      card.dataset.videoState = 'playing';
      const playPromise = video.play();
      if (playPromise) {
        playPromise.catch(() => {
          card.dataset.videoState = 'idle';
        });
      }
    };

    const onPlayClick = (): void => {
      startPlayback();
    };

    const onPlay = (): void => {
      pauseOthers();
      video.controls = true;
      card.dataset.videoState = 'playing';
    };

    const onEnded = (): void => {
      video.controls = false;
      card.dataset.videoState = 'idle';
    };

    playButton.addEventListener('click', onPlayClick);
    video.addEventListener('play', onPlay);
    video.addEventListener('ended', onEnded);

    cleanups.push(() => {
      playButton.removeEventListener('click', onPlayClick);
      video.removeEventListener('play', onPlay);
      video.removeEventListener('ended', onEnded);
    });
  }

  return () => {
    for (const fn of cleanups) fn();
  };
}
