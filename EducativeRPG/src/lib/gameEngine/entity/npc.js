const PATH_CELL_SIZE = 16;
const PATH_SEARCH_RADIUS = 24;

export function findPath(scene, start, destination, maxSteps = PATH_SEARCH_RADIUS) {
	const toCell = ({ x, y }) => ({
		x: Math.round(x / PATH_CELL_SIZE),
		y: Math.round(y / PATH_CELL_SIZE)
	});
	const keyFor = ({ x, y }) => `${x},${y}`;
	const toWorld = ({ x, y }) => ({ x: x * PATH_CELL_SIZE, y: y * PATH_CELL_SIZE });
	const startCell = toCell(start);
	const destinationCell = toCell(destination);
	const isWalkable = (cell) => {
		const { x, y } = toWorld(cell);
		return (
			x >= 0 &&
			y >= 0 &&
			x + 32 <= scene.sceneWidth &&
			y + 32 <= scene.sceneHeight &&
			scene.isWalkable(x, y, { width: 32, height: 32 })
		);
	};

	const startCandidates = [startCell];
	for (let radius = 1; radius <= 2; radius += 1) {
		for (let x = -radius; x <= radius; x += 1) {
			for (let y = -radius; y <= radius; y += 1) {
				if (Math.abs(x) === radius || Math.abs(y) === radius) {
					startCandidates.push({ x: startCell.x + x, y: startCell.y + y });
				}
			}
		}
	}

	const origin = startCandidates.find(isWalkable);
	if (!origin || !isWalkable(destinationCell)) return [];

	const queue = [origin];
	const previous = new Map([[keyFor(origin), null]]);
	const directions = [
		{ x: 1, y: 0 },
		{ x: -1, y: 0 },
		{ x: 0, y: 1 },
		{ x: 0, y: -1 }
	];
	let destinationKey = keyFor(destinationCell);

	for (let cursor = 0; cursor < queue.length; cursor += 1) {
		const cell = queue[cursor];
		const cellKey = keyFor(cell);
		if (cellKey === destinationKey) break;

		for (const direction of directions) {
			const next = { x: cell.x + direction.x, y: cell.y + direction.y };
			const nextKey = keyFor(next);
			if (
				previous.has(nextKey) ||
				Math.abs(next.x - origin.x) + Math.abs(next.y - origin.y) > maxSteps ||
				!isWalkable(next)
			) {
				continue;
			}
			previous.set(nextKey, cellKey);
			queue.push(next);
		}
	}

	if (!previous.has(destinationKey)) return [];

	const path = [];
	while (destinationKey !== keyFor(origin)) {
		const [x, y] = destinationKey.split(',').map(Number);
		path.unshift(toWorld({ x, y }));
		destinationKey = previous.get(destinationKey);
	}
	return path;
}

export class Npc {
	constructor(name, imageUrl, x, y, { speed = 64, aggroRange = 320 } = {}) {
		this.name = name;
		this.imageUrl = imageUrl;
		this.x = x;
		this.y = y;
		this.width = 32;
		this.height = 32;
		this.speed = speed;
		this.aggroRange = aggroRange;
		this.image = null;
		this.path = [];
		this.repathTimer = 0;
	}

	async init(renderer) {
		this.image = await renderer.loadImage(this.imageUrl);
	}

	update(deltaTime, player, scene) {
		const distance = Math.hypot(
			player.x + player.width / 2 - (this.x + this.width / 2),
			player.y + player.height / 2 - (this.y + this.height / 2)
		);
		if (distance > this.aggroRange) {
			this.path = [];
			this.repathTimer = 0;
			return;
		}

		this.repathTimer -= deltaTime;
		if (this.repathTimer <= 0) {
			this.path = findPath(
				scene,
				this,
				player,
				Math.ceil((this.aggroRange * Math.SQRT2) / PATH_CELL_SIZE)
			);
			this.repathTimer = 0.4;
		}

		const waypoint = this.path[0];
		if (!waypoint) return;

		const differenceX = waypoint.x - this.x;
		const differenceY = waypoint.y - this.y;
		const distanceToWaypoint = Math.hypot(differenceX, differenceY);
		if (distanceToWaypoint < this.speed * deltaTime + 2) {
			this.x = waypoint.x;
			this.y = waypoint.y;
			this.path.shift();
			return;
		}

		const stepX = (differenceX / distanceToWaypoint) * this.speed * deltaTime;
		const stepY = (differenceY / distanceToWaypoint) * this.speed * deltaTime;
		if (scene.isWalkable(this.x + stepX, this.y, this)) this.x += stepX;
		if (scene.isWalkable(this.x, this.y + stepY, this)) this.y += stepY;
	}

	render(renderer, camera) {
		if (this.image) {
			renderer.drawImage(this.image, this.x, this.y, this.width, this.height, camera);
		}
	}
}
