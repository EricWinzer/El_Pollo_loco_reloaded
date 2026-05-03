class Chicken extends MovableObject {
    x = 680;
    y = 370;
    height = 60;
    width = 80;
    standardSpeedX = 1;
    energy = 5;
    state = 'alive';
    animationTimer = 0;
    tickerTimer = 200;

    imagesWalking = [
        '../assets/img/3_enemies_chicken/chicken_normal/1_walk/1_w.png',
        '../assets/img/3_enemies_chicken/chicken_normal/1_walk/2_w.png',
        '../assets/img/3_enemies_chicken/chicken_normal/1_walk/3_w.png',
    ];

    imagesDead = [
        '../assets/img/3_enemies_chicken/chicken_normal/2_dead/dead.png',
    ];

    constructor() {
        super();
        this.loadImage(this.imagesWalking[0]);
    }
}
