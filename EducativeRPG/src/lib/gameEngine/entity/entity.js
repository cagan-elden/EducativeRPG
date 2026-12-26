export class Entity {
    constructor (renderer, x, y, width=32, height=32) {
        this.renderer = renderer;

        this.sprite = null;

        // world coordinates
        this.x = x;
        this.y = y;

        this.width  = width;
        this.height = height;
    }

    async init (camera, url, x, y) {
        this.setSprite(url);
        this.setPosition(x, y);

        this.draw(camera);
    }

    async draw (camera) {
        // to draw in screen coordinates
        const screenPos = camera.worldToScreen(this.x, this.y);

        await this.renderer.loadImage(this.sprite);

        this.renderer.draw(
            this.sprite,
            screenPos.x,
            screenPos.y,
            this.width,
            this.height
        );
    }

    setPosition (x, y) {
        this.x = x;
        this.y = y;
    }

    setSprite (url) {
        this.sprite = url;
    }

    move (dx, dy) {
        this.x += dx;
        this.y += dy;

        console.log(this.x, this.y);
    }
}