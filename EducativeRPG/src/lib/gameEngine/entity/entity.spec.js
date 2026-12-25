import { describe, expect, it } from 'vitest';
import { Entity } from './entity.js';

describe('Entity movement', () => {
	it('moves diagonally at the same speed as cardinal movement', () => {
		const player = new Entity(0, 0, { speed: 100 });

		player.update(1, 1, 1, () => true);

		expect(Math.hypot(player.x, player.y)).toBeCloseTo(100);
	});

	it('slides along a blocked axis and updates its facing direction', () => {
		const player = new Entity(0, 0, { speed: 100 });

		player.update(0.5, 1, -1, (x) => x === 0);

		expect(player.x).toBe(0);
		expect(player.y).toBeCloseTo(-50 / Math.sqrt(2));
		expect(player.direction).toBe('up');
	});
});
