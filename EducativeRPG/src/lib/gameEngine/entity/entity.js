export class entity {
    // root is a DOM object (canvas I mean)
    constructor (root, initPosX, initPosY) {
        this.root = root;
        
        this.initPosX = initPosX;
        this.initPosY = initPosY;
    }

    drawEntity (imgUrl, posX, posY) {
        const ctx = this.root.getContext('2d');
        const img = new Image();

        img.onload = () => {
            ctx.clearRect(this.initPosX, this.initPosY, 32, 32);

            ctx.imageSmoothingEnabled = false;
            ctx.drawImage(img, posX, posY, 32, 32);

            this.initPosX = posX;
            this.initPosY = posY;
        }

        img.src = imgUrl;
    }
}