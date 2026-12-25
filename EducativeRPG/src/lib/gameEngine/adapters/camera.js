export class camera {
	constructor(root) {
		this.root = root;

		this.width = root.width;
		this.height = root.height;

		this.target = null;
		this.x = 0;
		this.y = 0;
	}

	// binds camera object to an entity
	bindTo(entity) {
		this.target = entity;
	}

	update(worldWidth = Infinity, worldHeight = Infinity) {
		if (!this.target) return;

		this.width = this.root.width;
		this.height = this.root.height;

		const maxX = Math.max(0, worldWidth - this.width);
		const maxY = Math.max(0, worldHeight - this.height);

		this.x = Math.min(maxX, Math.max(0, this.target.initPosX + 16 - this.width / 2));
		this.y = Math.min(maxY, Math.max(0, this.target.initPosY + 16 - this.height / 2));
	}
}
