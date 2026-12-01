const levelPaden = {
    btn1: '/Levelbord/levels/level1.html',
    btn2: '/Levelbord/levels/level2.html',
    btn3: '/Levelbord/levels/level3.html',
    btn4: '/Levelbord/levels/level4.html',
    btn5: '/Levelbord/levels/level5.html'
};

Object.keys(levelPaden).forEach(function(id) {
    const knop = document.getElementById(id);
    knop.addEventListener('click', function() {
        window.location.href = levelPaden[id];
    });
});
