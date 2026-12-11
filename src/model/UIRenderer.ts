import { PhysicsScene } from "../scenes/PhysicsScene";

export class UIRenderer {
  public static instance: UIRenderer;

  public scene!: PhysicsScene;

  constructor() {
    // do something construct...
  }
  static getInstance(): UIRenderer {
    if (typeof UIRenderer.instance == "undefined") {
      UIRenderer.instance = new UIRenderer();
      // ... any one time initialization goes here ...
    }
    return UIRenderer.instance;
  }

  createArrow(scene: PhysicsScene) {
    if (scene.shotPointers.length == 0) {
      for (let i = 0; i < scene.maxShotPoints; i++) {
        const shotPointer = scene.make.sprite({
          x: scene.mouseStartX + 50 * i,
          y: scene.mouseStartY,
          key: "balls",
          frame: "GameUI_Point",
        });
        shotPointer.setScale(0.5);
        scene.m_layer_cover22Top.add(shotPointer);
        //@ts-ignore
        scene.shotPointers.push(shotPointer);
      }

      const shotPointer = scene.make.sprite({
        x: scene.mouseStartX + 50 * scene.maxShotPoints,
        y: scene.mouseStartY,
        key: "balls",
        frame: "GameUI_Strzalka",
      });
      shotPointer.setScale(0.5);
      scene.m_layer_cover22Top.add(shotPointer);
      //@ts-ignore
      scene.shotPointers.push(shotPointer);
    }
  }

  showArrow(
    scene: PhysicsScene,
    mouseStartX: number,
    mouseStartY: number,
    mouseEndX: number,
    mouseEndY: number,
  ) {
    const ptsDistPar: number = 30;
    const ptsNumPar: number = 10;

    if (scene.shotPointers.length > 0) {
      const mouseAngle = Phaser.Math.Angle.Between(mouseEndX, mouseEndY, mouseStartX, mouseStartY);

      scene.joystickPartB.setPosition(
        scene.joystickPartA.x, //Utils.getLocalX(scene.mouseStartX, scene),
        scene.joystickPartA.y,
      );

      const power: number = Phaser.Math.Distance.Between(
        mouseStartX,
        mouseStartY,
        mouseEndX,
        mouseEndY,
      );
      scene.joystickPartB.x -= Math.min(60, power) * Math.cos(mouseAngle);
      scene.joystickPartB.y -= Math.min(60, power) * Math.sin(mouseAngle);

      for (let i = 0; i < scene.shotPointers.length - 1; i++) {
        //mouseAngle = (mouseAngle+180)%360;
        scene.shotPointers[i].setPosition(
          scene.playerBall.ballAnim.x + ptsDistPar * (i + 1.5) * Math.cos(mouseAngle),
          scene.playerBall.ballAnim.y + ptsDistPar * (i + 1.5) * Math.sin(mouseAngle),
        );

        if (
          Phaser.Math.Distance.Between(mouseStartX, mouseStartY, mouseEndX, mouseEndY) >=
          (i * ptsNumPar) / 1
        ) {
          scene.shotPointers[i].setVisible(true);
          scene.shotPointers[i].setAngle(mouseAngle);
          scene.shotPointers[scene.shotPointers.length - 1].setPosition(
            scene.playerBall.ballAnim.x + ptsDistPar * (i + 2.5) * Math.cos(mouseAngle),
            scene.playerBall.ballAnim.y + ptsDistPar * (i + 2.5) * Math.sin(mouseAngle),
          );
        } else {
          scene.shotPointers[i].setVisible(false);
        }
        scene.shotPointers[scene.shotPointers.length - 1].setVisible(true);
        scene.shotPointers[scene.shotPointers.length - 1].setAngle(
          (mouseAngle / Math.PI) * 180 + 90,
        );
      }
    }
  }
}
