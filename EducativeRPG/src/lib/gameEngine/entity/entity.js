export class entity {
	// root is a DOM object (canvas I mean)
	constructor(root, initPosX, initPosY) {
		this.root = root;

		this.initPosX = initPosX;
		this.initPosY = initPosY;
		this.images = new Map();
	}

	drawEntity(animationUrl, frameNum, posX, posY, camera = { x: 0, y: 0 }) {
		this.initPosX = posX;
		this.initPosY = posY;

		const frame = Math.floor(performance.now() / 120) % frameNum;
		const imageUrl = animationUrl + `frame${frame}.png`;
		let image = this.images.get(imageUrl);

		if (!image) {
			image = new Image();
			image.src = imageUrl;
			this.images.set(imageUrl, image);
		}

		if (image.complete && image.naturalWidth > 0) {
			const ctx = this.root.getContext('2d');
			ctx.imageSmoothingEnabled = false;
			ctx.drawImage(image, posX - camera.x, posY - camera.y, 32, 32);
		}
	}
}
