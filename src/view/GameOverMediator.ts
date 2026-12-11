import { PhysicsScene } from "../scenes/PhysicsScene";
import { ButtonManager } from "../model/ButtonManager";
import { GameStatsModel } from "../model/GameStatsModel";
import { LevelFactory } from "../model/LevelFactory";
import { MenuScene } from "../scenes/MenuScene";
import { ResizeManagerD } from "../model/ResizeManagerD";

export class GameOverMediator {
  private static instance: GameOverMediator;
  public lastProgressShown: number = 0;
  public static scaleDeltaY: number = 0;

  constructor() {}

  public static getInstance(): GameOverMediator {
    if (!GameOverMediator.instance) {
      GameOverMediator.instance = new GameOverMediator();
    }
    return GameOverMediator.instance;
  }

  public cleanGameOverScreen(scene: PhysicsScene) {
    console.log("cleanGameOverScreen");
    if (scene.endScreenTTween) scene.endScreenTTween.remove();
    if (scene.endScreenTrophy) scene.endScreenTrophy.destroy();
    if (scene.endScreenTryAgain) scene.endScreenTryAgain.destroy();
    if (scene.endScreenTryAgain)
      for (const icon of scene.unlockIcons) {
        icon.destroy();
      }
    scene.unlockIcons.length = 0;

    for (const icon of scene.unlockProgress) {
      icon.destroy();
    }
    scene.unlockProgress.length = 0;

    if (scene.ballIcon) scene.ballIcon.destroy();

    if (scene.restartBtn) scene.restartBtn.destroy();
  }

  public createGameOverScreen(scene: PhysicsScene) {
    console.log("save score: " + String(scene.gameStatsModel.currentScore));
    const gsm: GameStatsModel = GameStatsModel.getInstance();

    GameOverMediator.scaleDeltaY = 0;
    if (ResizeManagerD.FITMODE) {
      GameOverMediator.scaleDeltaY = 512;
    } else {
      GameOverMediator.scaleDeltaY = 400 - scene.m_layer_cover22.y;
    }
    if (MenuScene.saveSoundScoreMode) {
      window.localStorage.setItem(
        gsm.DOONIES_TOTALPOINTS,
        String(scene.gameStatsModel.totalPoints),
      );
      window.localStorage.setItem(
        gsm.DOONIES_BALLSELECTED,
        String(scene.gameStatsModel.currentBallSelected),
      );
    }

    console.log("save highscore 1");
    if (gsm.currentScore > gsm.loadedData.highscore) {
      console.log("save highscore 2");
      gsm.loadedData.highscore = gsm.currentScore;

      if (MenuScene.saveSoundScoreMode) {
        window.localStorage.setItem(gsm.DOONIES_HIGHSCORE, String(gsm.loadedData.highscore));
      }

      scene.endScreenTrophy = scene.make.sprite({
        x: 0,
        y: -600 + GameOverMediator.scaleDeltaY,
        key: "balls",
        frame: "HighscoreIconBigOne",
      });
      scene.m_layer_cover22.add(scene.endScreenTrophy);
      scene.endScreenTTween = scene.add.tween({
        repeat: -1,
        loop: true,
        targets: scene.endScreenTrophy,
        scaleX: 1.2,
        scaleY: 1.2,
        yoyo: true,
        duration: 500,
        ease: "Sine",
      });
      ButtonManager.getInstance().setupTween(scene.endScreenTrophy, scene, 0, 500, 400);
    }

    gsm.lastUnlockedShownNum = gsm.lastUnlockedNum;
    scene.gameStatsModel.currentBallSelected = gsm.lastUnlockedShownNum;

    scene.endScreenTryAgain = scene.make.sprite({
      x: 0,
      y: -400 + GameOverMediator.scaleDeltaY,
      key: "balls",
      frame: "Restart",
    });

    scene.endScreenTryAgain.setScale(0.6);
    scene.endScreenRTween = scene.add.tween({
      repeat: -1,
      loop: true,
      targets: scene.endScreenTryAgain,
      angle: -45,
      yoyo: true,
      duration: 1000,
      ease: "Sine",
    });

    scene.m_layer_cover22.add(scene.endScreenTryAgain);
    ButtonManager.getInstance().setupTween(scene.endScreenTryAgain, scene, 0, -800, 700);
    const ballsToUnlock: number = 7 - scene.gameStatsModel.lastUnlockedNum;
    console.log("lun: " + scene.gameStatsModel.lastUnlockedNum);
    if (scene.gameStatsModel.lastUnlockedShownNum < 7) {
      for (let i: number = 1; i < 2 + Math.min(3, ballsToUnlock); i++) {
        let frame: string;
        if (i != 1) {
          frame = "UnknownDunia";
        } else {
          frame = scene.gameStatsModel.getUnlockedBallIcon(
            scene.gameStatsModel.lastUnlockedShownNum,
          );
        }
        if (
          scene.gameStatsModel.lastUnlockedNum < 6 ||
          (scene.gameStatsModel.lastUnlockedNum == 6 && i < 4)
        ) {
          const icon: any = scene.make.sprite({
            x: -500 / 4 + (500 / 4) * (i - 1),
            y: 110 + GameOverMediator.scaleDeltaY,
            key: "balls",
            frame: frame,
          });

          if (i != 2) icon.setScale(0.8);

          scene.m_layer_cover22Top.add(icon);

          scene.unlockIcons.push(icon);
        }
      }

      //GameStatsModel.getInstance().refreshLastUnlockedNum();
      const lastProgress: number = gsm.getCurrentBallProgress(
        scene.gameStatsModel.lastTotalPointsShowed,
      );
      const ballProgress: number = gsm.getCurrentBallProgress(scene.gameStatsModel.totalPoints);
      console.log("ball progress: " + ballProgress);

      for (let i: number = 0; i < Math.floor(64 * Math.min(1, ballProgress)); i++) {
        if (i != 63) ButtonManager.getInstance().onStartCallback = this.onProgressStart;
        else ButtonManager.getInstance().onStartCallback = this.onLastProgressStart;
        const progressIcon = scene.make.sprite({
          x: 0 + 63 * Math.cos(Phaser.Math.DEG_TO_RAD * ((360 / 64) * i + 270)),
          y:
            110 +
            63 * Math.sin(Phaser.Math.DEG_TO_RAD * ((360 / 64) * i + 270)) +
            GameOverMediator.scaleDeltaY,
          key: "balls",
          frame: "ProgressPart",
        });

        progressIcon.setAngle((360 / 64) * i + 270);
        if (i > Math.floor(64 * lastProgress)) {
          progressIcon.setAlpha(0);

          ButtonManager.getInstance().setupAlphaTween(
            progressIcon,
            scene,
            1,
            100,
            1000 + (i - Math.floor(64 * lastProgress)) * 100,
          );
        }
        scene.m_layer_cover22Top.add(progressIcon);
        scene.unlockProgress.push(progressIcon);
      }
    }

    scene.gameStatsModel.lastTotalPointsShowed = scene.gameStatsModel.totalPoints;
    //WorkerBeeAPIService.getInstance().sendScoreAction(scene.gameStatsModel.currentScore)
    //@ts-ignore
    ButtonManager.getInstance().onStartCallback = undefined;

    scene.restartBtn = scene.make
      .sprite({
        x: 0,
        y: 300 + GameOverMediator.scaleDeltaY,
        key: "balls",
        frame: "Btn_Play_Normal_Blue",
      })
      .play("btnPlay");
    scene.m_layer_cover22.add(scene.restartBtn);
    //scene.restartBtn.anims.pause();

    ButtonManager.getInstance().setupTween(scene.restartBtn, scene, 0, -800, 500);

    ButtonManager.getInstance().setupButton(scene.restartBtn);
    gsm.refreshLastUnlockedNum();

    //this.endScreenTryAgain.setPosition(this.endScreenTryAgain.x-this.endScreenTryAgain.width/2);
  }

  public onProgressStart() {}

  public onLastProgressStart(tween: Phaser.Tweens.Tween) {
    const scene: PhysicsScene = LevelFactory.getInstance().scene;
    const gom: GameOverMediator = GameOverMediator.getInstance();
    console.log("onLastProgressStart");
    console.log(tween);
    if (scene.unlockProgress.length > 0) {
      GameStatsModel.getInstance().lastUnlockedShownNum++;
      const iconName: string = GameStatsModel.getInstance().getUnlockedBallIcon(
        GameStatsModel.getInstance().lastUnlockedShownNum,
      );

      console.log("onLastProgressStart: " + iconName);
      console.log("lusn: " + GameStatsModel.getInstance().lastUnlockedShownNum);

      scene.ballIcon = scene.make.sprite({
        x: 0,
        y: 110 + GameOverMediator.scaleDeltaY,
        key: "balls",
        frame: iconName,
      });

      scene.ballIcon.setScale(1);

      scene.m_layer_cover22Top.add(scene.ballIcon);

      gom.lastProgressShown += 1;
      for (const picon of scene.unlockProgress) {
        picon.destroy();
      }
      scene.unlockProgress.length = 0;

      scene.unlockIcons[0].destroy();
      scene.unlockIcons.shift();
      scene.unlockIcons[0].destroy();
      scene.unlockIcons[0] = scene.ballIcon;
      scene.ballIcon.setScale(0.8);
      if (scene.unlockIcons.length >= 2) {
        scene.unlockIcons[1].setScale(1);
      }

      if (scene.gameStatsModel.lastUnlockedShownNum < 6) {
        const icon: any = scene.make.sprite({
          x: -500 / 4 + (500 / 4) * 4,
          y: 110 + GameOverMediator.scaleDeltaY,
          key: "balls",
          frame: "UnknownDunia",
        });
        icon.setScale(0.8);
        scene.m_layer_cover22Top.add(icon);
        scene.unlockIcons.push(icon);
      }

      if (scene.gameStatsModel.lastUnlockedShownNum < 8) {
        //console.log(scene.unlockIcons);
        for (let i: number = 0; i < scene.unlockIcons.length; i++) {
          const sprite: Phaser.GameObjects.Sprite = scene.unlockIcons[i];
          scene.add.tween({
            targets: sprite,
            x: sprite.x - 125,
            y: sprite.y,
            duration: 500,
            ease: "Cubic",
          });
        }
      }
      //@ts-ignore
      //LevelFactory.getInstance().scene.playStarsAnim(tween.targets[0].x,tween.targets[0].y);

      if (scene.gameStatsModel.lastUnlockedShownNum < 8) {
        const ballProgress: number = GameStatsModel.getInstance().getCurrentBallProgress(
          scene.gameStatsModel.totalPoints,
        );
        //console.log(gom.onProgressStart);
        if (ballProgress > 0) {
          for (let i: number = 0; i < Math.floor(64 * Math.min(1, ballProgress)); i++) {
            if (i != 63) ButtonManager.getInstance().onStartCallback = gom.onProgressStart;
            else ButtonManager.getInstance().onStartCallback = gom.onLastProgressStart;
            const progressIcon = scene.make.sprite({
              x: 0 + 63 * Math.cos(Phaser.Math.DEG_TO_RAD * ((360 / 64) * i + 270)),
              y:
                110 +
                63 * Math.sin(Phaser.Math.DEG_TO_RAD * ((360 / 64) * i + 270)) +
                GameOverMediator.scaleDeltaY,
              key: "balls",
              frame: "ProgressPart",
            });

            progressIcon.setAngle((360 / 64) * i + 270);
            progressIcon.setAlpha(0);

            ButtonManager.getInstance().setupAlphaTween(
              progressIcon,
              scene,
              1,
              100,
              1000 + i * 100,
            );

            scene.m_layer_cover22Top.add(progressIcon);
            scene.unlockProgress.push(progressIcon);
          }
        }
      }
      //@ts-ignore
      ButtonManager.getInstance().onStartCallback = undefined;
    }
  }

  public checkButtonsCollision(scene: PhysicsScene, posX: number, posY: number): boolean {
    let retVar: boolean = false;
    for (const shape of scene.buttonShapes) {
      retVar = retVar || shape.contains(posX, posY);
    }
    if (retVar) {
      console.log("checkButtonsCollision true");
      console.log(scene.buttonShapes);
    }
    return retVar;
  }
}
