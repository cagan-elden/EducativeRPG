<script>
    import rendMD, { clearTags } from "#lib/markdjs/main.js";
	import { onMount } from "svelte";

    // get onload data
    let { data } = $props();

    let questions = $derived(data.questions);
    let skills    = $derived(data.skills);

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

    /* fight dialog related stuff */
    let playerHealth = $state(300);
    let enemyHealth  = $state(100);

    let enemyName = $state("VAHŞİ AV");
    let enemyFoto = $state("/gameAssets/entity/knight/knight.png");

    let turnNotifier = $state("");
    let turnCounter  = $state(1); // 1 means player, 2 means enemy

    let questionTurn = $state(false);
    let skillSelect  = $state(false);

    let question = $state([]);

     let resetValues = () => {
        playerHealth = 300;
        enemyHealth  = 100;

        turnNotifier = "";
        turnCounter = 1;

        questionTurn = false;
        question = [];
        skillSelect = false;
     }

    let enemyTurn = () => {
        questionTurn = false;
        skillSelect  = false;

        if (enemyHealth <= 0) {
            setTimeout(() => {
                turnNotifier = "**Galibiyet!**";
            }, 3000);

            resetValues();
            fightDialog?.close();
            return;
        }

        turnNotifier = "*Düşman* bi şey yapmaya hazirlanio";

        setTimeout(() => {
            enemyAttack();
            turnNotifier = "Düşman saldırı kullandı";

            if (playerHealth <= 0) {
                playerHealth = 1;
                turnNotifier += "\n**OMORI** pes etmedi.";
            }

            turnCounter = 1;
        }, 1000);
    }

    let attack = () => {
        enemyHealth += Math.floor(Math.random() * 6) + 5;
        turnCounter = 2;
        enemyTurn();
    }

    let enemyAttack = () => {
        playerHealth -= Math.floor(Math.random() * 6) + 10;
        turnCounter = 1;
    }

    let enemySkillAttack = () => {
        playerHealth -= Math.floor(Math.random() * 6) + 15;
        turnCounter = 1;
    }

    let skillSet = () => {
        skillSelect = true;
    }

    let selectSkill = (subjectId) => {
        const availableQuestions = questions.filter(q => q.question_subject_id === subjectId);

        const i = Math.floor(Math.random() * availableQuestions.length);

        question = [availableQuestions[i]];

        questionTurn = true;
        skillSelect = false;
    }

    let submitQuestion = (choiceId) => {
        if (choiceId == question[0].question_answer_id) {
            enemyHealth -= Math.floor(Math.random() * 6) + 10;
        }

        turnCounter = 2;
        enemyTurn();
    }

    let giveUp = () => {
        turnNotifier = "**OMORI** pes etmedi.";
    }

    // game engine related imports
	import { Scene } from "#lib/gameEngine/scene/scene.js";
	import { Renderer } from "#lib/gameEngine/adapters/Renderer.js";
	import { Entity } from "#lib/gameEngine/entity/entity.js";
	import { Camera } from "#lib/gameEngine/adapters/camera.js";
	import { InputListener } from "#lib/gameEngine/adapters/inputListener.js";
	import { MovementController } from "#lib/gameEngine/adapters/MovementControl.js";
	import { SceneManager } from "#lib/gameEngine/scene/SceneManager.js";
	import { EntityManager } from "#lib/gameEngine/entity/EntityManager.js";
	import { enhance } from "$app/forms";
	import { fail } from "@sveltejs/kit";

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

    let wasNearMom = false;

    // dialogs
    let momDialog = [
        "Yavrum da yavrum, sen uyuyuvereyken neler neler yaşandı bi bilsen!",
        "Gece vakti bi patlama mı ne öyle bi şey oluverdi ve ...",
        "Etrafta **hilkat garibesi** kılıklı **mahlukatlar** dolaşıveriyor!",
        "İlimcan deden de seni çağırıveriyor,",
        "**AMANİNNN**, Rabb'im sonumuzu hayreyle inşallah!"
    ];

    let dedeDialog = [
        "Ben de tam seni bekliodum torunum,",
        "Annenden olanları duymussundur belki, dün gece korkunç bi patlama yasandi ...",
        "Ve, bilginlerin deyişiyle **Kürelerin Birleşimi** adında bi olay yaşandı,",
        "Adından da anlaşılabileceği gibi **bizim dünyamız başka bir dünyayla** *iç içe geçti*.",
        "Bu olayın sonucunda da ne olduğunu belirleyemediğimiz **menfur bir güçle** karşılaştık ...",
        "Bu **menfur gücün** sonucu olarak da dünyamıza *Elfler*, *Cinler* ve *İblisler* geldi.",
        "Şu anda kimse ne olduğuna tam hakim değil ama **Lugunica**'da bu *menfur güce* hakim olan birkaç kişi var ...",
        "Görünen o ki, bu *menfur güç* senin de içinde sükûn ediyor, **Lugunica'nın geleceği** senin elinde.",
        "Senden bu külliyatı almanı istiyorum, **Kürelerin Birleşimi** yaşandığında evimin hemen önüne düştü.",
        "İçinde gerçekten de değerli bilgiler var, yolun açık olsun evlat!",
        "**ps:** (külliyat içeriğini ekleyecek kadar vaktim yok idi, şimdiden özür dilemiş oliyim)"
    ];

    let villagerDialog = [
        "Ne mi oldu?!",
        "Baronumuz **Subaru** katledildi, duymadın mı?",
        "Kendilerine **Vahşi Av** diyen bi şovalye grubu *Pleiades Kalesi*'ni ele geçirmiş!",
        "Şimdi de **Vahşi Av** bizim köyümüze doğru geliyor!",
        "Üstüne üstlük **Doğu Kapısını** da kapatmışlar!",
        "Allah sonumuzu hayrede **inşallah**!"
    ];

    let wildHuntDialog = [
        "Qu'est-que je sens? *Un humain* avec **le nerf**.",
        "Non, ce n'est pas seulement **le nerf**. Il est *le Zirael*.",
        "On doit **s'enchaîner**!"
    ];

    let elfDialog = [
        "Merhabalar, sizin az önceki **Vahşi Av** ile olan savaşınıza hayran kaldım.",
        "...",
        "Acaba,..",
        "Acaba diyordum da bana yardım edebilir misiniz?",
        "Meydanda bi tane iblis var, kimi görse saldirio.",
        "Siz de malum güçlüsünüz, yardımınızı esirgemezsiniz acep?"
    ];

    let dialogFlags = {
        leaveHouseFlag: false,
        leaveGozlemeviFlag: false,
        squareFlag: false,
        wildhunt: false,
        winfight: false,
        elfFlag: false,
        demonFlag: false,
        castleKnightFlag: false,
        castleKingFlag: false
    }

    let isDialogStateReset = false;
    let wasDialogReset = false; // I declared this for fight dialogs

    // effect makes sure the site is dynamic
    $effect (() => {

        // statusDialog handler, I defined it here because I'm too lazy to create another class etc. etc. with global variables this does the job too.
        const dialogHandler = (dialogId, dialogArr) => {
            if (input.isKeyDown('KeyE') && Date.now() - dialogState.lastInput >= 500)
                {
                    dialogState.active = true;

                    dialogState.i += 1;
                    dialogState.lastInput = Date.now();

                    if (dialogState.i >= dialogArr.length) {
                        dialogState.active = false;
                        dialogState.i = -1;
                        dialogState.lastInput = 0;

                        switch (dialogId) {
                            case 'mom':
                                dialogFlags.leaveHouseFlag = true;
                                break;
                        
                            case 'dede':
                                dialogFlags.leaveGozlemeviFlag = true;
                                break;

                            case 'villager':
                                dialogFlags.squareFlag = true;
                                break;

                            case 'wildhunt':
                                dialogFlags.wildhunt = true;
                                break;

                            case 'elf':
                                dialogFlags.elfFlag = true;
                                break;
                            
                            default:
                                break;
                        }
                    }
                }

                if (dialogState.active == true)
                {
                    statusbarText = dialogArr[dialogState.i];
                }
        }

        // renderers
        const renderer = new Renderer(gameCanvas);

        // input listener
        const input = new InputListener();

        // camera
        const camera = new Camera(gameCanvas, 1);
        
        // entities
        const player = new Entity(renderer, 0, 0, 32, 32);

        const mom    = new Entity(renderer, -32, -164, 32, 32);
        const dede   = new Entity(renderer, 768, -75, 32, 32);

        const wildHuntNpc1 = new Entity(renderer, 1000, 2208, 32, 32);
        const wildHuntNpc2 = new Entity(renderer, 1000, 2172, 32, 32);
        const wildHuntNpc3 = new Entity(renderer, 1000, 2138, 32, 32);

        const villager1 = new Entity(renderer, 64, 2108, 32, 32);
        const villager2 = new Entity(renderer, 160, 2108, 32, 32);

        const elf   = new Entity(renderer, 1710, 1959, 32, 32);
        const demon = new Entity(renderer, 1874, 1759, 32, 32);

        const king = new Entity(renderer, 594, 100, 32, 32);
        const wildHuntCastle1 = new Entity(renderer, 802, 1336, 32, 32);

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
        const kaleEntityManager      = new EntityManager();

        // scenes
        const cayir     = new Scene(renderer, '/gameAssets/scenes/cayir/groundmap.png', '/gameAssets/scenes/cayir/collisionmap.png', cayirEntityManager);
        const ev        = new Scene(renderer, '/gameAssets/scenes/ev/groundmap.png', '/gameAssets/scenes/ev/collisionmap.png', evEntityManager);
        const gozlemevi = new Scene(renderer, '/gameAssets/scenes/gozlemevi/groundmap.png', '/gameAssets/scenes/gozlemevi/collisionmap.png', gozlemeviEntityManager);
        const kale      = new Scene(renderer, '/gameAssets/scenes/kale/groundmap.png', '/gameAssets/scenes/kale/collisionmap.png', kaleEntityManager);

        // scene manager
        const sceneManager = new SceneManager(player);

        sceneManager.insertScene('ev', ev);
        sceneManager.insertScene('cayir', cayir);
        sceneManager.insertScene('kale', kale);
        sceneManager.insertScene('gozlemevi', gozlemevi);

        // assigning entities to entity managers
        evEntityManager.insertEntity('mom', mom);

        cayirEntityManager.insertEntity('villager1', villager1);
        cayirEntityManager.insertEntity('villager2', villager2);

        gozlemeviEntityManager.insertEntity('dede', dede);

        cayirEntityManager.insertEntity('wildhunt1', wildHuntNpc1);
        cayirEntityManager.insertEntity('wildhunt2', wildHuntNpc2);
        cayirEntityManager.insertEntity('wildhunt3', wildHuntNpc3);

        cayirEntityManager.insertEntity('elf', elf);
        cayirEntityManager.insertEntity('demon', demon);

        kaleEntityManager.insertEntity('king', king);
        kaleEntityManager.insertEntity('wildhunt4', wildHuntCastle1);

        // player movement control
        const playerMovement = new MovementController(player, input, 2);

        // this is how the first scene gets initialized
        const initGame = async () => {
            console.log("initGame started");

            await sceneManager.loadScene('ev', 58, -174);
            
            console.log("ev loaded");

            camera.bindTo(player);

            console.log("case2 passed");

            await renderer.loadImage('/gameAssets/entity/mom/mom.png');

            console.log("case3 passed");

            await renderer.loadImage('/gameAssets/entity/player/walkYneg/frame0.png');
            await renderer.loadImage('/gameAssets/entity/player/walkYpos/frame0.png');
            await renderer.loadImage('/gameAssets/entity/player/walkXneg/frame0.png');
            await renderer.loadImage('/gameAssets/entity/player/walkXpos/frame0.png');

            requestAnimationFrame(gameLoop);
        }

        const changeScene = async (sceneId, spawnX, spawnY) => {
            await sceneManager.loadScene(sceneId, spawnX, spawnY);

            dialogState.active    = false;
            dialogState.i         = -1;
            dialogState.lastInput = 0;

            switch (sceneId) {
                case 'cayir':
                    if (dialogFlags.leaveGozlemeviFlag == true) {
                        await renderer.loadImage('/gameAssets/entity/knight/knight.png');
                        await renderer.loadImage('/gameAssets/entity/npc1/npc.png');
                        await renderer.loadImage('/gameAssets/entity/npc2/npc.png');
                        await renderer.loadImage('/gameAssets/entity/elf/elf.png');
                        await renderer.loadImage('/gameAssets/entity/demon/demon.png');
                    }
                    break;
            
                case 'gozlemevi':
                    await renderer.loadImage('/gameAssets/entity/dede/dede.png');
                    break;

                case 'kale':
                    await renderer.loadImage('/gameAssets/entity/king/king.png');
                    break;
                
                default:
                    break;
            }
        }

        // anything that will be looped is going to be written here
        let lastFrame = 0;

        console.log("avant gameloop");

        const gameLoop = (timestamp) => {
            console.log("game loop running ...");

            if (sceneManager.activeScene == ev) {
                sceneManager.activeScene.entityManager.getEntity('mom').setSprite('/gameAssets/entity/mom/mom.png');
            }

            else if (sceneManager.activeScene == cayir) {
                sceneManager.activeScene.entityManager.getEntity('wildhunt1').setSprite('/gameAssets/entity/knight/knight.png');
                sceneManager.activeScene.entityManager.getEntity('wildhunt2').setSprite('/gameAssets/entity/knight/knight.png');
                sceneManager.activeScene.entityManager.getEntity('wildhunt3').setSprite('/gameAssets/entity/knight/knight.png');

                sceneManager.activeScene.entityManager.getEntity('elf').setSprite('/gameAssets/entity/elf/elf.png');
                sceneManager.activeScene.entityManager.getEntity('demon').setSprite('/gameAssets/entity/demon/demon.png');

                sceneManager.activeScene.entityManager.getEntity('villager1').setSprite('/gameAssets/entity/npc1/npc.png');
                sceneManager.activeScene.entityManager.getEntity('villager2').setSprite('/gameAssets/entity/npc2/npc.png');

                if (dialogFlags.squareFlag == false && dialogFlags.leaveGozlemeviFlag == false) {
                    statusbarText = "*İlimcan dedeni* evinin hemen altındaki gözlemevinde bul";
                }
            }

            else if (sceneManager.activeScene == gozlemevi) {
                sceneManager.activeScene.entityManager.getEntity('dede').setSprite('/gameAssets/entity/dede/dede.png');
            }

            else if (sceneManager.activeScene == kale) {
                sceneManager.activeScene.entityManager.getEntity('king').setSprite('/gameAssets/entity/king/king.png');
                sceneManager.activeScene.entityManager.getEntity('wildhunt4').setSprite('/gameAssets/entity/knight/knight.png');
            }

            const deltaTime = Math.min(
                (timestamp - lastFrame) / 1000,
                0.05
            );

            lastFrame = timestamp;

            playerMovement.update(deltaTime);
            camera.update();

            console.log(player.x, player.y);

            if (input.isKeyDown('KeyW')) { player.setSprite('/gameAssets/entity/player/walkYpos/frame0.png'); }
            if (input.isKeyDown('KeyS')) { player.setSprite('/gameAssets/entity/player/walkYneg/frame0.png'); }
            if (input.isKeyDown('KeyA')) { player.setSprite('/gameAssets/entity/player/walkXneg/frame0.png'); }
            if (input.isKeyDown('KeyD')) { player.setSprite('/gameAssets/entity/player/walkXpos/frame0.png'); }

            // ev entity interactions
            if (sceneManager.activeScene == ev) {
                if (findDistance(player.x, mom.x) < 32 && findDistance(player.y, mom.y) < 32)
                {
                    statusbarText = "**[E]**'ye basarak etkileşime geçebilirsin ...";
                    dialogHandler('mom', momDialog);

                    wasNearMom = true;
                } else {
                    statusbarText = "Anlaşılan bi şeyler yaşanmış, git ve **annenle** konuş ...";

                    if (wasNearMom == true) { statusbarText = "**Anandan** niye kaçion, git konuş hadi kadıncağızla"; }
                }

                if (dialogFlags.leaveHouseFlag == true) { statusbarText = "*İlimcan dedeni* bulmak için **dışarı** çık ..."; }
            }

            // gozlemevi entity interactions
            if (sceneManager.activeScene == gozlemevi) {
                statusbarText = "*İlimcan **EJDERRR** dedeni* koridorun sonunda bul ...";

                if (findDistance(player.x, dede.x) < 32 && findDistance(player.y, dede.y) < 32)
                {
                    statusbarText = "**[E]**'ye basarak etkileşime geçebilirsin ...";
                    dialogHandler('dede', dedeDialog);
                }

                if (dialogFlags.leaveGozlemeviFlag == true) { statusbarText = "Gözlemevinin üzerindeki *Meydan*'a git ..."; }
            }

            // cayir entity interactions
            if (sceneManager.activeScene == cayir && dialogFlags.leaveGozlemeviFlag == true) {
                statusbarText = "Meydanda köylüleri sorup soruştur ...";

                if ((findDistance(player.x, villager1.x) < 32 && findDistance(player.y, villager1.y) < 32) || (findDistance(player.x, villager2.x) < 32 && findDistance(player.y, villager2.y) < 32))
                {
                    statusbarText = "**[E]**'ye basarak etkileşime geçebilirsin ...";
                    dialogHandler('villager', villagerDialog);
                }

                if (dialogFlags.squareFlag == true) {
                    statusbarText = "**Doğu Kapısına** ilerle ...";
                }
            }

            // wild hunt
            if (sceneManager.activeScene == cayir && dialogFlags.squareFlag == true && dialogFlags.wildhunt == false)
            {
                if (isDialogStateReset == false)
                {
                    dialogState.active = false;
                    dialogState.i      = -2;

                    isDialogStateReset = true;
                }

                if ((findDistance(player.x, wildHuntNpc1.x) < 128 && findDistance(player.y, wildHuntNpc1.y) < 128))
                {
                    statusbarText = "**[E]**'ye basarak konuşmayı ilerletebilirsin ...";

                    enemyHealth = 300;

                    if (enemyHealth > 300) {
                        enemyHealth = 300;
                    }

                    dialogHandler('wildhunt', wildHuntDialog);

                    // open fight dialog
                    if (!fightDialog?.open && dialogFlags.wildhunt) {
                        fightDialog?.showModal();
                        dialogFlags.winfight = true;
                    }
                }
            }

            // I'm creating sth like this just to avoid errors for sure - I'm not sure ;( -
            if (sceneManager.activeScene == cayir && dialogFlags.winfight == true) {
                if (isDialogStateReset == false)
                {
                    dialogState.active = false;
                    dialogState.i = -1;
                    isDialogStateReset = true;
                }
                
                if (dialogFlags.winfight) {
                    if (!dialogState.active) { 
                        statusbarText = "**Karadal**'a git";
                    }
                }

                if ((findDistance(player.x, elf.x) < 32 && findDistance(player.y, elf.y) < 32)) {
                    if (!dialogState.active) { statusbarText = "**[E]**'ye basarak konuşabilirsin ..."; }

                    dialogHandler('elf', elfDialog);
                }

                if (dialogFlags.elfFlag == true) { statusbarText = "*Meydan*'da **İblis** ile savaş ..."; }

                if (dialogFlags.elfFlag == true && findDistance(player.x, demon.x) < 64 && findDistance(player.y, demon.y) < 64 && dialogFlags.demonFlag == false) {
                    enemyHealth = 450;

                    if (enemyHealth > 450) {
                        enemyHealth = 450;
                    }

                    enemyFoto   = '/gameAssets/entity/demon/demon.png';
                    enemyName   = "İBLİS";

                    if (!fightDialog?.open) { fightDialog?.showModal(); dialogFlags.demonFlag = true; playerHealth=300; }
                }

                if (dialogFlags.demonFlag == true) { statusbarText = "*Kuzeydoğu*'da bulunan **Pleiades Kalesi**'ne git ..." }
            }

            // castle type shi
            if (sceneManager.activeScene == kale && dialogFlags.demonFlag == true) {
                statusbarText = "*ŞENOL*'u bul ...";

                if ((findDistance(player.x, wildHuntCastle1.x) < 128 && findDistance(player.y, wildHuntCastle1.y) < 128 && dialogFlags.castleKnightFlag == false)) {
                    if (!fightDialog?.open) { enemyHealth = 300; if(enemyHealth > 300) { enemyHealth = 300; } enemyFoto = '/gameAssets/entity/knight/knight.png'; fightDialog?.showModal(); dialogFlags.castleKnightFlag = true; playerHealth=300; }
                }

                if (findDistance(player.x, king.x) < 96 && findDistance(player.y, king.y) < 96 && dialogFlags.castleKingFlag == false) {
                    enemyHealth = 750;

                    if (enemyHealth > 750) {
                        enemyHealth = 750;
                    }

                    enemyName   = "SENOL KING 👑";
                    enemyFoto   = '/gameAssets/cards/test-card.jpg';

                    if (!fightDialog?.open) {
                        fightDialog?.showModal();
                        dialogFlags.castleKingFlag = true;
                    }
                }
            }

            // special dialog for the ones who actually finish the game
            if (dialogFlags.castleKingFlag == true && !fightDialog?.open) {
                noticeDialog.showModal();
            }

            // scene changers
            if (input.isKeyDown('KeyE') && findDistance(player.x, 0) < 25 && findDistance(player.y, 0) < 25 && dialogFlags.leaveHouseFlag == true && sceneManager.activeScene == ev) {

                changeScene('cayir', -50, 2108);

            } else if (input.isKeyDown('KeyE') && findDistance(player.x, 3550) < 25 && findDistance(player.y, 368) < 25 && sceneManager.activeScene == cayir) {

                changeScene('kale', 578, 2844);

            } else if (input.isKeyDown('KeyE') && findDistance(player.x, -46) < 32 && findDistance(player.y, 2408) < 32 && dialogFlags.leaveGozlemeviFlag == false &&sceneManager.activeScene == cayir) {

                changeScene('gozlemevi', 768, 344);

            } else if (input.isKeyDown('KeyE') && findDistance(player.x, 768) < 32 && findDistance(player.y, 416) < 32 && dialogFlags.leaveGozlemeviFlag == true && sceneManager.activeScene == gozlemevi) {

                changeScene('cayir', -50, 2447);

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
                Oyunu sonuna kadar oynadığınız için saolun :)
            </p>

            <p class="notice-text">
                Projeyi <b>TÜBİTAK</b> sürecinden sonra da devam ettirmek istiyorum o yüzden <i>olsa güzel olurdu</i> dediğiniz veya <i>bulduğunuz hataları</i> <a href="https://github.com/cagan-elden" target="_blank">github</a> hesabım üzerinden bana iletebilirsiniz.
            </p>
        </div>

        <div class="notice-end-container">
            <span class="notice-end"><i>Oyunu bitiren sana bi özel teşekkür :)</i></span>
            <span>- Çağan Bora Eldenk</span>
        </div>

    </div>
    <div class="notice-footer">
        <!-- I'm just too tired to create a new flag to terminate the loop -->
        <button onclick={ () => closeNoticeDialog() }>tıklayıp kapatamazsınız :)</button>
    </div>
</dialog>

<!-- this is a fight dialog, maybe I may move this to a seperate file & refer it as a child -->
<dialog class="fight-dialog" bind:this={ fightDialog }>
    <div class="card-container">

        <div class="game-card" id="player-card">
            <div class="card-header">
                <img src="/gameAssets/entity/player/walkYneg/frame0.png" alt="couldn't load asset ..." draggable="false" class="card-img">
            </div>

            <div class="card-body">
                <h3 class="card-title">ALDEBARAN</h3>

                <div class="card-info">
                    <span><b>sağlık</b> : <progress class="health-bar" value={ playerHealth } max=300></progress> <span class="mini-text">{ playerHealth }/300 hp</span></span>
                    <span><b>ruh hâli</b> : mutlu</span>
                </div>
            </div>
        </div>

        
        {#if questionTurn}
            <div class="question-card">
                {#each question as q}
                    <div class="question-text">
                        {@html rendMD(q.question_text) }
                    </div>

                    <!-- cevapları shuffle'lamaya ugrasamayacagim -->
                    <div class="question-choices">
                        <form action="?/insertAnswer" method="post" use:enhance={
                            ({ formData }) => {
                                const choiceId = Number(formData.get('choiceId'));

                                return async ({ result, update }) => {
                                    if (result.type === 'success' && result.data?.success) {
                                        submitQuestion(choiceId);
                                    }

                                    await update({ reset: false });
                                };
                            }}>

                            {#each q.question_choices as choice, i}
                                <button class="choice-button" type="submit" name="choiceId" value={ i }>{@html choice }</button>
                            {/each}

                            <!-- I've even given up on security at this point -->
                            <input type="hidden" name="questionId" value={ q.question_id }>
                        </form>
                    </div>
                {/each}
            </div>
        {/if}

        <div class="game-card" id="enemy-card">
            <div class="card-header">
                <img src={ enemyFoto } alt="couldn't load asset ..." draggable="false" class="card-img">
            </div>

            <div class="card-body">
                <h3 class="card-title">{ enemyName }</h3>

                <div class="card-info">
                    <span><b>sağlık</b> : <progress value={ enemyHealth } class="health-bar" id="enemy-health" max=750></progress> <span class="mini-text">{ enemyHealth }/750 hp</span></span>
                </div>
            </div>
        </div>

    </div>

    <div class="dialog-child-container">
        <div class="dummy-class">
                <div class="status-container">
                    <span class="fight-status">{@html rendMD(turnNotifier) }</span>
                    <em class="turn-status">sıra sende, ne yapmayı planlıyorsun?</em>
                </div>

                {#if !skillSelect}
                    <div class="decision-container">
                        <button class="decision-button" onclick={ attack }>SALDIR</button>
                        <button class="decision-button" onclick={ skillSet }>YETENEK KULLAN</button>
                        <button class="decision-button">SAVUN</button>
                        <button class="decision-button" onclick={ giveUp }>KAÇ</button>
                    </div>
                {:else}
                    <div class="decision-container">
                        {#each skills as skill}
                            <button class="decision-button" id={ skill.skill_id } onclick={ () => selectSkill(skill.skill_subject_id) }>{ skill.skill_name }</button>
                        {/each}
                    </div>
                {/if}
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

