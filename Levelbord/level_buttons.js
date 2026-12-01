const levelPaths = {
    btn1: '/Levelbord/levels/level1.html',
    btn2: '/Levelbord/levels/level2.html',
    btn3: '/Levelbord/levels/level3.html',
    btn4: '/Levelbord/levels/level4.html',
    btn5: '/Levelbord/levels/level5.html'
};

async function setupLevelButtons() {
    const highestCompleted = await getHighestCompletedLevel();

    Object.keys(levelPaths).forEach(function (id) {
        const levelNumber = parseInt(id.replace('btn', ''), 10);
        const button = document.getElementById(id);
        const isUnlocked = levelNumber <= highestCompleted + 1;

        if (!isUnlocked) {
            button.classList.add('locked');
            button.setAttribute('aria-disabled', 'true');
            return;
        }

        button.addEventListener('click', function () {
            window.location.href = levelPaths[id];
        });
    });
}

setupLevelButtons();
