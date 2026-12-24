export class scene {
    constructor (root, groundmap, collisionmap) {
        this.root = root;

        this.groundmap    = groundmap;
        this.collisionmap = collisionmap;
    }

    // posX & posY takes pixel values
    initScene (posX, posY) {
        const ctx = this.root.getContext('2d');

        const groundMap    = new Image();
        const collisionMap = new Image();

        groundMap.onload = () => {
            ctx.imageSmoothingEnabled = false;

            ctx.drawImage(groundMap, posX, posY, groundMap.width / 1.5, groundMap.height / 1.5);

            this.initPosX = posX;
            this.initPosY = posY;
        }

        collisionMap.onload = () => {
            ctx.imageSmoothingEnabled = false;

            ctx.drawImage(collisionMap, posX, posY, collisionMap.width / 1.5, collisionMap.height / 1.5);

            this.initPosX = posX;
            this.initPosY = posY;
        }

        groundMap.src = this.groundmap;
        collisionMap.src = this.collisionmap;
    }
}