export class Renderer {
    constructor (canvas) {
        this.canvas = canvas;

        this.ctx = canvas.getContext('2d');

        // settings
        this.ctx.imageSmoothingEnabled = false;

        // data holders
        this.imgMap = new Map();
    }

    // this function creates promises & stores them in hashmaps
    async loadImage(url) {
        const imgPromise = new Promise((resolve, reject) => {
            const img = new Image();

            img.onload  = ()    => resolve(img);
            img.onerror = (err) => reject(err);

            img.src = url;
        });

		const imgObj = await imgPromise;

        this.imgMap.set(url, imgObj);

        return imgPromise;
    }

    // this function gets promises through imgMap and if promise exists does the process only once
    draw(url, x, y, width, height) {
        const imgObj = this.imgMap.get(url);

        if (!imgObj) { return; }

        this.ctx.drawImage(imgObj, x, y, width, height);
    }

    // clears the entire canvas
    clear() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
}