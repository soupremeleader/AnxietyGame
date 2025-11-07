export class Kitchen extends Phaser.Scene {

    tasks;
    day;
    day_text;

    constructor() {
        super('Kitchen');
        this.tasks = {
            eat_done: 0,
            wash_done: 0,
            bed_done: 0
        }
        this.day = 0;
    }

    preload() {
        this.load.image('relaxedHandPointer', 'assets/relaxed hand.png');
        this.load.image('background', 'assets/Sketch background.jpg');
        this.load.image('fridge', 'assets/fridge.png');
        this.load.image('sink', 'assets/sink.png');
        this.load.image('table', 'assets/table.png');
        this.load.image('cutting_board_and_knife', 'assets/cutting board and knife.png')

        // to do board images
        this.load.image('todo_board', 'assets/TODO board.png')
        this.load.image('bed_done', 'assets/bed done.png');
        this.load.image('bed_to_do', 'assets/bed to do.png');
        this.load.image('eat_done', 'assets/eat done.png');
        this.load.image('eat_to_do', 'assets/eat to do.png');
        this.load.image('wash_done', 'assets/wash done.png');
        this.load.image('wash_to_do', 'assets/wash to do.png');
    }

    create() {

        this.input.manager.canvas.style.cursor = 'assets/relaxed hand.png, default';

        // add images
        const background = this.add.image(0, 0, 'background').setOrigin(0, 0);
        const fridge = this.add.image(10 * this.cameras.main.width / 13, 0, 'fridge').setOrigin(0, 0);
        const sink = this.add.image(7 * this.cameras.main.width / 13, 2.25 * this.cameras.main.height / 9, 'sink').setOrigin(0, 0);
        const table = this.add.image(0, 4.8 * this.cameras.main.height / 9, 'table').setOrigin(0, 0);
        const knifeBoard = this.add.image(4.8 * this.cameras.main.width / 13, 3.15 * this.cameras.main.height / 9, 'cutting_board_and_knife').setOrigin(0, 0);
        this.day_text = this.add.text(0, 0, `Day ${this.day}`, { font: "bold 36px georgia", fontSize: '36px', fill: 'black' }).setOrigin(0, 0);

        // add to do images
        const todoBoard = this.add.image(0.5 * this.cameras.main.width / 13, 0.75 * this.cameras.main.height / 9, 'todo_board').setOrigin(0, 0);
        let eatTodo = this.add.image(0.85 * this.cameras.main.width / 13, 1.9 * this.cameras.main.height / 9, 'eat_to_do').setOrigin(0, 0);
        let washTodo = this.add.image(0.8 * this.cameras.main.width / 13, 2.32 * this.cameras.main.height / 9, 'wash_to_do').setOrigin(0, 0);
        let bedTodo = this.add.image(0.87 * this.cameras.main.width / 13, 2.67 * this.cameras.main.height / 9, 'bed_to_do').setOrigin(0, 0);

        // set image sizes
        background.setDisplaySize(this.cameras.main.width, this.cameras.main.height);
        fridge.setDisplaySize(3 * this.cameras.main.width / 13, this.cameras.main.height);
        sink.setDisplaySize(1.8 * this.cameras.main.width / 13, 1.5 * this.cameras.main.height / 9);
        table.setDisplaySize(10 * this.cameras.main.width / 13, 4.2 * this.cameras.main.height / 9);
        knifeBoard.setDisplaySize(2 * this.cameras.main.width / 13, 0.75 * this.cameras.main.height / 9);

        // set to do image sizes
        todoBoard.setDisplaySize(3 * this.cameras.main.width / 13, 3.75 * this.cameras.main.height / 9);
        eatTodo.setDisplaySize(1.1 * this.cameras.main.width / 13, 0.3 * this.cameras.main.height / 9);
        washTodo.setDisplaySize(2 * this.cameras.main.width / 13, 0.33 * this.cameras.main.height / 9);
        bedTodo.setDisplaySize(2 * this.cameras.main.width / 13, 0.37 * this.cameras.main.height / 9);


        // add events
        this.switchSceneObject(fridge, 'Fridge');
        this.switchSceneObject(sink, 'Sink');
        this.switchSceneObject(table, 'Table');
        this.switchSceneObject(knifeBoard, "Cutting");

        eatTodo = this.setTodoAsDone(eatTodo, 'eat_done');
        washTodo = this.setTodoAsDone(washTodo, 'wash_done');
        bedTodo = this.setTodoAsDone(bedTodo, 'bed_done');
    }

    switchSceneObject(object, string) {
        object.setInteractive();
        object.on('pointerdown', (pointer) => {
            this.scene.switch(string);
        }, this);
    }

    setTodoAsDone(object, string) {
        object.setInteractive();
        object.on('pointerdown', () => {
            this.replaceImage(object, string)
        })
    }

    replaceImage(object, string) {
        let width = object.displayWidth;
            let height = object.displayHeight;
            let x = object.x;
            let y = object.y;
            object.destroy();
            object = this.add.image(x, y, string).setOrigin(0, 0);
            object.setDisplaySize(width, height);
            this.tasks[string] = 1;
            console.log(this.tasks);
            return object;
    }

    update() {
        if (this.tasks['eat_done'] === 1 && this.tasks['wash_done'] === 1 && this.tasks['bed_done'] === 1) {
            this.day += 1;
            this.day_text.setText(`Day ${this.day}`);
            this.tasks['eat_done'] = 0;
            this.tasks['wash_done'] = 0;
            this.tasks['bed_done'] = 0;
        }
    }
}
