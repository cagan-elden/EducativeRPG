const playerFrames = {
	up: [
		'/gameAssets/entity/player/walkYpos/frame0.png',
		'/gameAssets/entity/player/walkYpos/frame1.png'
	],
	down: [
		'/gameAssets/entity/player/walkYneg/frame0.png',
		'/gameAssets/entity/player/walkYneg/frame1.png'
	],
	left: Array.from(
		{ length: 6 },
		(_, index) => `/gameAssets/entity/player/walkXneg/frame${index}.png`
	),
	right: Array.from(
		{ length: 6 },
		(_, index) => `/gameAssets/entity/player/walkXpos/frame${index}.png`
	)
};

const idleFrames = {
	up: '/gameAssets/entity/player/playerYNegIdle.gif',
	down: '/gameAssets/entity/player/playerYPosIdle.gif',
	left: playerFrames.left[0],
	right: playerFrames.right[0]
};

export class Entity {
	constructor(x, y, { width = 32, height = 32, speed = 140 } = {}) {
		this.x = x;
		this.y = y;
		this.width = width;
		this.height = height;
		this.speed = speed;
		this.direction = 'down';
		this.frameIndex = 0;
		this.animationTime = 0;
		this.sprites = new Map();
	}

	async init(renderer) {
		const urls = new Set([...Object.values(playerFrames).flat(), ...Object.values(idleFrames)]);
		const images = await Promise.all([...urls].map((url) => renderer.loadImage(url)));
		this.sprites = new Map([...urls].map((url, index) => [url, images[index]]));
	}

	update(deltaTime, directionX, directionY, canOccupy) {
		const magnitude = Math.hypot(directionX, directionY);
		const moving = magnitude > 0;

		if (moving) {
			directionX /= magnitude;
			directionY /= magnitude;
			this.direction =
				Math.abs(directionX) > Math.abs(directionY)
					? directionX < 0
						? 'left'
						: 'right'
					: directionY < 0
						? 'up'
						: 'down';

			const moveX = directionX * this.speed * deltaTime;
			const moveY = directionY * this.speed * deltaTime;

			if (canOccupy(this.x + moveX, this.y)) this.x += moveX;
			if (canOccupy(this.x, this.y + moveY)) this.y += moveY;

			this.animationTime += deltaTime;
			if (this.animationTime >= 0.12) {
				this.frameIndex = (this.frameIndex + 1) % playerFrames[this.direction].length;
				this.animationTime %= 0.12;
			}
		} else {
			this.frameIndex = 0;
			this.animationTime = 0;
		}
	}

	render(renderer, camera) {
		const frameUrl = playerFrames[this.direction][this.frameIndex];
		const image = this.sprites.get(frameUrl) ?? this.sprites.get(idleFrames[this.direction]);

		if (image) {
			renderer.drawImage(image, this.x, this.y, this.width, this.height, camera);
		}
	}
}
