const levelPaths = {
    btn1: '/Edutastic/Levelbord/levels/ecosort/index.html',
    btn2: '/Edutastic/Levelbord/levels/waterspel/index.html',
    btn3: '/Edutastic/Levelbord/levels/level3.html',
    btn4: '/Edutastic/Levelbord/levels/groene_stad/index.html',
    btn5: '/Edutastic/Levelbord/levels/energy_maze/index.html'
};

// localStorage key per level; add the others when those games exist
const starKeys = {
    1: 'afval_sorteren_sterren'
    2: 'waterspel_sterren'
    4: 'groene_stad_sterren'
    5: 'energy_maze_sterren'
};

function getStars(levelNumber) {
    const key = starKeys[levelNumber];
    return key ? Number(localStorage.getItem(key) || 0) : 0;
}

function showStars(button, stars) {
    const label = document.createElement('div');
    label.className = 'stars';
    label.setAttribute('role', 'img');
    label.setAttribute('aria-label', stars + ' van 3 sterren');
    label.textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);

    // Place the stars in the same grid cell as the button
    const style = getComputedStyle(button);
    label.style.gridColumn = style.gridColumn;
    label.style.gridRow = style.gridRow;

    button.after(label);
}

Object.keys(levelPaths).forEach(function (id) {
    const levelNumber = parseInt(id.replace('btn', ''), 10);
    const button = document.getElementById(id);
    const isUnlocked = levelNumber === 1 || getStars(levelNumber - 1) >= 1;

    if (!isUnlocked) {
        button.classList.add('locked');
        button.setAttribute('aria-disabled', 'true');
        return;
    }

    const stars = getStars(levelNumber);
    if (stars > 0) {
        showStars(button, stars);
    }

    button.addEventListener('click', function () {
        window.location.href = levelPaths[id];
    });
});
