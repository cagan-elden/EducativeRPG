<script>
    import rendMD from "@caganelden/markdjs";

    // game engine related imports
    import { canvasHandler } from "#lib/gameEngine/canvas/canvasHandler.js";
    import { entity } from "#lib/gameEngine/entity/entity.js";
    import { inputListener } from "#lib/gameEngine/adapters/inputListener.js";
	import { scene } from "#lib/gameEngine/scene/scene.js";

    // game engine related stuff
    let gameCanvas = $state();

    let initPosX = 130;
    let initPosY = 50;

    let scenePosX;
    let scenePosY;
    
    let playerAnimationUrl = '/gameAssets/entity/player/playerYPosIdle.gif';

    $effect(() => {
        let gameCanvasHandler = new canvasHandler(gameCanvas);

        scenePosX = -7225;
        scenePosY = -1300;

        let cayirScene = new scene(gameCanvasHandler, '/gameAssets/scenes/cayir/groundmap.png', '/gameAssets/scenes/cayir/collisionmap.png', 700, 700)
        let evScene = new scene(gameCanvasHandler, '/gameAssets/scenes/ev/groundmap.png', '/gameAssets/scenes/ev/collisionmap.png', 170, 170);

        // evScene.initScene(-460, -700);
        cayirScene.initScene(-7225, scenePosY);

        let keyHandler = new inputListener(gameCanvas);

        let player = new entity(gameCanvas, initPosX, initPosY);
        player.drawEntity(playerAnimationUrl, initPosX, initPosY);

        const tileChange = 2;

        let animationFrameId;

        // game loop
        const gameLoop = () => {
            // movement control
            if (keyHandler.isKeyDown('KeyW'))
            {
                playerAnimationUrl = '/gameAssets/entity/player/playerYPosWalk.gif';

                scenePosY -= 1000;
                initPosY -= tileChange;
            }
            else if (keyHandler.isKeyDown('KeyA'))
            {
                playerAnimationUrl = '/gameAssets/entity/player/playerXNegWalk.gif';
                initPosX -= tileChange;
            }
            else if (keyHandler.isKeyDown('KeyD'))
            {
                playerAnimationUrl = '/gameAssets/entity/player/playerXPosWalk.gif';
                initPosX += tileChange;
            }
            else if (keyHandler.isKeyDown('KeyS'))
            {
                playerAnimationUrl = '/gameAssets/entity/player/playerYNegWalk.gif';
                initPosY += tileChange;
            }

            player.drawEntity(playerAnimationUrl, initPosX, initPosY);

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

<!--
<button onclick={ () => fightDialog.showModal() }>saldırı diyalog aç</button>
-->