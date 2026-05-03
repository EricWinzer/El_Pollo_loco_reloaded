class MovableObject extends DrawableObject {
    intervalTime = 1000 / 60; // 60 fps
    speedX = 0.15;
    speedY = 0;
    acceleration = 2.5;

    otherDirection = false;

    moveRight() {
        console.log('move right');
    }

    moveLeft(intervalTime = this.intervalTime) {
        setInterval(() => {
            this.x -= this.speedX;
        }, intervalTime);
    }

    jump() {
        console.log('jump');
    }
}
