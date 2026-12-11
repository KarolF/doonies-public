import Phaser from "phaser";
import type { PhysicsScene } from "../scenes/PhysicsScene";
import { SoundPlayer } from "../model/SoundPlayer";
import { GameOverMediator } from "../view/GameOverMediator";
import { Utils } from "../utils/Utils";
import { ButtonManager } from "../model/ButtonManager";
import { UIRenderer } from "../model/UIRenderer";

export class ShotController {
  constructor(private readonly scene: PhysicsScene) {}

  bindInput(): void {
    const scene = this.scene;

    scene.input.on("pointerdown", this.onPointerDown, this);
    scene.input.on("pointerup", this.onPointerUp, this);
    scene.events.once("shutdown", this.dispose, this);
  }

  dispose(): void {
    const scene = this.scene;

    scene.input.off("pointerdown", this.onPointerDown, this);
    scene.input.off("pointerup", this.onPointerUp, this);
    scene.events.off("shutdown", this.dispose, this);
  }

  private onPointerUp() {
    SoundPlayer.getInstance().onUp();
    this.scene.wasPointerUp = true;
  }

  private onPointerDown() {
    const soundPlayer: SoundPlayer = SoundPlayer.getInstance();
    soundPlayer.onDown();
    //@ts-ignore
    const scene: PhysicsScene = this.scene;

    if (soundPlayer.wasMusicPlaying) {
      soundPlayer.onFocusResumeUnmute();
    }
    if (scene.isPaused) {
      scene.onResume();
      scene.isPaused = false;
      return;
    }

    if (
      GameOverMediator.getInstance().checkButtonsCollision(
        scene,
        scene.input.activePointer.x,
        scene.input.activePointer.y,
      )
    ) {
      return;
    }

    if (typeof scene.restartBtn != "undefined") {
      scene.gotoRestart();
      //@ts-ignore
      scene.restartBtn = undefined;
      return;
    }

    const locMX: number = Utils.getGlobalX(scene.playerBall.ballAnim, scene);
    const locMY: number = Utils.getGlobalY(scene.playerBall.ballAnim, scene);

    if (
      Phaser.Math.Distance.Between(
        scene.input.activePointer.x,
        scene.input.activePointer.y,
        locMX,
        locMY,
      ) > 80
    ) {
      console.log("pointerdown 2 miss");
      return;
    }
    console.log("pointerdown3");
    if (
      scene.playerBall &&
      ButtonManager.getInstance().tweenArr.length == 0 &&
      scene.playerBall.ballPhys &&
      !scene.playerBall.ballPhys.getData("started")
    ) {
      scene.mouseStartX = Utils.getGlobalX(scene.playerBall.ballAnim, scene);
      scene.mouseStartY = Utils.getGlobalY(scene.playerBall.ballAnim, scene);

      scene.joystickPartA.setAlpha(1);
      scene.joystickPartB.setAlpha(1);
      scene.joystickPartA.setPosition(
        scene.mouseStartX / scene.m_layer_basic.scale + scene.m_layer_basic.x, //Utils.getLocalX(scene.mouseStartX, scene),
        scene.mouseStartY / scene.m_layer_basic.scale + scene.m_layer_basic.y,
      );
      scene.joystickPartB.setPosition(
        scene.mouseStartX / scene.m_layer_basic.scale + scene.m_layer_basic.x, //Utils.getLocalX(scene.mouseStartX, scene),
        scene.mouseStartY / scene.m_layer_basic.scale + scene.m_layer_basic.y,
      );

      try {
        scene.playerBall.ballPhys.setVelocity(0, 0);
      } catch (e) {
        return;
      }
      UIRenderer.getInstance().createArrow(scene);
    }
  }

  public updateTutorialArrow() {
    const scene = this.scene;
    if (!scene.seenHTP && this.scene.htpStartTime > 0 && scene.mouseStartX == 0) {
      const sx: number = Utils.getGlobalX(scene.playerBall.ballShadow, scene);
      const sy: number = Utils.getGlobalY(scene.playerBall.ballShadow, scene);
      const ex: number = Utils.getGlobalX(scene.howToPlay, scene);
      const ey: number = Utils.getGlobalY(scene.howToPlay, scene);

      UIRenderer.getInstance().showArrow(scene, sx, sy, ex, ey);
    }
  }

  public updateShot() {
    let shotPower: number = 0.5;
    if (
      this.scene.wasPointerUp &&
      this.scene.mouseStartX !== 0 &&
      ButtonManager.getInstance().tweenArr.length == 0
    ) {
      //console.log("pointerup 1");
      this.scene.joystickPartA.setAlpha(0);
      this.scene.joystickPartB.setAlpha(0);

      if (this.scene.isPaused) {
        //this.scene.isPaused = false;
      } else if (
        GameOverMediator.getInstance().checkButtonsCollision(
          this.scene,
          this.scene.input.activePointer.x,
          this.scene.input.activePointer.y,
        )
      ) {
        //console.log("contains 2");
        for (let i = 0; i < this.scene.shotPointers.length; i++) {
          this.scene.shotPointers[i].destroy();
        }
        this.scene.shotPointers.length = 0;
        this.scene.mouseStartX = 0;
        this.scene.mouseStartY = 0;
      } else {
        //console.log("pointerup 2");
        if (!this.scene.seenHTP) {
          this.scene.seenHTP = true;
          this.scene.howToPlay.destroy();
          //WorkerBeeAPIService.getInstance().startLogAction();
        }
        this.scene.mouseEndX = this.scene.mouseStartX;
        this.scene.mouseEndY = this.scene.mouseStartY;
        this.scene.mouseStartX = this.scene.input.activePointer.worldX;
        this.scene.mouseStartY = this.scene.input.activePointer.worldY;

        SoundPlayer.getInstance().playSound("puck", { volume: 0.5 });
        SoundPlayer.getInstance().playSound("marbleroll", { volume: 0.5 });

        shotPower = Math.min(
          40 /
            Phaser.Math.Distance.Between(
              this.scene.mouseStartX,
              this.scene.mouseStartY,
              this.scene.mouseEndX,
              this.scene.mouseEndY,
            ),
          0.5,
        );

        this.scene.playerBall.ballPhys.setVelocityX(
          (this.scene.mouseEndX - this.scene.mouseStartX) * shotPower,
        );
        this.scene.playerBall.ballPhys.setVelocityY(
          (this.scene.mouseEndY - this.scene.mouseStartY) * shotPower,
        );
        this.scene.playerBall.dir = 0;

        //@ts-ignore
        const sprBody: any = this.scene.playerBall.ballPhys.body;
        let angle: number = Phaser.Math.Angle.Between(
          sprBody.positionPrev.x,
          sprBody.positionPrev.y,
          sprBody.position.x,
          sprBody.position.y,
        );

        angle = Phaser.Math.RadToDeg(angle) + 90;
        this.scene.playerBall.prevAngle = angle;

        //console.log('Left Button was released');

        for (let i = 0; i < this.scene.shotPointers.length; i++) {
          this.scene.shotPointers[i].destroy();
        }
        this.scene.shotPointers.length = 0;
        //console.log("set started");
        if (!this.scene.playerBall.ballPhys.getData("started")) {
          this.scene.playerBall.ballPhys.setData("started", true);
          this.scene.playerBall.ballPhys.setData("removeTime", 1);
          this.scene.mouseStartX = 0;
          this.scene.mouseEndX = 0;
        }
      }
    }

    if (this.scene.wasPointerUp) {
      this.scene.wasPointerUp = false;
    }
  }

  public updateAimPreview() {
    if (this.scene.seenHTP || this.scene.mouseStartX != 0) {
      UIRenderer.getInstance().showArrow(
        this.scene,
        this.scene.mouseStartX,
        this.scene.mouseStartY,
        this.scene.input.activePointer.worldX,
        this.scene.input.activePointer.worldY,
      );
    }
  }
}
