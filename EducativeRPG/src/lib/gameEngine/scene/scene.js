export class Scene {
	constructor(renderer, groundmap, collisionmap) {
		this.renderer = renderer;

		this.groundmap = groundmap;
		this.collisionmap = collisionmap;

		this.sceneWidth = 0;
		this.sceneHeight = 0;
		this.groundImage = null;
		this.collisionImage = null;
		this.collisionContext = null;
	}

	async init() {
		[this.groundImage, this.collisionImage] = await Promise.all([
			this.renderer.loadImage(this.groundmap),
			this.renderer.loadImage(this.collisionmap)
		]);

		this.sceneWidth = this.groundImage.width;
		this.sceneHeight = this.groundImage.height;

		const collisionCanvas = document.createElement('canvas');
		collisionCanvas.width = this.sceneWidth;
		collisionCanvas.height = this.sceneHeight;
		this.collisionContext = collisionCanvas.getContext('2d', { willReadFrequently: true });
		this.collisionContext.drawImage(this.collisionImage, 0, 0);
	}

	isWalkable(x, y, entity) {
		const feetY = Math.floor(y + entity.height - 2);
		const footOffsets = [4, entity.width / 2, entity.width - 4];

		return footOffsets.every((offset) => {
			const feetX = Math.floor(x + offset);
			if (feetX < 0 || feetY < 0 || feetX >= this.sceneWidth || feetY >= this.sceneHeight) {
				return false;
			}

			return this.collisionContext.getImageData(feetX, feetY, 1, 1).data[3] === 0;
		});
	}

	render(camera) {
		this.renderer.drawImage(this.groundImage, 0, 0, this.sceneWidth, this.sceneHeight, camera);
		this.renderer.drawImage(this.collisionImage, 0, 0, this.sceneWidth, this.sceneHeight, camera);
	}
}
