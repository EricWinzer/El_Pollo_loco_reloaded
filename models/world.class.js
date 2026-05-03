class World {
    canvas;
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

    character;
    enemies = [new Chicken(), new Chicken(), new Chicken()];
    clouds = [
        new Cloud('../assets/img/5_background/layers/4_clouds/1.png'),
        new Cloud('../assets/img/5_background/layers/4_clouds/2.png', 350),
    ];
    backgroundObjects = [
        new BackgroundObject('../assets/img/5_background/layers/air.png'),
        new BackgroundObject(
            '../assets/img/5_background/layers/3_third_layer/1.png',
        ),
        new BackgroundObject(
            '../assets/img/5_background/layers/2_second_layer/1.png',
        ),
        new BackgroundObject(
            '../assets/img/5_background/layers/1_first_layer/1.png',
        ),
        new BackgroundObject('../assets/img/5_background/layers/air.png', 719),
        new BackgroundObject(
            '../assets/img/5_background/layers/3_third_layer/2.png',
            719,
        ),
        new BackgroundObject(
            '../assets/img/5_background/layers/2_second_layer/2.png',
            719,
        ),
        new BackgroundObject(
            '../assets/img/5_background/layers/1_first_layer/2.png',
            719,
        ),
        new BackgroundObject(
            '../assets/img/5_background/layers/air.png',
            2 * 719,
        ),
        new BackgroundObject(
            '../assets/img/5_background/layers/3_third_layer/1.png',
            2 * 719,
        ),
        new BackgroundObject(
            '../assets/img/5_background/layers/2_second_layer/1.png',
            2 * 719,
        ),
        new BackgroundObject(
            '../assets/img/5_background/layers/1_first_layer/1.png',
            2 * 719,
        ),
        new BackgroundObject(
            '../assets/img/5_background/layers/air.png',
            3 * 719,
        ),
        new BackgroundObject(
            '../assets/img/5_background/layers/3_third_layer/2.png',
            3 * 719,
        ),
        new BackgroundObject(
            '../assets/img/5_background/layers/2_second_layer/2.png',
            3 * 719,
        ),
        new BackgroundObject(
            '../assets/img/5_background/layers/1_first_layer/2.png',
            3 * 719,
        ),
        new BackgroundObject(
            '../assets/img/5_background/layers/air.png',
            4 * 719,
        ),
        new BackgroundObject(
            '../assets/img/5_background/layers/3_third_layer/1.png',
            4 * 719,
        ),
        new BackgroundObject(
            '../assets/img/5_background/layers/2_second_layer/1.png',
            4 * 719,
        ),
        new BackgroundObject(
            '../assets/img/5_background/layers/1_first_layer/1.png',
            4 * 719,
        ),
    ];

    constructor(canvas, keyboard, level = level1) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.keyboard = keyboard;
        this.level = level;

        // Character
        this.character = new Character();
        this.character.world = this; // sehr wichtig

        this.draw();
    }
    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.addObjectsToMap(this.backgroundObjects);
        this.addObjectsToMap(this.clouds);
        this.addToMap(this.character);
        this.addObjectsToMap(this.enemies);
        // Draw() ruft sich immer wieder selbst auf
        let self = this;
        requestAnimationFrame(function () {
            self.draw();
        });
    }

    addObjectsToMap(objects) {
        objects.forEach((obj) => {
            this.addToMap(obj);
        });
    }

    addToMap(mo) {
        if (mo.otherDirection) {
            this.ctx.save();
            this.ctx.translate(mo.width, 0);
            this.ctx.scale(-1, 1);
            mo.x = mo.x * -1;
        }
        this.ctx.drawImage(mo.img, mo.x, mo.y, mo.width, mo.height);
        if (mo.otherDirection) {
            mo.x = mo.x * -1;
            this.ctx.restore();
        }
    }
}
