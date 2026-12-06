const scene = document.querySelector('[data-order-scene]');

if (scene && typeof Element.prototype.animate === 'function') {
  // Story cues use a fixed timeline; playback has more room to read each scene.
  const duration = 13000;
  const playbackDuration = 20000;
  const playbackScale = playbackDuration / duration;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(max-width: 480px)');
  const toggle = scene.querySelector('[data-journey-toggle]');
  const caption = scene.querySelector('[data-journey-caption]');
  const steps = [...scene.querySelectorAll('[data-journey-seek]')];
  const captions = [
    'Udostępniasz menu firmie.',
    'Pracownicy wybierają i zamawiają.',
    'Eatally porządkuje zamówienia.',
    'Ty zajmujesz się gotowaniem.',
  ];
  const ease = 'cubic-bezier(.22, 1, .36, 1)';
  let animations = [];
  let elapsed = reducedMotion.matches ? duration : 0;
  let visible = false;
  let userPaused = false;
  let frameId = null;

  // One shared native timeline keeps every transformation in sync, including
  // pause, tab visibility, manual seeking and responsive changes.
  function track(selector, frames) {
    scene.querySelectorAll(selector).forEach(element => {
      const animation = element.animate(frames.map(([time, styles]) => ({
        ...styles, offset: time / duration, easing: ease,
      })), { duration: playbackDuration, fill: 'both', easing: 'linear' });
      animation.pause();
      animation.currentTime = elapsed * playbackScale;
      animations.push(animation);
    });
  }

  function buildTimeline() {
    animations.forEach(animation => animation.cancel());
    animations = [];
    const mobile = compact.matches;
    const menuWidth = mobile ? '288px' : '320px';
    const menuHeight = mobile ? '398px' : '410px';
    const phoneWidth = mobile ? '236px' : '252px';
    const receiptWidth = mobile ? '282px' : '310px';
    const centered = 'translate(-50%, 0) rotate(0deg)';
    const phone = mobile ? 'translate(-66%, 0) rotate(-5deg)' : 'translate(-72%, 0) rotate(-5deg)';
    track('.journey-window', [
      [0, { opacity: 0, transform: 'translate(-50%, 16px) rotate(-3deg)', width: menuWidth, height: menuHeight, borderRadius: '16px', borderWidth: '1px', borderColor: '#cbc6b8', borderBottomColor: '#cbc6b8', backgroundColor: '#fffefa', padding: mobile ? '17px' : '20px' }],
      [600, { opacity: 1, transform: centered }],
      [2500, { width: menuWidth, height: menuHeight, borderRadius: '16px', borderWidth: '1px', borderColor: '#cbc6b8', borderBottomColor: '#cbc6b8', backgroundColor: '#fffefa', padding: mobile ? '17px' : '20px', transform: centered }],
      [3300, { width: phoneWidth, height: '398px', borderRadius: '29px', borderWidth: '5px', borderColor: '#34372e', borderBottomColor: '#34372e', backgroundColor: '#fffefa', padding: '22px 12px 12px', transform: 'translate(-50%, 0) rotate(0deg)' }],
      [4500, { transform: 'translate(-50%, 0) rotate(0deg)', opacity: 1 }],
      [5250, { transform: phone }],
      [7550, { transform: phone, opacity: 1, width: phoneWidth, height: '398px', borderRadius: '29px', borderWidth: '5px', borderColor: '#34372e', borderBottomColor: '#34372e', backgroundColor: '#fffefa', padding: '22px 12px 12px' }],
      [8300, { opacity: .15, transform: 'translate(-50%, 8px) rotate(0deg)' }],
      [9000, { opacity: 1, transform: 'translate(-50%, 0) rotate(-2deg)', width: receiptWidth, height: '398px', borderRadius: '3px', borderWidth: '1px', borderColor: 'transparent', borderBottomColor: 'transparent', backgroundColor: 'transparent', padding: '20px' }],
      [duration, { opacity: 1, transform: 'translate(-50%, 0) rotate(-2deg)', width: receiptWidth, height: '398px', borderRadius: '3px', borderWidth: '1px', borderColor: 'transparent', borderBottomColor: 'transparent', backgroundColor: 'transparent', padding: '20px' }],
    ]);
    track('.journey-window-top, .journey-menu-title', [
      [0, { opacity: 1 }], [4050, { opacity: 1 }], [4500, { opacity: 0 }], [duration, { opacity: 0 }],
    ]);
    track('.journey-dishes', [
      [0, { opacity: 1 }], [4050, { opacity: 1 }], [4400, { opacity: 0 }], [duration, { opacity: 0 }],
    ]);
    track('.journey-dish--teriyaki', [
      [0, { borderColor: '#eee9df', backgroundColor: '#ffffff' }],
      [3400, { borderColor: '#eee9df', backgroundColor: '#ffffff' }],
      [3850, { borderColor: '#a7bf78', backgroundColor: '#f4f8ed' }],
      [duration, { borderColor: '#a7bf78', backgroundColor: '#f4f8ed' }],
    ]);
    track('.journey-dish--schabowy, .journey-dish--wege', [
      [0, { opacity: 1, transform: 'translateY(0)' }], [3100, { opacity: 1, transform: 'translateY(0)' }],
      [3550, { opacity: 0, transform: 'translateY(10px)' }], [duration, { opacity: 0 }],
    ]);
    track('.journey-selection', [
      [0, { opacity: 0, transform: 'scale(.5)' }], [3550, { opacity: 0, transform: 'scale(.5)' }],
      [3850, { opacity: 1, transform: 'scale(1.15)' }], [4050, { opacity: 1, transform: 'scale(1)' }], [duration, { opacity: 1 }],
    ]);
    track('.journey-publish', [
      [0, { opacity: 1, transform: 'scale(1)', backgroundColor: '#f6c945', borderColor: '#d5ab36' }],
      [1000, { transform: 'scale(1)', backgroundColor: '#f6c945', borderColor: '#d5ab36' }],
      [1170, { transform: 'scale(.96)' }], [1400, { transform: 'scale(1)', backgroundColor: '#eaf1dd', borderColor: '#ceddb5' }],
      [2500, { opacity: 1 }], [2800, { opacity: 0 }], [duration, { opacity: 0 }],
    ]);
    track('.journey-publish-before', [[0, { opacity: 1 }], [1100, { opacity: 1 }], [1300, { opacity: 0 }], [duration, { opacity: 0 }]]);
    track('.journey-publish-after', [[0, { opacity: 0 }], [1200, { opacity: 0 }], [1500, { opacity: 1 }], [duration, { opacity: 1 }]]);
    track('.journey-phone-speaker', [[0, { opacity: 0 }], [2800, { opacity: 0 }], [3300, { opacity: 1 }], [7600, { opacity: 1 }], [8100, { opacity: 0 }], [duration, { opacity: 0 }]]);
    track('.journey-qr', [
      [0, { opacity: 0, transform: 'translate(15px, 16px) rotate(7deg) scale(.93)' }],
      [1450, { opacity: 0, transform: 'translate(15px, 16px) rotate(7deg) scale(.93)' }],
      [2050, { opacity: 1, transform: 'translate(0, 0) rotate(3deg) scale(1)' }],
      [2650, { opacity: 1, transform: 'translate(0, 0) rotate(3deg) scale(1)' }],
      [3150, { opacity: 0, transform: 'translate(-35px, -20px) rotate(0deg) scale(.85)' }], [duration, { opacity: 0 }],
    ]);
    track('.journey-checkout', [
      [0, { opacity: 0, transform: 'translateY(10px) scale(1)' }], [3250, { opacity: 0, transform: 'translateY(10px) scale(1)' }],
      [3650, { opacity: 1, transform: 'translateY(0) scale(1)' }], [3950, { opacity: 1, transform: 'translateY(0) scale(1)' }],
      [4110, { opacity: 1, transform: 'translateY(0) scale(.96)' }], [4450, { opacity: 0, transform: 'translateY(0) scale(1)' }], [duration, { opacity: 0 }],
    ]);
    track('.journey-paid', [
      [0, { opacity: 0, transform: 'translateY(8px) scale(.96)' }], [4200, { opacity: 0, transform: 'translateY(8px) scale(.96)' }],
      [4650, { opacity: 1, transform: 'translateY(0) scale(1)' }], [7550, { opacity: 1, transform: 'translateY(0) scale(1)' }],
      [8100, { opacity: 0, transform: 'translateY(-8px) scale(.96)' }], [duration, { opacity: 0 }],
    ]);
    ['ania', 'marek', 'kasia'].forEach((name, index) => {
      const element = scene.querySelector(`.journey-order--${name}`);
      // Measure untransformed positions so the same merge works on every screen.
      const stageWidth = scene.querySelector('.journey-stage').clientWidth;
      const targetX = stageWidth / 2 - element.offsetLeft - element.offsetWidth / 2;
      const targetY = (index === 1 ? 249 : 182) - element.offsetTop;
      const start = 4700 + index * 650;
      const merge = 8150 + (index === 1 ? 300 : index === 2 ? 110 : 0);
      const rotation = index === 0 ? '-3deg' : index === 1 ? '2deg' : '-1deg';
      track(`.journey-order--${name}`, [
        [0, { opacity: 0, transform: 'translate(28px, 16px) rotate(5deg) scale(.9)' }],
        [start, { opacity: 0, transform: 'translate(28px, 16px) rotate(5deg) scale(.9)' }],
        [start + 550, { opacity: 1, transform: `translate(0, 0) rotate(${rotation}) scale(1)` }],
        [merge, { opacity: 1, transform: `translate(0, 0) rotate(${rotation}) scale(1)` }],
        [merge + 650, { opacity: .85, transform: `translate(${targetX}px, ${targetY}px) rotate(-2deg) scale(.91)` }],
        [merge + 950, { opacity: 0, transform: `translate(${targetX}px, ${targetY}px) rotate(-2deg) scale(.82)` }],
        [duration, { opacity: 0 }],
      ]);
    });
    track('.journey-deadline', [
      [0, { opacity: 0, transform: 'translate(-12px, 8px) rotate(-4deg)' }], [6950, { opacity: 0, transform: 'translate(-12px, 8px) rotate(-4deg)' }],
      [7450, { opacity: 1, transform: 'translate(0, 0) rotate(-4deg)' }], [8200, { opacity: 1, transform: 'translate(0, 0) rotate(-4deg)' }],
      [8650, { opacity: 0, transform: 'translate(10px, 10px) rotate(0deg)' }], [duration, { opacity: 0 }],
    ]);
    track('.journey-receipt', [[0, { opacity: 0 }], [8300, { opacity: 0 }], [9000, { opacity: 1 }], [duration, { opacity: 1 }]]);
    track('.journey-receipt-tear', [[0, { opacity: 0 }], [8600, { opacity: 0 }], [9100, { opacity: 1 }], [duration, { opacity: 1 }]]);
    track('.journey-receipt-row--first', [[0, { opacity: 0, transform: 'translateY(-8px)' }], [8750, { opacity: 0, transform: 'translateY(-8px)' }], [9450, { opacity: 1, transform: 'translateY(0)' }], [duration, { opacity: 1 }]]);
    track('.journey-receipt-row--second', [[0, { opacity: 0, transform: 'translateY(-8px)' }], [9050, { opacity: 0, transform: 'translateY(-8px)' }], [9700, { opacity: 1, transform: 'translateY(0)' }], [duration, { opacity: 1 }]]);
    track('.journey-receipt-total, .journey-delivery', [[0, { opacity: 0, transform: 'translateY(8px)' }], [9550, { opacity: 0, transform: 'translateY(8px)' }], [10200, { opacity: 1, transform: 'translateY(0)' }], [duration, { opacity: 1 }]]);
    track('.journey-ready', [
      [0, { opacity: 0, transform: 'translate(12px, 10px) rotate(2deg) scale(.94)' }], [10100, { opacity: 0, transform: 'translate(12px, 10px) rotate(2deg) scale(.94)' }],
      [10700, { opacity: 1, transform: 'translate(0, 0) rotate(-3deg) scale(1)' }], [duration, { opacity: 1, transform: 'translate(0, 0) rotate(-3deg) scale(1)' }],
    ]);
    track('.journey-note', [[0, { opacity: 0, transform: 'translateY(7px) rotate(5deg)' }], [10600, { opacity: 0, transform: 'translateY(7px) rotate(5deg)' }], [11300, { opacity: 1, transform: 'translateY(0) rotate(5deg)' }], [duration, { opacity: 1 }]]);
    track('.journey-orbit', [[0, { opacity: .3 }], [1000, { opacity: 1 }], [7800, { opacity: 1 }], [10100, { opacity: .45 }], [duration, { opacity: .45 }]]);
    scene.classList.add('is-enhanced');
  }

  function renderControls() {
    const complete = elapsed >= duration;
    const phase = elapsed < 3000 ? 0 : elapsed < 7000 ? 1 : elapsed < 10200 ? 2 : 3;
    caption.textContent = captions[phase];
    const step = elapsed < 3000 ? 0 : elapsed < 8500 ? 1 : 2;
    const starts = [0, 3000, 8500];
    const ends = [3000, 8500, duration];
    scene.style.setProperty('--journey-progress', Math.min(1, (elapsed - starts[step]) / (ends[step] - starts[step])));
    steps.forEach((button, index) => {
      button.classList.toggle('is-active', index === step);
      button.classList.toggle('is-complete', index < step);
      button.setAttribute('aria-pressed', String(index === step));
    });
    const paused = userPaused || reducedMotion.matches;
    scene.dataset.playback = complete ? 'finished' : paused ? 'paused' : 'playing';
    toggle.setAttribute('aria-label', reducedMotion.matches
      ? complete ? 'Pokaż proces od początku' : 'Pokaż kolejny etap'
      : complete ? 'Odtwórz animację ponownie' : paused ? 'Wznów animację' : 'Zatrzymaj animację');
  }

  function tick() {
    frameId = null;
    elapsed = Math.min(duration, (animations[0].currentTime === null ? elapsed : Number(animations[0].currentTime) / playbackScale));
    renderControls();
    if (elapsed < duration && visible && !document.hidden && !userPaused && !reducedMotion.matches) {
      frameId = requestAnimationFrame(tick);
    }
  }

  function updatePlayback() {
    const running = visible && !document.hidden && !userPaused && !reducedMotion.matches && elapsed < duration;
    if (frameId !== null) cancelAnimationFrame(frameId);
    frameId = null;
    if (running) {
      const startTime = document.timeline.currentTime - elapsed * playbackScale;
      animations.forEach(animation => {
        animation.play();
        animation.startTime = startTime;
      });
      frameId = requestAnimationFrame(tick);
    } else {
      elapsed = Math.min(duration, (animations[0].currentTime === null ? elapsed : Number(animations[0].currentTime) / playbackScale));
      animations.forEach(animation => { animation.pause(); animation.currentTime = elapsed * playbackScale; });
    }
    renderControls();
  }

  function seek(time) {
    elapsed = time;
    animations.forEach(animation => { animation.pause(); animation.currentTime = elapsed * playbackScale; });
    updatePlayback();
  }

  toggle.addEventListener('click', () => {
    if (reducedMotion.matches) {
      // Offer a complete, motion-free walkthrough when the OS requests it.
      seek(elapsed >= duration ? 2200 : elapsed < 3000 ? 6500 : duration);
      return;
    }
    if (elapsed >= duration) { userPaused = false; seek(0); }
    else { userPaused = !userPaused; updatePlayback(); }
  });
  steps.forEach(button => button.addEventListener('click', () => {
    const target = Number(button.dataset.journeySeek);
    seek(reducedMotion.matches ? target === 0 ? 2200 : target === 4200 ? 6500 : duration : target);
  }));
  document.addEventListener('visibilitychange', updatePlayback);
  reducedMotion.addEventListener('change', () => {
    userPaused = false;
    seek(reducedMotion.matches ? duration : 0);
  });
  compact.addEventListener('change', () => {
    elapsed = Math.min(duration, (animations[0].currentTime === null ? elapsed : Number(animations[0].currentTime) / playbackScale));
    buildTimeline();
    updatePlayback();
  });
  // Recalculate merge coordinates if a resize changes the stage width.
  let stageWidth = scene.clientWidth;
  new ResizeObserver(() => {
    if (Math.abs(scene.clientWidth - stageWidth) < 1) return;
    stageWidth = scene.clientWidth;
    elapsed = Math.min(duration, (animations[0].currentTime === null ? elapsed : Number(animations[0].currentTime) / playbackScale));
    buildTimeline();
    updatePlayback();
  }).observe(scene);
  buildTimeline();
  renderControls();
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }, { threshold: .2 }).observe(scene);
}
