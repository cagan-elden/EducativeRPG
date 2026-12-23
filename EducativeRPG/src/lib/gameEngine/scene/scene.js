export class scene {
    constructor (canvasHandler, groundmap, collisionmap) {
        this.canvasHandler = canvasHandler;

        this.groundmap    = groundmap;
        this.collisionmap = collisionmap;
    }

    initScene () {
        this.canvasHandler.setBackground(this.groundmap, this.collisionmap);
    }
}