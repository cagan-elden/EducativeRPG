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
    
    let playerAnimationUrl = '/gameAssets/entity/player/idleYpos/';
    let frameNum = 2

    $effect(() => {
        gameCanvas.width = gameCanvas.clientWidth;
        gameCanvas.height = gameCanvas.clientHeight;

        let initPosX = (gameCanvas.width - 32) / 2;
        let initPosY = (gameCanvas.height - 32) / 2;

        // player coordinates
        const spawnX = 216;
        const spawnY = 1188;

        // map offset
        const posX = initPosX - spawnX;
        const posY = initPosY - spawnY;

        let cayirScene = new scene(
            gameCanvas,
            '/gameAssets/scenes/cayir/groundmap.png',
            '/gameAssets/scenes/cayir/collisionmap.png'
        );

        cayirScene.initScene(-2000, -400);

        let keyHandler = new inputListener(gameCanvas);

        let player = new entity(gameCanvas, initPosX, initPosY);
        player.drawEntity(playerAnimationUrl, frameNum, initPosX, initPosY);

        let gameCamera = new camera(gameCanvas);
        gameCamera.bindTo(player);

        let animationFrameId;
        const velocity = 2;

        // game loop
        const gameLoop = () => {
            gameCamera.update();

            // movement control
            if (keyHandler.isKeyDown('KeyW'))
            {
                playerAnimationUrl = '/gameAssets/entity/player/walkYpos/';
                frameNum = 2;

                initPosY -= velocity;
            }
            else if (keyHandler.isKeyDown('KeyA'))
            {
                playerAnimationUrl = '/gameAssets/entity/player/walkXneg/';
                frameNum = 6;

                initPosX -= velocity;
            }
            else if (keyHandler.isKeyDown('KeyD'))
            {
                playerAnimationUrl = '/gameAssets/entity/player/walkXpos/';
                frameNum = 6;

                initPosX += velocity;
            }
            else if (keyHandler.isKeyDown('KeyS'))
            {
                playerAnimationUrl = '/gameAssets/entity/player/walkYneg/';
                frameNum = 2;

                initPosY += velocity;
            }
            
            cayirScene.initScene(-2000, -400);

            let goblin = new entity(gameCanvas, (gameCanvas.width - 32) / 2, (gameCanvas.height - 32) / 2 - 100);
            goblin.drawEntity('/gameAssets/entity/goblin/', 1, (gameCanvas.width - 32) / 2, (gameCanvas.height - 32) / 2 - 100);

            const triggerDistance = 36;
            
            const dx = Math.abs(goblin.initPosX - initPosX);
            const dy = Math.abs(goblin.initPosY - initPosY);

            if (dx <= triggerDistance && dy <= triggerDistance) {
                fightDialog.showModal();
            }

            player.drawEntity(playerAnimationUrl, frameNum, initPosX, initPosY);

            animationFrameId = requestAnimationFrame(gameLoop);
        }

        animationFrameId = requestAnimationFrame(gameLoop);

        return () => {
            cancelAnimationFrame(animationFrameId);
            keyHandler.destroy();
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