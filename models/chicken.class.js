class Chicken extends MovableObject {
    x = 600;
    y = 360;
    height = 80;
    width = 70;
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

    constructor(startX = 600, spreading = 100) {
        super();
        this.loadImage(this.imagesWalking[0]);
        this.loadImages(this.imagesWalking);
        this.loadImages(this.imagesDead);

        this.x = startX + Math.random() * spreading;
        this.speedX = this.speedX + Math.random() * 0.25;
        this.animate();
    }

    animate() {
        this.moveLeft();
        setInterval(() => {
            let i = this.currentImage % this.imagesWalking.length;
            let path = this.imagesWalking[i];
            this.img = this.imageCache[path];
            this.currentImage++;
        }, 200);
    }
}
