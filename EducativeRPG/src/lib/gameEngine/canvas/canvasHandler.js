export class canvasHandler {
    constructor (domObject) {
        this.domObject = domObject;
    }

    setBackground (groundmap, collisionmap, ratioX, ratioY, posX, posY) {
        this.domObject.style.backgroundImage    = `url(${groundmap}), url(${collisionmap})`;
        this.domObject.style.backgroundSize     = `${ratioX}%, ${ratioY}%`;
        this.domObject.style.backgroundPosition = `${posX}px ${posY}px`;
    }

    updateBackgroundPosition (posX, posY) {
        this.domObject.style.backgroundPosition = `${posX}px ${posY}px`;
    }
}