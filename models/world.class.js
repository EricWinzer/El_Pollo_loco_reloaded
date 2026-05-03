class World {
    ctx;
    keyboard;
    camera_x = 0;
    character;
    statusbarHealth;
    statusbarCoin;
    statusbarBottle;
    statusbarEndboss;
    flyingSalsaBottle = [];
    level;
    lastTime = 0;
    gameStarted = false;
    startImage = new Image();

    character = new Character();
    enemies = [new Chicken(), new Chicken(), new Chicken()];

    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext('2d');
        this.keyboard = keyboard;
    }
    draw() {
        this.ctx.drawImage(
            this.character.img,
            this.character.x,
            this.character.y,
            this.character.width,
            this.character.height,
        );
    }
}
