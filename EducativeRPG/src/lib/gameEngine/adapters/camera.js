export class camera {
    constructor (root) {
        this.root = root;

        this.width  = root.width;
        this.height = root.height;

        this.target = null;
    }

    // binds camera object to an entity
    bindTo (entity) {
        this.target = entity;
    }

    update() {
        this.x = this.target.initPosX - this.width / 2;
        this.y = this.target.initPosY - this.height / 2;
    }
}