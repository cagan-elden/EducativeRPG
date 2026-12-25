import { describe, expect, it } from 'vitest';
import { Entity } from './entity.js';
import { findPath } from './npc.js';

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

describe('NPC pathfinding', () => {
	it('routes around blocked cells toward the player', () => {
		const scene = {
			sceneWidth: 96,
			sceneHeight: 96,
			isWalkable: (x, y) => !(x === 32 && y === 16)
		};

		const path = findPath(scene, { x: 0, y: 16 }, { x: 48, y: 16 });

		expect(path.length).toBeGreaterThan(3);
		expect(path).not.toContainEqual({ x: 32, y: 16 });
		expect(path.at(-1)).toEqual({ x: 48, y: 16 });
	});
});
