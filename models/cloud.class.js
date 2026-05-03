class Cloud extends MovableObject {
    y = 20;
    height = 250;
    width = 360;

    /*     speedX = -0.15; // negativ = nach links
     */
    constructor(imagePath, x = 0) {
        super();
        this.x = x;
        this.loadImage(imagePath);
        this.animate();
    }

    animate() {
        this.moveLeft();
    }

    update(intervalTime) {
        // Bewegung passiert über MovableObject.update()
        super.update(intervalTime);

        // Reset wenn links raus
        if (this.x + this.width < 0 && this.world) {
            this.x = this.world.level.level_end_x + Math.random() * 500;
        }
    }
}
