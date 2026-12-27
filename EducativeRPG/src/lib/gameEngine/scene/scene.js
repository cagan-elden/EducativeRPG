
export class Scene {
    constructor (renderer, groundmap, collisionmap, entityManager) {
        this.renderer = renderer;

        this.groundmap    = groundmap;
        this.collisionmap = collisionmap;

        this.tileSize = 32;

        this.sceneWidth  = 0;
        this.sceneHeight = 0;

        this.entityManager = entityManager;
    }

    // initializes a scene
    async init(width, height) {
        const groundImg    = await this.renderer.loadImage(this.groundmap);
        const collisionImg = await this.renderer.loadImage(this.collisionmap);

        // calculates the world coordinates
        this.worldCoordinates(groundImg);

        /*
            I plan on getting rid of this since gameLoop already does the job

            this.renderer.draw(this.groundmap, width, height);
            this.renderer.draw(this.collisionmap, width, height);
        */
    }

    draw(camera, x, y) {
        const screenPos = camera.worldToScreen(x, y);

        this.renderer.draw(this.groundmap, screenPos.x, screenPos.y, this.sceneWidth * camera.zoom, this.sceneHeight * camera.zoom);
        this.renderer.draw(this.collisionmap, screenPos.x, screenPos.y, this.sceneWidth * camera.zoom, this.sceneHeight * camera.zoom);
    }

    worldCoordinates(imgObj) {
        // since both collisionmap & groundmap have the same height & width I decided to do like this
        this.sceneWidth  = imgObj.width;
        this.sceneHeight = imgObj.height;
    }
}
