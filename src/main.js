import { Kitchen } from './scenes/Kitchen.js';
import { Fridge } from './scenes/Fridge.js';
import { Sink } from './scenes/Sink.js'
import { Table } from './scenes/Table.js'
import { Cutting } from './scenes/Cutting.js'

export const sizes = {
    width: 1280,
    height: 720
}
const config = {
    type: Phaser.AUTO,
    title: 'Overlord Rising',
    description: '',
    parent: 'game-container',
    width: sizes.width,
    height: sizes.height,
    backgroundColor: '#000000',
    pixelArt: false,
    physics: {
        default: 'arcade',
    },
    scene: [
        Sink,
        Kitchen,
        Fridge,
        Table,
        Cutting
    ],
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
}

new Phaser.Game(config);
            