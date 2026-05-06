class MovableObject extends DrawableObject {
    intervalTime = 1000 / 60; // 60 fps
    speedX = 0.15;
    speedY = 0;
    acceleration = 2.5;
    gravity = true;
    gravityStarted = false;

    otherDirection = false;

    applyGravity(intervalTime = this.intervalTime) {
        if (!this.gravity) return;
        setInterval(() => {
            if (this.isAboveGround() || this.speedY > 0) {
                this.y -= this.speedY * intervalTime * 0.01;
                this.speedY -= this.acceleration * intervalTime * 0.01;
            }
        }, this.intervalTime);
    }

    isAboveGround() {
        return this.y < this.groundZero - this.height;
    }

    moveRight(individualSpeedX = this.speedX) {
        this.x += individualSpeedX;
    }

    moveLeft(individualSpeedX = this.speedX) {
        this.x -= individualSpeedX;
    }

    jump(distance = 30) {
        this.speedY = distance;
    }
}
