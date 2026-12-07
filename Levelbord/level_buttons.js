const levelPaths = {
    btn1: '/Levelbord/levels/play.html?level=1',
    btn2: '/Levelbord/levels/play.html?level=2',
    btn3: '/Levelbord/levels/play.html?level=3',
    btn4: '/Levelbord/levels/play.html?level=4',
    btn5: '/Levelbord/levels/play.html?level=5'
};

// base key per level; must match the starsKey values in play.html
const starKeys = {
    1: 'afval_sorteren_sterren',
    2: 'waterspel_sterren',
    3: 'red_de_oceaan_sterren',
    4: 'groene_stad_sterren',
    5: 'energy_maze_sterren'
};

function currentUser() {
    return localStorage.getItem('edutastic_user') || 'gast';
}

function getStars(levelNumber) {
    const base = starKeys[levelNumber];
    if (!base) return 0;
    return Number(localStorage.getItem(base + ':' + currentUser()) || 0);
}

function showStars(button, stars) {
    const label = document.createElement('div');
    label.className = 'stars ' + button.id;
    label.setAttribute('role', 'img');
    label.setAttribute('aria-label', stars + ' van 3 sterren');
    label.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    button.after(label);
}

// Draws the locked/unlocked state and the stars; safe to call repeatedly
function render() {
    document.querySelectorAll('.stars').forEach(function (el) { el.remove(); });

    Object.keys(levelPaths).forEach(function (id) {
        const levelNumber = parseInt(id.replace('btn', ''), 10);
        const button = document.getElementById(id);
        const isUnlocked = levelNumber === 1 || getStars(levelNumber - 1) >= 1;

        button.classList.toggle('locked', !isUnlocked);
        if (!isUnlocked) {
            button.setAttribute('aria-disabled', 'true');
            return;
        }
        button.removeAttribute('aria-disabled');

        const stars = getStars(levelNumber);
        if (stars > 0) {
            showStars(button, stars);
        }
    });
}

// Click handlers are added once and check the lock at click time
Object.keys(levelPaths).forEach(function (id) {
    document.getElementById(id).addEventListener('click', function () {
        if (this.classList.contains('locked')) return;
        window.location.href = levelPaths[id];
    });
});

render();

// Redraw when the page comes back from the back/forward cache or a hidden tab
window.addEventListener('pageshow', function (event) {
    if (event.persisted) render();
});
document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible') render();
});