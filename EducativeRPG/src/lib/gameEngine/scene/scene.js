
export class Scene {
    constructor (renderer, groundmap, collisionmap) {
        this.renderer = renderer;

        this.groundmap    = groundmap;
        this.collisionmap = collisionmap;

        this.tileSize = 32;

        this.sceneWidth  = 0;
        this.sceneHeight = 0;
    }

    // initializes a scene
    async init(width, height) {
        const groundImg    = await this.renderer.loadImage(this.groundmap);
        const collisionImg = await this.renderer.loadImage(this.collisionmap);

        // calculates the world coordinates
        this.worldCoordinates(groundImg);

        this.renderer.draw(this.groundmap, 100, 25, width, height);
        this.renderer.draw(this.collisionmap, 100, 25, width, height);
    }

    draw(camera) {
        const screenPos = camera.worldToScreen(100, 25);

        this.renderer.draw(this.groundmap, screenPos.x, screenPos.y, this.sceneWidth, this.sceneHeight);
        this.renderer.draw(this.collisionmap, screenPos.x, screenPos.y, this.sceneWidth, this.sceneHeight);
    }

    worldCoordinates(imgObj) {
        // since both collisionmap & groundmap have the same height & width I decided to do like this
        this.sceneWidth  = imgObj.width / 2;
        this.sceneHeight = imgObj.height / 2;
    }
}
