export class scene {
	constructor(root, groundmap, collisionmap) {
		this.root = root;
		this.scale = 1.5;
		this.groundmap = new Image();
		this.collisionmap = new Image();
		this.groundmap.src = groundmap;
		this.collisionmap.src = collisionmap;
	}

	get width() {
		return this.groundmap.naturalWidth / this.scale;
	}

	get height() {
		return this.groundmap.naturalHeight / this.scale;
	}

	load() {
		const loadImage = (image) =>
			new Promise((resolve, reject) => {
				if (image.complete && image.naturalWidth > 0) {
					resolve();
					return;
				}
				if (image.complete) {
					reject(new Error(`Unable to load scene image: ${image.src}`));
					return;
				}

				image.onload = () => resolve();
				image.onerror = () => reject(new Error(`Unable to load scene image: ${image.src}`));
			});

		return Promise.all([loadImage(this.groundmap), loadImage(this.collisionmap)]);
	}

	draw(camera) {
		const ctx = this.root.getContext('2d');
		ctx.imageSmoothingEnabled = false;

		if (this.groundmap.complete && this.groundmap.naturalWidth > 0) {
			ctx.drawImage(this.groundmap, -camera.x, -camera.y, this.width, this.height);
		}

		if (this.collisionmap.complete && this.collisionmap.naturalWidth > 0) {
			ctx.drawImage(this.collisionmap, -camera.x, -camera.y, this.width, this.height);
		}
	}
}
