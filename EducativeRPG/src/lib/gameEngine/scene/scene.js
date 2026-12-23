export class scene {
    constructor (canvasHandler, groundmap, collisionmap, ratioX, ratioY) {
        this.canvasHandler = canvasHandler;

        this.groundmap    = groundmap;
        this.collisionmap = collisionmap;

        this.ratioX = ratioX;
        this.ratioY = ratioY;
    }

    // posX & posY takes pixel values
    initScene (posX, posY) {
        this.canvasHandler.setBackground(this.groundmap, this.collisionmap, this.ratioX, this.ratioY, posX, posY);
    }

    updateScene (posX, posY) {
        this.canvasHandler.updateBackgroundPosition(posX, posY);
    }
}