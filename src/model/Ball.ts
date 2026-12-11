import { PhysicsScene } from "../scenes/PhysicsScene";

export class Ball {
  ballPhys: Phaser.Physics.Matter.Sprite;
  ballAnim: Phaser.GameObjects.Sprite;
  ballSensor: Phaser.Physics.Matter.Sprite;
  ballShadow: Phaser.GameObjects.Sprite;
  dir: number = 0;
  angle: number = 0;
  prevAngle: number = 0;
  fallSpeed: number = 0;
  lastX: number = 0;
  lastY: number = 0;

  constructor(
    scene: PhysicsScene,
    x: number,
    y: number,
    key: string,
    frame: string,
    anim: string = "",
    shadow: string = "",
  ) {
    this.ballShadow = scene.make.sprite({
      x: x - scene.m_layer_cover22.x,
      y: y - scene.m_layer_cover22.y + 20,
      key: key,
      frame: shadow,
    });

    this.ballPhys = scene.matter.add.sprite(x, y, key, frame);
    this.ballPhys.setVisible(false);
    this.ballSensor = scene.matter.add.sprite(x, y, key, frame);
    this.ballSensor.setVisible(false);

    this.ballAnim = scene.make.sprite({
      x: x - scene.m_layer_cover22.x,
      y: y - scene.m_layer_cover22.y,
      key: key,
      frame: frame,
    });

    this.lastX = this.ballPhys.x;
    this.lastY = this.ballPhys.y;

    if (anim != "") {
      this.ballAnim.play(anim);
    }
  }
}
