<script>
    import rendMD from "@caganelden/markdjs";

    // game engine related imports
    import { canvasHandler } from "#lib/gameEngine/canvas/canvasHandler.js";
    import { entity } from "#lib/gameEngine/entity/entity.js";
    import { inputListener } from "#lib/gameEngine/adapters/inputListener.js";
	import { scene } from "#lib/gameEngine/scene/scene.js";
    import { camera } from "#lib/gameEngine/adapters/camera.js";

    // game engine related stuff
    let gameCanvas = $state();

    $effect(() => {
        gameCanvas.width = gameCanvas.clientWidth;
        gameCanvas.height = gameCanvas.clientHeight;

        let cayirScene = new scene(
            gameCanvas,
            '/gameAssets/scenes/cayir/groundmap.png',
            '/gameAssets/scenes/cayir/collisionmap.png'
        );

        let keyHandler = new inputListener(gameCanvas);
        let gameCamera = new camera(gameCanvas);
        let player;
        let goblin;
        let animationFrameId;
        let isDisposed = false;
        const velocity = 2;
        let playerAnimationUrl = '/gameAssets/entity/player/idleYpos/';
        let frameNum = 2;

        const resizeCanvas = () => {
            gameCanvas.width = gameCanvas.clientWidth;
            gameCanvas.height = gameCanvas.clientHeight;
        };
        window.addEventListener('resize', resizeCanvas);

        const gameLoop = () => {
            const ctx = gameCanvas.getContext('2d');
            ctx.clearRect(0, 0, gameCanvas.width, gameCanvas.height);

            if (keyHandler.isKeyDown('KeyW')) {
                playerAnimationUrl = '/gameAssets/entity/player/walkYpos/';
                frameNum = 2;
                player.initPosY -= velocity;
            } else if (keyHandler.isKeyDown('KeyA')) {
                playerAnimationUrl = '/gameAssets/entity/player/walkXneg/';
                frameNum = 6;
                player.initPosX -= velocity;
            } else if (keyHandler.isKeyDown('KeyD')) {
                playerAnimationUrl = '/gameAssets/entity/player/walkXpos/';
                frameNum = 6;
                player.initPosX += velocity;
            } else if (keyHandler.isKeyDown('KeyS')) {
                playerAnimationUrl = '/gameAssets/entity/player/walkYneg/';
                frameNum = 2;
                player.initPosY += velocity;
            } else {
                playerAnimationUrl = '/gameAssets/entity/player/idleYpos/';
                frameNum = 2;
            }

            player.initPosX = Math.max(0, Math.min(cayirScene.width - 32, player.initPosX));
            player.initPosY = Math.max(0, Math.min(cayirScene.height - 32, player.initPosY));
            gameCamera.update(cayirScene.width, cayirScene.height);
            cayirScene.draw(gameCamera);

            player.drawEntity(playerAnimationUrl, frameNum, player.initPosX, player.initPosY, gameCamera);
            goblin.drawEntity(
                '/gameAssets/entity/goblin/',
                1,
                goblin.initPosX,
                goblin.initPosY,
                gameCamera
            );

            const triggerDistance = 36;
            const dx = Math.abs(goblin.initPosX - player.initPosX);
            const dy = Math.abs(goblin.initPosY - player.initPosY);

            if (dx <= triggerDistance && dy <= triggerDistance && !fightDialog.open) {
                fightDialog.showModal();
            }

            animationFrameId = requestAnimationFrame(gameLoop);
        };

        cayirScene.load().then(() => {
            if (isDisposed) return;

            const spawnX = cayirScene.width * 0.82;
            const spawnY = cayirScene.height * 0.05;
            player = new entity(gameCanvas, spawnX, spawnY);
            goblin = new entity(gameCanvas, spawnX + 100, spawnY);
            gameCamera.bindTo(player);
            animationFrameId = requestAnimationFrame(gameLoop);
        }).catch((error) => {
            console.error('Unable to initialize the cayir scene.', error);
        });

        return () => {
            isDisposed = true;
            cancelAnimationFrame(animationFrameId);
            keyHandler.destroy();
            window.removeEventListener('resize', resizeCanvas);
        };
    });

    // get onload data
    let { data } = $props();

    let questions = $derived(data.questions);

    // dialog stuff
    let fightDialog;
    let repeat = [1,2];

    let abilitySelect = () => {

    }
</script>

<canvas class="game-canvas" id="game-canvas" tabindex="0" bind:this={ gameCanvas }>
</canvas>

<!-- this is a fight dialog, maybe I may move this to a seperate file & refer it as a child -->
<dialog class="fight-dialog" bind:this={ fightDialog }>
    <div class="card-container">

        <div class="game-card" id="player-card">
            <div class="card-header">
                <img src="/gameAssets/cards/test-card.jpg" alt="couldn't load asset ..." draggable="false" class="card-img">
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
                <img src="/gameAssets/cards/test-card.jpg" alt="couldn't load asset ..." draggable="false" class="card-img">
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
