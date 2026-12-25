export class Camera {
	constructor(canvas) {
		this.canvas = canvas;
		this.entity = null;

		this.x = 0;
		this.y = 0;

		this.width = canvas.width;
		this.height = canvas.height;
		this.worldWidth = canvas.width;
		this.worldHeight = canvas.height;
	}

	bindTo(entity) {
		this.entity = entity;
		this.update();
	}

	setWorldSize(width, height) {
		this.worldWidth = width;
		this.worldHeight = height;
		this.update();
	}

	update() {
		if (!this.entity) return;

		const centerX = this.entity.x + this.entity.width / 2;
		const centerY = this.entity.y + this.entity.height / 2;
		const maxX = Math.max(0, this.worldWidth - this.width);
		const maxY = Math.max(0, this.worldHeight - this.height);

		this.x =
			maxX === 0
				? (this.worldWidth - this.width) / 2
				: Math.min(maxX, Math.max(0, centerX - this.width / 2));
		this.y =
			maxY === 0
				? (this.worldHeight - this.height) / 2
				: Math.min(maxY, Math.max(0, centerY - this.height / 2));
	}

	worldToScreen(x, y) {
		return {
			x: x - this.x,
			y: y - this.y
		};
	}

	screenToWorld(x, y) {
		return {
			x: x + this.x,
			y: y + this.y
		};
	}
}
