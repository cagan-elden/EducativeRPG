export class SceneManager {
    constructor(player) {
        this.sceneMap    = new Map();
        this.activeScene = null;

        this.player = player;
    }

    // inserts scenes to sceneMap
    insertScene(id, scene) {
        this.sceneMap.set(id, scene);
    }

    async loadScene(id, playerX, playerY) {
        const scene = this.sceneMap.get(id);

        this.activeScene = scene;
        this.activeScene.init();

        this.player.setPosition(playerX, playerY);
    }
}