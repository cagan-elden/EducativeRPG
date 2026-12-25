export class Renderer {
	constructor(canvas) {
		this.canvas = canvas;

		this.ctx = canvas.getContext('2d');

		this.ctx.imageSmoothingEnabled = false;
		this.imgMap = new Map();
	}

	async loadImage(url) {
		if (this.imgMap.has(url)) return this.imgMap.get(url);

		const imgPromise = new Promise((resolve, reject) => {
			const img = new Image();

			img.onload = () => resolve(img);
			img.onerror = (err) => reject(err);

			img.src = url;
		});

		this.imgMap.set(url, imgPromise);
		return imgPromise;
	}

	drawImage(image, x, y, width = image.width, height = image.height, camera = null) {
		const screenPosition = camera ? camera.worldToScreen(x, y) : { x, y };
		this.ctx.drawImage(image, screenPosition.x, screenPosition.y, width, height);
	}

	clear() {
		this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
	}
}
