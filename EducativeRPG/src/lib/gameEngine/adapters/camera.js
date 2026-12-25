export class Camera {
    constructor (canvas) {
        this.canvas = canvas;
        this.entity = null;

        // x & y values in world coordinates
        this.x = 0;
        this.y = 0;

        this.width  = canvas.width;
        this.height = canvas.height;
    }

    // binds itself to an entity
    bindTo (entity) {
        this.entity = entity;
        this.update();
    }

    // updates coordinates
    update () {
        this.x = this.entity.x - this.width / 2;
        this.y = this.entity.y - this.height / 2;
    }

    worldToScreen (x, y) {
        return {
            x: x - this.x,
            y: y - this.y
        };
    }

    screenToWorld (x, y) {
        return {
            x: x + this.x,
            y: y + this.y
        }
    }
}