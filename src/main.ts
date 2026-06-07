import Phaser from 'phaser';
import { GameCore } from './core/GameCore';

export class MainScene extends Phaser.Scene {
  private core = new GameCore();

  create() {
    this.add.text(100, 100, 'WaelGameCore - Exploration RPG', { fontSize: '24px' });
    console.log('Core initialisé:', this.core.toAgentJSON());
  }
}

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  scene: MainScene
};

new Phaser.Game(config);
