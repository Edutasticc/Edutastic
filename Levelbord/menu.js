
function toggleMenu() {
  const menu = document.getElementById("gameMenu");
  const arrow = document.getElementById("arrow");

  menu.classList.toggle("open");

  arrow.textContent =
    menu.classList.contains("open") ? "❯" : "❮";
}
const settingsOverlay = document.getElementById("settingsOverlay");
const openSettings = document.getElementById("openSettings");
const closeSettingsButton = document.getElementById("closeSettings");

openSettings.addEventListener("click", (event) => {
  event.preventDefault();
  settingsOverlay.classList.add("active");
  settingsOverlay.setAttribute("aria-hidden", "false");
});

function closeSettings() {
  settingsOverlay.classList.remove("active");
  settingsOverlay.setAttribute("aria-hidden", "true");
}

closeSettingsButton.addEventListener("click", closeSettings);

settingsOverlay.addEventListener("click", (event) => {
  if (event.target === settingsOverlay) {
    closeSettings();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSettings();
  }
});

const musicSlider = document.getElementById("musicVolume");
const musicVolumeValue = document.getElementById("musicVolumeValue");
const music = document.getElementById("gameMusic");

let musicStarted = false;

async function startMusic() {
  if (!music || musicStarted || music.volume === 0) {
    return;
  }

  try {
    await music.play();
    musicStarted = true;
  } catch (error) {
    console.warn("Muziek kon niet automatisch worden gestart:", error);
  }
}

musicSlider.addEventListener("input", () => {
  const volume = musicSlider.value;
    musicVolumeValue.textContent = volume + "%";
  
    if (music) {
    music.volume = volume / 100;
  }

    startMusic();
 
  localStorage.setItem("musicVolume", volume);
});

const savedVolume = localStorage.getItem("musicVolume");

if (savedVolume !== null) {
  musicSlider.value = savedVolume;
}

musicSlider.dispatchEvent(new Event("input"));

startMusic();
document.addEventListener("pointerdown", startMusic);
document.addEventListener("keydown", startMusic);

const profileOverlay = document.getElementById("profileOverlay");
const openProfile = document.getElementById("openProfile");
const closeProfileButton = document.getElementById("closeProfile");

openProfile.addEventListener("click", (event) => {
  event.preventDefault();
  profileOverlay.classList.add("active");
  profileOverlay.setAttribute("aria-hidden", "false");
});

function closeProfile() {
  profileOverlay.classList.remove("active");
  profileOverlay.setAttribute("aria-hidden", "true");
}

closeProfileButton.addEventListener("click", closeProfile);

profileOverlay.addEventListener("click", (event) => {
  if (event.target === profileOverlay) {
    closeProfile();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeProfile();
  }
});

const leaderboardOverlay = document.getElementById("leaderboardOverlay");
const openLeaderboard = document.getElementById("openLeaderboard");
const closeLeaderboardButton = document.getElementById("closeLeaderboard");

openLeaderboard.addEventListener("click", (event) => {
  event.preventDefault();
  leaderboardOverlay.classList.add("active");
  leaderboardOverlay.setAttribute("aria-hidden", "false");
});

function closeLeaderboard() {
  leaderboardOverlay.classList.remove("active");
  leaderboardOverlay.setAttribute("aria-hidden", "true");
}

closeLeaderboardButton.addEventListener("click", closeLeaderboard);

leaderboardOverlay.addEventListener("click", (event) => {
  if (event.target === leaderboardOverlay) {
    closeLeaderboard();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLeaderboard();
  }
});


async function logout(event) {
  event.preventDefault();

  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error("Logout failed:", error.message);
    alert("Uitloggen mislukt.");
    return;
  }

  window.location.href = "login.html";
}

const logoutButton = document.getElementById("logoutButton");
if (logoutButton) {
  logoutButton.addEventListener("click", logout);
}
