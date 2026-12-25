import { describe, expect, it } from 'vitest';
import { camera } from './camera.js';

describe('camera', () => {
	it('tracks the target and clamps the view to the scene bounds', () => {
		const root = { width: 800, height: 600 };
		const target = { initPosX: 1000, initPosY: 800 };
		const gameCamera = new camera(root);
		gameCamera.bindTo(target);

		gameCamera.update(2000, 1600);

		expect(gameCamera.x).toBe(616);
		expect(gameCamera.y).toBe(516);

		target.initPosX = 0;
		target.initPosY = 0;
		gameCamera.update(2000, 1600);

		expect(gameCamera.x).toBe(0);
		expect(gameCamera.y).toBe(0);

		target.initPosX = 1900;
		target.initPosY = 1500;
		gameCamera.update(2000, 1600);

		expect(gameCamera.x).toBe(1200);
		expect(gameCamera.y).toBe(1000);
	});

	it('keeps the view at the origin when the scene is smaller than the viewport', () => {
		const gameCamera = new camera({ width: 800, height: 600 });
		gameCamera.bindTo({ initPosX: 400, initPosY: 300 });

		gameCamera.update(500, 400);

		expect(gameCamera.x).toBe(0);
		expect(gameCamera.y).toBe(0);
	});
});
