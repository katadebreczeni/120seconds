const introVideo = './Character_35-year-old_European_Kling_30__69375.mp4';
const choicePrompt = [
  'Reggel gyomorfájást érez, hányingere van.',
  'Nem életveszélyes, de zavaró, és bizonytalan a helyzet.',
];

const scenes = {
  intro: {
    title: 'Kezdő videó',
    description: 'A videó felett megjelenik egy layer három gombbal. Kattintásra betöltődik a következő jelenet.',
    videoSrc: introVideo,
    choices: [
      { label: 'Elmegyek egy magánorvoshoz, gyorsan megnézetem.', nextScene: 'choice-a' },
      { label: 'Nem érek rá, majd este meglátom, ha nem múlik, foglalkozom vele.', nextScene: 'choice-b' },
      { label: 'Felkeresem a háziorvost, majd jó lesz.', nextScene: 'choice-c' },
    ],
  },
  'choice-a': {
    title: 'Első folytatás',
    description: 'Ehhez a gombhoz add hozzá a public/videos/choice-a.mp4 fájlt.',
    videoSrc: './public/videos/choice-a.mp4',
    choices: [
      { label: 'Elmegyek egy magánorvoshoz, gyorsan megnézetem.', nextScene: 'intro' },
      { label: 'Nem érek rá, majd este meglátom, ha nem múlik, foglalkozom vele.', nextScene: 'choice-b' },
      { label: 'Felkeresem a háziorvost, majd jó lesz.', nextScene: 'choice-c' },
    ],
  },
  'choice-b': {
    title: 'Második folytatás',
    description: 'Ehhez a gombhoz add hozzá a public/videos/choice-b.mp4 fájlt.',
    videoSrc: './public/videos/choice-b.mp4',
    choices: [
      { label: 'Elmegyek egy magánorvoshoz, gyorsan megnézetem.', nextScene: 'intro' },
      { label: 'Nem érek rá, majd este meglátom, ha nem múlik, foglalkozom vele.', nextScene: 'choice-a' },
      { label: 'Felkeresem a háziorvost, majd jó lesz.', nextScene: 'choice-c' },
    ],
  },
  'choice-c': {
    title: 'Harmadik folytatás',
    description: 'Ehhez a gombhoz add hozzá a public/videos/choice-c.mp4 fájlt.',
    videoSrc: './public/videos/choice-c.mp4',
    choices: [
      { label: 'Elmegyek egy magánorvoshoz, gyorsan megnézetem.', nextScene: 'intro' },
      { label: 'Nem érek rá, majd este meglátom, ha nem múlik, foglalkozom vele.', nextScene: 'choice-a' },
      { label: 'Felkeresem a háziorvost, majd jó lesz.', nextScene: 'choice-b' },
    ],
  },
};

const app = document.querySelector('#app');

if (!app) {
  throw new Error('A gyökérelem nem található.');
}

app.innerHTML = `
  <main class="app-shell">
    <section class="hero">
      <div class="video-card">
        <div class="video-frame">
          <video class="video-player" controls autoplay playsinline preload="auto"></video>

          <div class="start-overlay">
            <button class="start-button" type="button">
              <span class="start-button__icon">▶</span>
              <span class="start-button__label">Indítás</span>
            </button>
          </div>

          <div class="video-overlay">
            <div class="overlay-panel overlay-panel--choices-only">
              <div class="choice-prompt">
                <p class="choice-prompt__line"></p>
                <p class="choice-prompt__line"></p>
              </div>
              <div class="choice-grid"></div>
            </div>
          </div>
        </div>

        <div class="status-bar">
          <div class="meta">
            <span class="meta__label">Most betöltve</span>
            <strong class="meta__file"></strong>
          </div>
          <button class="reset-button" type="button">Újraindítás</button>
        </div>

        <p class="error-box" hidden></p>
        <p class="placeholder">
          Ha a következő videók még hiányoznak, másold őket a public/videos mappába a README-ben szereplő nevekkel.
        </p>
      </div>
    </section>
  </main>
`;

const videoElement = app.querySelector('.video-player');
const videoFrame = app.querySelector('.video-frame');
const fileElement = app.querySelector('.meta__file');
const choiceGrid = app.querySelector('.choice-grid');
const choicePromptElement = app.querySelector('.choice-prompt');
const errorBox = app.querySelector('.error-box');
const resetButton = app.querySelector('.reset-button');
const startOverlay = app.querySelector('.start-overlay');
const startButton = app.querySelector('.start-button');

const INTRO_FADE_DELAY = 80;
const START_OVERLAY_FADE_DURATION = 350;

if (!videoElement || !videoFrame || !fileElement || !choiceGrid || !choicePromptElement || !errorBox || !resetButton || !startOverlay || !startButton) {
  throw new Error('A felület elemei nem érhetők el.');
}

let currentScene = 'intro';
let introFadeTimeout;
let hasStartedExperience = false;

const hideStartOverlay = () => {
  if (!startOverlay.isConnected) {
    return;
  }

  startOverlay.classList.add('start-overlay--hidden');
  videoFrame.classList.remove('video-frame--awaiting-start');

  window.setTimeout(() => {
    if (startOverlay.isConnected) {
      startOverlay.remove();
    }
  }, START_OVERLAY_FADE_DURATION);
};

const showIntroCover = () => {
  window.clearTimeout(introFadeTimeout);
  videoFrame.classList.add('video-frame--intro');
};

const startIntroFade = () => {
  window.clearTimeout(introFadeTimeout);
  introFadeTimeout = window.setTimeout(() => {
    videoFrame.classList.remove('video-frame--intro');
  }, INTRO_FADE_DELAY);
};

const playVideo = () => {
  videoElement.autoplay = true;
  videoElement.playsInline = true;

  const playPromise = videoElement.play();
  if (playPromise) {
    playPromise.catch(() => {
      // Ha az autoplay tiltott, a felhasználó a vezérlőkkel elindíthatja.
    });
  }
};

const renderScene = (sceneId) => {
  currentScene = sceneId;
  const scene = scenes[sceneId];

  videoFrame.classList.remove('video-frame--choices-visible');
  showIntroCover();
  fileElement.textContent = scene.videoSrc;
  choicePromptElement.innerHTML = choicePrompt
    .map((line) => `<p class="choice-prompt__line">${line}</p>`)
    .join('');

  choiceGrid.replaceChildren(
    ...scene.choices.map((choice) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'choice-button';
      button.textContent = choice.label;
      button.addEventListener('click', () => renderScene(choice.nextScene));
      return button;
    }),
  );

  errorBox.hidden = true;
  errorBox.textContent = '';
  videoElement.src = scene.videoSrc;
  videoElement.load();

  if (!hasStartedExperience) {
    startOverlay.hidden = false;
    videoFrame.classList.add('video-frame--awaiting-start');
  }
};

videoElement.addEventListener('play', () => {
  videoFrame.classList.remove('video-frame--choices-visible');
  videoFrame.classList.remove('video-frame--awaiting-start');
});

videoElement.addEventListener('loadeddata', () => {
  startIntroFade();

  if (hasStartedExperience) {
    playVideo();
  }
});

videoElement.addEventListener('ended', () => {
  videoFrame.classList.add('video-frame--choices-visible');
});

videoElement.addEventListener('error', () => {
  const scene = scenes[currentScene];
  errorBox.hidden = false;
  errorBox.textContent = `Nem sikerült betölteni a videót: ${scene.videoSrc}`;
});

resetButton.addEventListener('click', () => renderScene('intro'));

startButton.addEventListener('click', () => {
  hasStartedExperience = true;
  hideStartOverlay();
  playVideo();
});

renderScene('intro');