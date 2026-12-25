<script>
	import rendMD from '@caganelden/markdjs';

	import { Camera } from '#lib/gameEngine/adapters/camera.js';
	import { inputListener } from '#lib/gameEngine/adapters/inputListener.js';
	import { Renderer } from '#lib/gameEngine/adapters/Renderer.js';
	import { Entity } from '#lib/gameEngine/entity/entity.js';
	import { Scene } from '#lib/gameEngine/scene/scene.js';

	let gameCanvas = $state();

	$effect(() => {
		if (!gameCanvas) return;

		const renderer = new Renderer(gameCanvas);
		const scene = new Scene(
			renderer,
			'/gameAssets/scenes/ev/groundmap.png',
			'/gameAssets/scenes/ev/collisionmap.png'
		);
		const player = new Entity(384, 364);
		const camera = new Camera(gameCanvas);
		const input = new inputListener(document);
		let frameId;
		let previousTime = 0;
		let disposed = false;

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

			const directionX =
				Number(input.isKeyDown('ArrowRight') || input.isKeyDown('KeyD')) -
				Number(input.isKeyDown('ArrowLeft') || input.isKeyDown('KeyA'));
			const directionY =
				Number(input.isKeyDown('ArrowDown') || input.isKeyDown('KeyS')) -
				Number(input.isKeyDown('ArrowUp') || input.isKeyDown('KeyW'));

			player.update(deltaTime, directionX, directionY, (x, y) => scene.isWalkable(x, y, player));
			camera.update();
			renderer.clear();
			scene.render(camera);
			player.render(renderer, camera);
			frameId = window.requestAnimationFrame(gameLoop);
		};

		Promise.all([scene.init(), player.init(renderer)])
			.then(() => {
				if (disposed) return;
				camera.setWorldSize(scene.sceneWidth, scene.sceneHeight);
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
