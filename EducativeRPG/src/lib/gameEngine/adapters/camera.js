export class Camera {
    constructor (canvas, zoom) {
        this.canvas = canvas;
        this.entity = null;

        // x & y values in world coordinates
        this.x = 0;
        this.y = 0;

        this.width  = canvas.width;
        this.height = canvas.height;

        this.zoom = zoom;
    }

    // binds itself to an entity
    bindTo (entity) {
        this.entity = entity;
        this.update();
    }

    // updates coordinates
    update () {
        this.x = this.entity.x - this.width / (2 * this.zoom);
        this.y = this.entity.y - this.height / (2 * this.zoom);
    }

    worldToScreen (x, y) {
        return {
            x: (x - this.x) * this.zoom,
            y: (y - this.y) * this.zoom
        };
    }

    screenToWorld (x, y) {
        return {
            x: x / this.zoom + this.x,
            y: y / this.zoom + this.y
        }
    }
}