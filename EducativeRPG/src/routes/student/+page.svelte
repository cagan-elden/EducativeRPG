<script>
    import rendMD, { clearTags } from "@caganelden/markdjs";

    // game engine related imports
	import { Scene } from "#lib/gameEngine/Scene/Scene.js";
	import { Renderer } from "#lib/gameEngine/adapters/Renderer.js";
	import { Entity } from "#lib/gameEngine/Entity/Entity.js";
	import { Camera } from "#lib/gameEngine/adapters/Camera.js";
	import { InputListener } from "#lib/gameEngine/adapters/InputListener.js";
	import { MovementController } from "#lib/gameEngine/adapters/MovementControl.js";
	import { SceneManager } from "#lib/gameEngine/Scene/SceneManager.js";
	import { onMount } from "svelte";
	import { EntityManager } from "#lib/gameEngine/Entity/EntityManager.js";

    /* GAME ENGINE PART */

    const findDistance = (pos1, pos2) => {
        const d = Math.abs(pos1 - pos2);

        console.log(`distance : ${d}`);

        return d;
    }

    // game engine related stuff
    let gameCanvas = $state();
    
    // game-status text handler
    let statusbarText = $state("Anlaşılan bi şeyler yaşanmış, git ve **annenle** konuş ...");

    // dialogs
    let momDialog = [
        "Yavrum da yavrum, sen uyuyuvereyken neler neler yaşandı bi bilsen!",
        "Gece vakti bi patlama mı ne öyle bi şey oluverdi ve ...",
        "Etrafta **hilkat garibesi** kılıklı **mahlukatlar** dolaşıveriyor!",
        "İlimcan deden de seni çağırıveriyor,",
        "**AMANİNNN**, Rabb'im sonumuzu hayreyle inşallah!"
    ];

    let dialogFlags = {
        leaveHouseFlag: false
    }

    // effect makes sure the site is dynamic
    $effect (() => {
        // renderers
        const renderer = new Renderer(gameCanvas);

        // input listener
        const input = new InputListener();

        // camera
        const camera = new Camera(gameCanvas, 1);
        
        // entities
        const player = new Entity(renderer, 0, 0, 32, 32);

        const knight = new Entity(renderer, 32, 2108, 32, 32);
        const mom    = new Entity(renderer, -32, -164, 32, 32);
        const dede   = new Entity(renderer, 768, -75, 32, 32);

        // triggers
        let momDialogEasterEggTrigger = false;

        let dialogState = {
            active: false,
            i: -1,
            lastInput: 0
        }

        // entity managers
        const evEntityManager        = new EntityManager();
        const cayirEntityManager     = new EntityManager();
        const gozlemeviEntityManager = new EntityManager();

        // scenes
        const cayir     = new Scene(renderer, '/gameAssets/Scenes/cayir/groundmap.png', '/gameAssets/Scenes/cayir/collisionmap.png', cayirEntityManager);
        const ev        = new Scene(renderer, '/gameAssets/Scenes/ev/groundmap.png', '/gameAssets/Scenes/ev/collisionmap.png', evEntityManager);
        const gozlemevi = new Scene(renderer, '/gameAssets/Scenes/gozlemevi/groundmap.png', '/gameAssets/Scenes/gozlemevi/collisionmap.png', gozlemeviEntityManager);
        const kale      = new Scene(renderer, '/gameAssets/Scenes/kale/groundmap.png', '/gameAssets/Scenes/kale/collisionmap.png');

        // scene manager
        const sceneManager = new SceneManager(player);

        sceneManager.insertScene('ev', ev);
        sceneManager.insertScene('cayir', cayir);
        sceneManager.insertScene('kale', kale);
        sceneManager.insertScene('gozlemevi', gozlemevi);

        // assigning entities to entity managers
        evEntityManager.insertEntity('mom', mom);

        cayirEntityManager.insertEntity('knight', knight);

        gozlemeviEntityManager.insertEntity('dede', dede);

        // player movement control
        const playerMovement = new MovementController(player, input, 4);

        // this is how the first scene gets initialized
        const initGame = async () => {
            await sceneManager.loadScene('ev', 58, -174);

            camera.bindTo(player);

            await renderer.loadImage('/gameAssets/Entity/mom/mom.png');

            await renderer.loadImage('/gameAssets/Entity/player/walkYneg/frame0.png');
            await renderer.loadImage('/gameAssets/Entity/player/walkYpos/frame0.png');
            await renderer.loadImage('/gameAssets/Entity/player/walkXneg/frame0.png');
            await renderer.loadImage('/gameAssets/Entity/player/walkXpos/frame0.png');

            requestAnimationFrame(gameLoop);
        }

        const changeScene = async (sceneId, spawnX, spawnY) => {
            await sceneManager.loadScene(sceneId, spawnX, spawnY);

            switch (sceneId) {
                case 'cayir':
                    await renderer.loadImage('/gameAssets/Entity/knight/knight.png');
                    break;
            
                case 'gozlemevi':
                    await renderer.loadImage('/gameAssets/Entity/dede/dede.png');
                    break;
                
                default:
                    break;
            }
        }

        // anything that will be looped is going to be written here
        let lastFrame = 0;

        const gameLoop = (timestamp) => {
            console.log("game loop running ...");

            if (sceneManager.activeScene == ev) {
                sceneManager.activeScene.entityManager.getEntity('mom').setSprite('/gameAssets/Entity/mom/mom.png');
            }

            else if (sceneManager.activeScene == cayir) {
                sceneManager.activeScene.entityManager.getEntity('knight').setSprite('/gameAssets/Entity/knight/knight.png');

                statusbarText = "*İlimcan dedeni* evinin hemen altındaki gözlemevinde bul"
            }

            else if (sceneManager.activeScene == gozlemevi) {
                sceneManager.activeScene.entityManager.getEntity('dede').setSprite('/gameAssets/Entity/dede/dede.png');
            }

            const deltaTime = Math.min(
                (timestamp - lastFrame) / 1000,
                0.05
            );

            lastFrame = timestamp;

            playerMovement.update(deltaTime);
            camera.update();

            console.log(player.x, player.y);

            if (input.isKeyDown('KeyW')) { player.setSprite('/gameAssets/Entity/player/walkYpos/frame0.png'); }
            if (input.isKeyDown('KeyS')) { player.setSprite('/gameAssets/Entity/player/walkYneg/frame0.png'); }
            if (input.isKeyDown('KeyA')) { player.setSprite('/gameAssets/Entity/player/walkXneg/frame0.png'); }
            if (input.isKeyDown('KeyD')) { player.setSprite('/gameAssets/Entity/player/walkXpos/frame0.png'); }

            let dx = Math.abs(player.x - 0);
            let dy = Math.abs(player.y - 0);

            // ev scene entity interactions
            if (sceneManager.activeScene == ev) {
                if (findDistance(player.x, mom.x) < 32 && findDistance(player.y, mom.y) < 32)
                {
                    statusbarText = "**[E]**'ye basarak etkileşime geçebilirsin ...";
                    momDialogEasterEggTrigger = true;

                    if (input.isKeyDown('KeyE') && Date.now() - dialogState.lastInput >= 500)
                    {
                        momDialogEasterEggTrigger = false;
                        dialogState.active = true;

                        dialogState.i += 1;
                        dialogState.lastInput = Date.now();

                        if (dialogState.i == momDialog.length) {
                            dialogState.active = false;
                            momDialogEasterEggTrigger = false;

                            dialogFlags.leaveHouseFlag = true;
                        }
                    }

                    if (dialogState.active == true)
                    {
                        statusbarText = momDialog[dialogState.i];
                    }
                }

                else if(momDialogEasterEggTrigger == true)
                {
                    statusbarText = "niye anandan kaçion? Git konuş işte kadıncağızla ..."
                }

                if (dialogFlags.leaveHouseFlag == true) { statusbarText = "*İlimcan dedeni* bulmak için **dışarı** çık ..."; }
            }
            // scene changers
            if (input.isKeyDown('KeyE') && findDistance(player.x, 0) < 25 && findDistance(player.y, 0) < 25 && sceneManager.activeScene == ev) {

                changeScene('cayir', -50, 2108);

            } else if (input.isKeyDown('KeyE') && findDistance(player.x, 3550) < 25 && findDistance(player.y, 368) < 25 && sceneManager.activeScene == cayir) {

                changeScene('kale', 578, 2844);

            } else if (input.isKeyDown('KeyE') && findDistance(player.x, -46) < 32 && findDistance(player.y, 2408) < 32 && sceneManager.activeScene == cayir) {

                changeScene('gozlemevi', 768, 392);
                statusbarText = "*İlimcan **EJDERRR** dedeni* koridorun sonunda bul ...";

            }

            renderer.clear();

            // Player rendering
            sceneManager.activeScene.draw(camera, -385, -475);

            sceneManager.activeScene.entityManager.spawnAllEntity(camera);

            player.draw(camera);

            requestAnimationFrame(gameLoop);
        };

        initGame();
    });

    /* OUTSIDE THE GAME ENGINE */

    // get onload data
    let { data } = $props();

    let questions = $derived(data.questions);

    // dialog stuff
    let fightDialog;
    let noticeDialog;

    let closeNoticeDialog = () => {
        noticeDialog.close();
    }

    onMount(() => { 
        // noticeDialog?.showModal();
     });

    let repeat = [1,2];

    let abilitySelect = () => {

    }
</script>

<canvas class="game-canvas" id="game-canvas" tabindex="0" bind:this={ gameCanvas }>
</canvas>

<dialog class="notice-dialog" bind:this={ noticeDialog }>
    <div class="notice-header">
        <h1>Ufak bi Duyuru</h1>
    </div>
    <div class="notice-body">
        <div class="main-text-container">
            <p class="notice-text">
                Öncelikle <b>TÜBİTAK</b> projemize destek olduğunuz için sağolun ve
                oyunu geliştirmeyi hâlen tam bitiremedim o yüzden size demo tarzı bi şey oynattığım için de kusuruma bakmayın.
            </p>

            <p class="notice-text">
                Bu projeyi <b>TÜBİTAK</b> süreci bittikten sonra da devam ettirmek istiyorum o yüzden herhangi bi <i>öneriniz</i> veya yakaladığınız bi <i>hata</i> varsa <a href="https://github.com/cagan-elden" target="_blank">github</a> üzerinden bana iletebilirsiniz veya <b>11/FLB</b>'de beni bulabilirsiniz.
            </p>
        </div>

        <div class="notice-end-container">
            <span class="notice-end"><i>İyi oyunlar dilerim :)</i></span>
            <span>- Çağan Bora Eldenk</span>
        </div>

    </div>
    <div class="notice-footer">
        <button onclick={ () => closeNoticeDialog() }>tıklayıp oyuna başlayabilirsiniz</button>
    </div>
</dialog>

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

<!-- this will appear as a player notifier & guider -->
<div class="game-status">
    <div class="text-container">
        {@html clearTags(statusbarText) }
    </div>
</div>

<!-- <button onclick={ () => fightDialog.showModal() }>saldırı diyalog aç</button> -->

