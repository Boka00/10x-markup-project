const audio = document.getElementById("audio");

const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");

const volume = document.getElementById("volume");
const muteBtn = document.getElementById("muteBtn");

const titleEl = document.getElementById("title");
const artistEl = document.getElementById("artist");

// PLAYLIST
const tracks = [
  {
    title: "Get Lucky (feat. Pharrell)",
    artist: "Daft Punk",
    src: "./assets/audio/Daft Punk ft.  Pharrell Williams - Get Lucky.mp3"
  },
  {
    title: "Track 2",
    artist: "Artist 2",
    src: "audio2.mp3"
  }
];

let currentTrack = 0;
let isPlaying = false;

// LOAD TRACK
function loadTrack(index) {
  const track = tracks[index];
  audio.src = track.src;
  titleEl.textContent = track.title;
  artistEl.textContent = track.artist;
}

loadTrack(currentTrack);

// PLAY / PAUSE
function togglePlay() {
  if (isPlaying) {
    audio.pause();
    playBtn.innerHTML = '<img src="./assets/BigLogos/Name=Play, Filled=No.png" alt="alt">';
  } else {
    audio.play();
    playBtn.innerHTML = '<img src="./assets/BigLogos/Name=Pause, Filled=No.png" alt="alt">';
  }
  isPlaying = !isPlaying;
}

playBtn.addEventListener("click", togglePlay);

// NEXT / PREV
nextBtn.addEventListener("click", () => {
  currentTrack = (currentTrack + 1) % tracks.length;
  loadTrack(currentTrack);
  audio.play();
  playBtn.textContent = "⏸";
  isPlaying = true;
});

prevBtn.addEventListener("click", () => {
  currentTrack = (currentTrack - 1 + tracks.length) % tracks.length;
  loadTrack(currentTrack);
  audio.play();
  playBtn.textContent = "⏸";
  isPlaying = true;
});

// PROGRESS UPDATE
audio.addEventListener("timeupdate", () => {
  const { currentTime, duration } = audio;
  progress.value = (currentTime / duration) * 100 || 0;

  currentTimeEl.textContent = formatTime(currentTime);
  durationEl.textContent = formatTime(duration);
});

// SEEK
progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

// VOLUME
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

// MUTE
muteBtn.addEventListener("click", () => {
  audio.muted = !audio.muted;
  muteBtn.textContent = audio.muted ? "🔇" : "🔊";
});

// AUTO NEXT
audio.addEventListener("ended", () => {
  nextBtn.click();
});

// TIME FORMAT
function formatTime(time) {
  if (isNaN(time)) return "0:00";
  const min = Math.floor(time / 60);
  const sec = Math.floor(time % 60).toString().padStart(2, "0");
  return `${min}:${sec}`;
}

// 🎹 BONUS: KEYBOARD SHORTCUTS
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    togglePlay();
  }
  if (e.code === "ArrowRight") audio.currentTime += 5;
  if (e.code === "ArrowLeft") audio.currentTime -= 5;
});