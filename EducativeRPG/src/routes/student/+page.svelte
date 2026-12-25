<script>
	import rendMD from '@caganelden/markdjs';

	import { Camera } from '#lib/gameEngine/adapters/camera.js';
	import { inputListener } from '#lib/gameEngine/adapters/inputListener.js';
	import { Renderer } from '#lib/gameEngine/adapters/Renderer.js';
	import { Entity } from '#lib/gameEngine/entity/entity.js';
	import { Npc } from '#lib/gameEngine/entity/npc.js';
	import { Scene } from '#lib/gameEngine/scene/scene.js';

	let gameCanvas = $state();

	$effect(() => {
		if (!gameCanvas) return;

		const renderer = new Renderer(gameCanvas);
		const player = new Entity(384, 364);
		const camera = new Camera(gameCanvas);
		const input = new inputListener(document);
		const sceneStates = {
			ev: {
				scene: new Scene(
					renderer,
					'/gameAssets/scenes/ev/groundmap.png',
					'/gameAssets/scenes/ev/collisionmap.png'
				),
				doors: [{ x: 400, y: 456, radius: 48, target: 'kale', spawn: { x: 1392, y: 720 } }],
				npcs: []
			},
			kale: {
				scene: new Scene(
					renderer,
					'/gameAssets/scenes/kale/groundmap.png',
					'/gameAssets/scenes/kale/collisionmap.png'
				),
				doors: [
					{ x: 1392, y: 640, radius: 48, target: 'ev', spawn: { x: 384, y: 480 } },
					{ x: 1392, y: 3680, radius: 48, target: 'cayir', spawn: { x: 2208, y: 1536 } }
				],
				npcs: [
					new Npc('Goblin', '/gameAssets/entity/goblin/frame0.png', 1104, 1056),
					new Npc('Knight', '/gameAssets/entity/knight/knight.png', 1632, 1456)
				]
			},
			cayir: {
				scene: new Scene(
					renderer,
					'/gameAssets/scenes/cayir/groundmap.png',
					'/gameAssets/scenes/cayir/collisionmap.png'
				),
				doors: [],
				npcs: [
					new Npc('Magma Adam', '/gameAssets/entity/magmaman/MagmaAdam.png', 1536, 1056)
				]
			}
		};
		let activeSceneId = 'ev';
		let engagedNpc = null;
		let enterWasDown = false;
		let frameId;
		let previousTime = 0;
		let disposed = false;

		const activeState = () => sceneStates[activeSceneId];
		const findWalkablePosition = (scene, requestedPosition) => {
			for (let radius = 0; radius <= 16; radius += 1) {
				for (let x = -radius; x <= radius; x += 1) {
					for (let y = -radius; y <= radius; y += 1) {
						if (radius > 0 && Math.abs(x) !== radius && Math.abs(y) !== radius) continue;
						const candidate = {
							x: Math.round(requestedPosition.x / 16) * 16 + x * 16,
							y: Math.round(requestedPosition.y / 16) * 16 + y * 16
						};
						if (scene.isWalkable(candidate.x, candidate.y, player)) return candidate;
					}
				}
			}
			throw new Error(`No walkable spawn found near (${requestedPosition.x}, ${requestedPosition.y}).`);
		};

		const changeScene = (door) => {
			const destination = sceneStates[door.target];
			const spawn = findWalkablePosition(destination.scene, door.spawn);
			activeSceneId = door.target;
			player.x = spawn.x;
			player.y = spawn.y;
			engagedNpc = null;
			camera.setWorldSize(destination.scene.sceneWidth, destination.scene.sceneHeight);
			camera.update();
		};

		const resizeCanvas = () => {
			gameCanvas.width = gameCanvas.clientWidth;
			gameCanvas.height = gameCanvas.clientHeight;
			renderer.ctx.imageSmoothingEnabled = false;
			camera.width = gameCanvas.width;
			camera.height = gameCanvas.height;
			camera.update();
		};

		resizeCanvas();
		window.addEventListener('resize', resizeCanvas);
		gameCanvas.focus();

		const gameLoop = (time) => {
			const deltaTime = Math.min((time - previousTime) / 1000, 0.05);
			previousTime = time;
			const currentState = activeState();
			const enterIsDown = input.isKeyDown('KeyE');

			const directionX =
				Number(input.isKeyDown('ArrowRight') || input.isKeyDown('KeyD')) -
				Number(input.isKeyDown('ArrowLeft') || input.isKeyDown('KeyA'));
			const directionY =
				Number(input.isKeyDown('ArrowDown') || input.isKeyDown('KeyS')) -
				Number(input.isKeyDown('ArrowUp') || input.isKeyDown('KeyW'));

			if (!fightDialog?.open) {
				player.update(deltaTime, directionX, directionY, (x, y) => scene.isWalkable(x, y, player));
			}

			if (!fightDialog?.open && enterIsDown && !enterWasDown) {
				const nearbyDoor = currentState.doors.find(
					(door) =>
						Math.hypot(
							player.x + player.width / 2 - door.x,
							player.y + player.height / 2 - door.y
						) <= door.radius
				);
				if (nearbyDoor) changeScene(nearbyDoor);
			}
			enterWasDown = enterIsDown;

			const scene = activeState().scene;
			camera.update();
			renderer.clear();
			scene.render(camera);

			for (const npc of activeState().npcs) {
				if (!fightDialog?.open) npc.update(deltaTime, player, scene);
				npc.render(renderer, camera);
				const distance = Math.hypot(
					player.x + player.width / 2 - (npc.x + npc.width / 2),
					player.y + player.height / 2 - (npc.y + npc.height / 2)
				);
				if (!fightDialog?.open && !engagedNpc && distance <= 44) {
					engagedNpc = npc;
					fightDialog?.showModal();
				} else if (engagedNpc === npc && distance > 64) {
					engagedNpc = null;
				}
			}

			player.render(renderer, camera);
			frameId = window.requestAnimationFrame(gameLoop);
		};

		Promise.all([
			...Object.values(sceneStates).map(({ scene }) => scene.init()),
			...Object.values(sceneStates).flatMap(({ npcs }) => npcs.map((npc) => npc.init(renderer))),
			player.init(renderer)
		])
			.then(() => {
				if (disposed) return;
				for (const state of Object.values(sceneStates)) {
					for (const npc of state.npcs) {
						const spawn = findWalkablePosition(state.scene, npc);
						npc.x = spawn.x;
						npc.y = spawn.y;
					}
				}
				const initialScene = activeState().scene;
				camera.setWorldSize(initialScene.sceneWidth, initialScene.sceneHeight);
				camera.bindTo(player);
				frameId = window.requestAnimationFrame(gameLoop);
			})
			.catch((error) => {
				console.error('Unable to initialize the student game.', error);
			});

		return () => {
			disposed = true;
			window.cancelAnimationFrame(frameId);
			window.removeEventListener('resize', resizeCanvas);
			input.destroy();
		};
	});

	let { data } = $props();
	let questions = $derived(data.questions);

	let fightDialog;
	let repeat = [1, 2];

	let abilitySelect = () => {};
</script>

<canvas class="game-canvas" id="game-canvas" tabindex="0" bind:this={ gameCanvas }>
</canvas>

<!-- this is a fight dialog, maybe I may move this to a seperate file & refer it as a child -->
<dialog class="fight-dialog" bind:this={ fightDialog }>
    <div class="card-container">

        <div class="game-card" id="player-card">
            <div class="card-header">
                <img src="/gameAssets/cards/test-card.jpg" alt="couldn't load image ..." draggable="false" class="card-img">
            </div>

            <div class="card-body">
                <h3 class="card-title">HERO</h3>

                <div class="card-info">
                    <span><b>sağlık</b> : <progress value="60" class="health-bar"></progress> <span class="mini-text">100/100 hp</span></span>
                    <span><b>ruh hâli</b> : mutlu</span>
                </div>
            </div>
        </div>

        <div class="question-card">
            {#each questions as q}
                <div class="question-text">
                    {@html rendMD(q.question_text) }
                </div>

                <div class="question-choices">
                    {#each q.question_choices as choice}
                        <button class="choice-button">{@html choice }</button>
                    {/each}
                </div>
            {/each}
        </div>

        <div class="game-card" id="enemy-card">
            <div class="card-header">
                <img src="/gameAssets/cards/test-card.jpg" alt="couldn't load image ..." draggable="false" class="card-img">
            </div>

            <div class="card-body">
                <h3 class="card-title">ENTITY</h3>

                <div class="card-info">
                    <span><b>sağlık</b> : <progress value="60" class="health-bar" id="enemy-health"></progress> <span class="mini-text">100/100 hp</span></span>
                    <span><b>ruh hâli</b> : mutlu</span>
                </div>
            </div>
        </div>

    </div>

    <div class="dialog-child-container">
        <div class="dummy-class">
                <div class="status-container">
                    <span class="fight-status"><b>ENTITY</b> <em>yetenek</em> kullanarak <b>10hp</b> hasar verdi ...</span>
                    <em class="turn-status">sıra sende, ne yapmayı planlıyorsun?</em>
                </div>

                <div class="decision-container">
                    <button class="decision-button">SALDIR</button>
                    <button class="decision-button">YETENEK KULLAN</button>
                    <button class="decision-button">SAVUN</button>
                    <button class="decision-button">KAÇ</button>
                </div>
            </div>
        </div>
</dialog>

<!-- <button onclick={ () => fightDialog.showModal() }>saldırı diyalog aç</button> -->
