export class Scene {
    constructor (renderer, groundmap, collisionmap) {
        this.renderer = renderer;

        this.groundmap    = groundmap;
        this.collisionmap = collisionmap;

        this.sceneWidth  = 0;
        this.sceneHeight = 0;
    }

    // initializes a scene
    async init() {
        await this.renderer.loadImage(this.groundmap);
        await this.renderer.loadImage(this.collisionmap);

        this.renderer.draw(this.groundmap, 0, 0, 100, 100);
        this.renderer.draw(this.collisionmap, 0, 0, 100, 100)
    }
}