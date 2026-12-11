import { PhysicsScene } from "../scenes/PhysicsScene";
import { LevelFactory } from "./LevelFactory";
import { ButtonManager } from "./ButtonManager";

export class MovingObject {
  objPhys!: Phaser.Physics.Matter.Sprite;
  objShadow!: Phaser.GameObjects.Sprite;
  objSkin!: Phaser.GameObjects.Sprite;
  angle: number = 0;
  speed: number = 0;
  angularVelocity: number = 0;
  circleMove: boolean = false;
  cMoveX: number = 0;
  cMoveY: number = 0;
  destX: number = 0;
  destY: number = 0;
  radiant: number = -1;
  startX: number = 0;
  startY: number = 0;
  fixedX: boolean = false;
  fixedY: boolean = false;
  lastX: number = 0;
  lastY: number = 0;

  constructor(
    scene: PhysicsScene,
    x: number,
    y: number,
    key: string,
    frame: string,
    data: any,
    anim: string = "",
    shadow: string = "",
  ) {
    //console.log("mo x:" + String(x)+" y: "+String(y));
    this.objShadow = scene.make.sprite({
      x: x - scene.m_layer_cover22.x,
      y: y + 20 - scene.m_layer_cover22.y,
      key: key,
      frame: shadow,
    });

    data.frictionAir = 900;
    this.startX = x;
    this.startY = y;
    this.lastX = x;
    this.lastY = y;
    scene.m_layer_cover22.add(this.objShadow);

    this.objSkin = scene.make.sprite({
      x: x - scene.m_layer_cover22.x,
      y: y - scene.m_layer_cover22.y,
      key: "balls",
      frame: frame,
    });

    scene.m_layer_cover22.add(this.objSkin);

    if (data.shape == "circle" && frame != "Jabzo") {
      this.objPhys = scene.matter.add.sprite(x, y, key, frame);
      this.objPhys.setBody(
        {
          type: data.shape,
          radius: data.radius,
        },
        {},
      );
      this.objPhys.setData("isEnemy", true);
      this.objPhys.setCollisionCategory(LevelFactory.getInstance().cat1);
      this.objPhys.setCollidesWith(LevelFactory.getInstance().cat3);
    } else {
      this.objPhys = scene.matter.add.sprite(x, y, key, frame, data);
    }

    this.objPhys.setData("skin", this.objSkin);

    //LevelFactory.getInstance().debugObstacles.push(this.objPhys);

    this.objPhys.setFrictionAir(0.0005);
    this.objPhys.setDensity(1000000);
    this.objPhys.setCollisionCategory(LevelFactory.getInstance().cat2);
    this.objPhys.setVisible(false);

    if (anim != "") {
      this.objPhys.play(anim);
    }
    if (this.objShadow.x > 0) {
      ButtonManager.getInstance().setupTween(
        this.objShadow,
        scene,
        this.objShadow.x - 500,
        this.objShadow.y,
        600,
      );
      ButtonManager.getInstance().setupTween(
        this.objSkin,
        scene,
        this.objSkin.x - 500,
        this.objSkin.y,
        600,
      );
    } else {
      ButtonManager.getInstance().setupTween(
        this.objShadow,
        scene,
        this.objShadow.x + 500,
        this.objShadow.y,
        600,
      );
      ButtonManager.getInstance().setupTween(
        this.objSkin,
        scene,
        this.objSkin.x + 500,
        this.objSkin.y,
        600,
      );
    }
  }

  public scale(scx: number, scy: number) {
    this.objPhys.setScale(scx, scy);
    this.objShadow.setScale(scx, scy);
    this.objSkin.setScale(scx, scy);
  }

  public setAngle(angle: number) {
    this.objPhys.setAngle(angle);
    this.objShadow.setAngle(angle);
    this.objSkin.setAngle(angle);
    this.angle = angle;
  }

  public destroy() {
    this.objPhys.destroy();
    this.objShadow.destroy();
    this.objSkin.destroy();
  }
}
