export class canvasHandler {
    constructor (domObject) {
        this.domObject = domObject;
    }

    setBackground (groundmap, collisionmap) {
        this.domObject.style.backgroundImage = `url(${groundmap}), url(${collisionmap})`;
    }
}