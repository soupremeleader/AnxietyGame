export class Sink extends Phaser.Scene {

    constructor() {
        super('Sink');
    }

    preload() {
        this.load.image('sinkBackground', 'assets/Sketch sink background.jpg');
    }

    create() {

        // add images
        const fridgeBackground = this.add.image(0, 0, 'sinkBackground').setOrigin(0, 0);

        // set image sizes
        fridgeBackground.setDisplaySize(this.cameras.main.width, this.cameras.main.height);

        // pointer logic and events
        this.input.on('pointerdown', this.handlePointerDown, this);
    }

    update() {

    }

    handlePointerDown(pointer) {
        if (pointer.y > this.cameras.main.height * 7 / 9) {
            this.scene.switch("Kitchen");

        }
    }
}