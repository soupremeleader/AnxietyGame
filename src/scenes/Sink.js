export class Sink extends Phaser.Scene {


    knifeOverSink = false;
    spongeOverSink = false;
    knife = null;

    constructor() {
        super('Sink');
    }

    preload() {
        this.load.image('sinkBackground', 'assets/Sketch sink background.jpg');
        this.load.image('knife', 'assets/knife.png');
        this.load.image('knifeInHand', 'assets/knife in hand.png')
        this.load.image('sponge', 'assets/sponge.png');
        this.load.image('spongeInHand', 'assets/sponge in hand.png')
    }

    create() {

        // add images
        const sinkBackground = this.add.image(0, 0, 'sinkBackground').setOrigin(0, 0);
        this.knife = this.add.image(10 * this.cameras.main.width / 13, 3.5 * this.cameras.main.height / 9, 'knife').setOrigin(0, 0);
        const sponge = this.add.image(1.75 * this.cameras.main.width / 13, 2.25 * this.cameras.main.height / 9, 'sponge').setOrigin(0, 0);

        // set image sizes
        sinkBackground.setDisplaySize(this.cameras.main.width, this.cameras.main.height);
        this.knife.setDisplaySize(2 * this.cameras.main.width / 13, 3.5 * this.cameras.main.height / 9);
        sponge.setDisplaySize(3 * this.cameras.main.width / 13, 1.8 * this.cameras.main.height / 9);

        // const graphics = this.add.graphics();
        // let point = new Phaser.Geom.Point(5.5 * this.cameras.main.width / 13, 5.5 * this.cameras.main.height / 9);

        const point = this.add.image(5.5 * this.cameras.main.width / 13, 5.5 * this.cameras.main.height / 9, 'knife').setOrigin(0, 0);
        point.setDisplaySize(5, 5);

        this.createDraggableObj(this.knife);
        this.createDraggableObj(sponge);


        // pointer logic and events
        this.input.on('pointerdown', this.handlePointerDown, this);
    }

    update() {
        // this.updateDraggableObject(this.knife, 'knifeInHand');

        // if (this.knifeOverSink && this.spongeOverSink) {

        // }

    }

    updateDraggableObject(object, texture) {
        object.on('dragstart', function (pointer) {

            object.setTexture(texture);

        });

        object.on('drag', (pointer, dragX, dragY) => {
            if (pointer.x >= 3.75 * this.cameras.main.width / 13
                && pointer.x <= 7.5 * this.cameras.main.width / 13
                && pointer.y >= 4.25 * this.cameras.main.height / 9
                && pointer.y <= 7.25 * this.cameras.main.height / 9
            ) {
                this.input.setDraggable(object, false);
                if (texture === "knifeInHand") {
                    this.knifeOverSink = true;

                    this.physics.moveTo(object, 5.5 * this.cameras.main.width / 13, 5.5 * this.cameras.main.height / 9, 30);
 
                    // if (Phaser.Math.Distance.Between(object.body.position.x, object.body.position.y, 5.5 * this.cameras.main.width / 13, 5.5 * this.cameras.main.height / 9) < 200) {
                    //     console.log("here");
                    //     object.body.stop();
                    //     object.setPosition(5.5 * this.cameras.main.width / 13, 5.5 * this.cameras.main.height / 9);
                    // }
                }
            }
            object.x = dragX;
            object.y = dragY;


        });
    }

    createDraggableObj(object) {
        object.setInteractive();
        this.input.setDraggable(object);
        this.physics.world.enableBody(object);

        object.on('dragstart', function (pointer) {

            object.setTexture(texture);

        });

        object.on('drag', (pointer, dragX, dragY) => {
            if (pointer.x >= 3.75 * this.cameras.main.width / 13
                && pointer.x <= 7.5 * this.cameras.main.width / 13
                && pointer.y >= 4.25 * this.cameras.main.height / 9
                && pointer.y <= 7.25 * this.cameras.main.height / 9
            ) {
                this.input.setDraggable(object, false);
                if (texture === "knifeInHand") {
                    this.knifeOverSink = true;

                    this.physics.moveTo(object, 5.5 * this.cameras.main.width / 13, 5.5 * this.cameras.main.height / 9, 30);

                    // console.log(object.body.position.x, 5.5 * this.cameras.main.width / 13);
                    // object.body.onCollide = (body) => {
                    //     console.log(body.position.x, 5.5 * this.cameras.main.width / 13, body.position.x === 5.5 * this.cameras.main.width / 13)
                    //     if (body.position.x === 5.5 * this.cameras.main.width / 13 && body.position.y === 5.5 * this.cameras.main.height / 9) {
                    //         this.object.body.stop();
                    //     }
                    // };
                } else if (texture === "spongeInHand") {
                    this.spongeOverSink = true;
                }
            }
            object.x = dragX;
            object.y = dragY;


        });
    }

    handlePointerDown(pointer) {
        if (pointer.y > this.cameras.main.height * 7 / 9) {
            this.scene.switch("Kitchen");

        }
    }
}