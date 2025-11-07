export class Table extends Phaser.Scene {

    constructor() {
        super('Table');

    }

    preload() {
        this.load.image('tableBackground', 'assets/Sketch table background.jpg');
    }

    create() {

        // add images
        const fridgeBackground = this.add.image(0, 0, 'tableBackground').setOrigin(0, 0);

        // set image sizes
        fridgeBackground.setDisplaySize(this.cameras.main.width, this.cameras.main.height);

        // pointer logic and events
        this.input.setDefaultCursor('url(assets/relaxed hand.png), auto');
        this.input.on('pointerdown', this.handlePointerDown, this);

        // handle pointer move
        this.input.on('pointermove', (pointer) => {
            if (pointer.y > 7 * this.cameras.main.height / 9) {
                this.input.setDefaultCursor(`url(assets/arrow.png), auto`);
            } else {
                this.input.setDefaultCursor(`url(assets/relaxed hand.png), auto`);
            }
        });
    }

    update() {

    }

    handlePointerDown(pointer) {
        if (pointer.y > this.cameras.main.height * 7 / 9) {
            this.scene.switch("Kitchen");

        }
    }

}