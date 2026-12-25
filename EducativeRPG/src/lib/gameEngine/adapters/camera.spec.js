import { describe, expect, it } from 'vitest';
import { Camera } from './camera.js';

describe('Camera tracking', () => {
	it('keeps the bound entity centered while clamping to world edges', () => {
		const camera = new Camera({ width: 320, height: 240 });
		const player = { x: 500, y: 400, width: 32, height: 32 };

		camera.setWorldSize(1000, 800);
		camera.bindTo(player);

		expect(camera.x).toBe(356);
		expect(camera.y).toBe(296);

		player.x = 0;
		player.y = 0;
		camera.update();

		expect(camera.x).toBe(0);
		expect(camera.y).toBe(0);
	});
});
