let canvas;
let keyboard = new Keyboard();
let world;

function init() {
    // clear any leftover interval IDs from previous runs
    if (sessionStorage.getItem('intervalIDs')) {
        sessionStorage.removeItem('intervalIDs');
    }
    canvas = document.getElementById('canvas');
    ctx = canvas.getContext('2d');

    world = new World(canvas, keyboard);

    console.log('My Character is ', world.character);
    console.log('My Enemies are ', world.level.enemies);

    /* 
    function fullscreen() {
        let fullscreen = document.getElementById('fullscreen');
        if (!document.fullscreenElement) {
            enterFullscreen(fullscreen);
        } else {
            exitFullscreen();
        }
    }

    function enterFullscreen(element) {
        if (element.requestFullscreen) {
            element.requestFullscreen();
        } else if (element.msRequestFullscreen) {
            // for IE11 (remove June 15, 2022)
            element.msRequestFullscreen();
        } else if (element.webkitRequestFullscreen) {
            // iOS Safari
            element.webkitRequestFullscreen();
        }
    }

    function exitFullscreen() {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        }
    } 
        */
}
