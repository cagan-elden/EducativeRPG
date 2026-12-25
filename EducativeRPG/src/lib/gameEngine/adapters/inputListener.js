export class inputListener {
	constructor(target = document) {
		this.target = target;
		this.activeKeys = new Set();
		this.movementKeys = new Set([
			'ArrowUp',
			'ArrowDown',
			'ArrowLeft',
			'ArrowRight',
			'KeyW',
			'KeyA',
			'KeyS',
			'KeyD'
		]);

		this.keyDownHandler = (event) => {
			if (this.movementKeys.has(event.code)) event.preventDefault();
			this.activeKeys.add(event.code);
		};
		this.keyUpHandler = (event) => {
			this.activeKeys.delete(event.code);
		};
		this.blurHandler = () => this.activeKeys.clear();

		this.target.addEventListener('keydown', this.keyDownHandler);
		this.target.addEventListener('keyup', this.keyUpHandler);
		this.target.defaultView?.addEventListener('blur', this.blurHandler);
	}

	isKeyDown(key) {
		return this.activeKeys.has(key);
	}

	destroy() {
		this.target.removeEventListener('keydown', this.keyDownHandler);
		this.target.removeEventListener('keyup', this.keyUpHandler);
		this.target.defaultView?.removeEventListener('blur', this.blurHandler);
		this.activeKeys.clear();
	}
}
