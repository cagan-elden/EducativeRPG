export class MovementController {
    constructor (entity, inputListener, speed=2) {
        this.input  = inputListener;
        this.entity = entity;

        this.speed = speed;
    }

    update () {
        let dx = 0;
        let dy = 0;

        if (this.input.isKeyDown('KeyW')) { dy += 2; }
        if (this.input.isKeyDown('KeyS')) { dy -= 2; }
        if (this.input.isKeyDown('KeyA')) { dx += 2; }
        if (this.input.isKeyDown('KeyD')) { dx -= 2; }

        this.entity.move(dx * this.speed, dy * this.speed);
    }
}