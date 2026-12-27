export class EntityManager {
    constructor () {
        this.entityMap = new Map();
    }

    insertEntity (id, Entity) {
        this.entityMap.set(id, Entity);
    }

    getEntity (id) {
        const entity = this.entityMap.get(id);

        return entity;
    }

    spawnAllEntity (camera) {
        for (const entity of this.entityMap.values()) {
            entity.draw(camera);
        }
    }
}