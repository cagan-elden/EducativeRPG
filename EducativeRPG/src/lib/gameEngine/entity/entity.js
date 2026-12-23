export class entity {
    // root is a DOM object (canvas I mean)
    constructor (root) {
        this.root = root;
    }

    drawEntity (imgUrl) {
        const ctx = this.root.getContext('2d');
        const img = new Image();

        img.onload = () => {
            ctx.clearRect(130, 20, img.width, img.height);
            ctx.drawImage(img, 135, 85, 32, 32);
        }

        img.src = imgUrl;
    }
}