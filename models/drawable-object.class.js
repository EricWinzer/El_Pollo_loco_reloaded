class DrawableObject {
    img;
    currentImage = 0;
    imageCache = {};

    x = 0;
    y = 0;
    height;
    width;

    groundZero = 440; // y position on ground
    collected = false;

    loadImage(path) {
        this.img = new Image();
        this.img.src = path;
    }

    loadImages(arr) {
        arr.forEach((path) => {
            let img = new Image();
            img.src = path;
            this.imageCache[path] = img;
        });
    }

    playAnimation(images) {
        let i = this.currentImage % images.length;
        let path = images[i];
        this.img = this.imageCache[path];
        this.currentImage++;
    }
}
