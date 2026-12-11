import { CST } from "../CST";
import { GameObjects } from "phaser";
import { LevelFactory } from "../model/LevelFactory";
import { Ball } from "../model/Ball";
import { MovingObject } from "../model/MovingObject";
import { ButtonManager } from "../model/ButtonManager";
import { SoundPlayer } from "../model/SoundPlayer";
import { Utils } from "../utils/Utils";
import { GameStatsModel } from "../model/GameStatsModel";
import { GameOverMediator } from "../view/GameOverMediator";
import { UIManager } from "../model/UIManager";
import { ResizeManagerD } from "../model/ResizeManagerD";
import { BasicScene } from "./BasicScene";
import { ShotController } from "../controller/ShotController";

export class PhysicsScene extends BasicScene {
  public scoreText!: GameObjects.BitmapText;
  public expAnim!: Phaser.GameObjects.Sprite;
  public endScreenTryAgain!: Phaser.GameObjects.Sprite;
  public endScreenTrophy!: Phaser.GameObjects.Sprite;
  public endScreenTTween!: Phaser.Tweens.Tween;
  public endScreenRTween!: Phaser.Tweens.Tween;
  public firstFocusSkipped: boolean = false;

  public restartBtn!: GameObjects.Sprite;
  public unlockIcons: GameObjects.Sprite[] = [];
  public ballIcon!: GameObjects.Sprite;
  public unlockProgress: GameObjects.Sprite[] = [];

  public musicBtn!: Phaser.GameObjects.Sprite;
  public pauseBtn!: Phaser.GameObjects.Sprite;
  public buttonShapes: Phaser.Geom.Rectangle[] = [];
  public soundSwitchBtnShape!: Phaser.Geom.Rectangle;
  public pauseBtnShape!: Phaser.Geom.Rectangle;
  public pausedCurtain!: Phaser.GameObjects.Sprite;
  public pausedIcon!: Phaser.GameObjects.Sprite;

  public btnResume!: Phaser.GameObjects.Sprite;
  public particles!: GameObjects.Particles.ParticleEmitterManager;
  public emitter!: GameObjects.Particles.ParticleEmitter;

  public tweenHTP!: Phaser.Tweens.Tween;
  public howToPlay!: GameObjects.Sprite;
  public joystickPartA!: GameObjects.Sprite;
  public joystickPartB!: GameObjects.Sprite;
  public wasPointerUp: boolean = false;
  public gameStatsModel!: GameStatsModel;
  private shotController: ShotController;
  public leftBtn!: GameObjects.Sprite;
  public rightBtn!: GameObjects.Sprite;
  public rightBtnTween!: Phaser.Tweens.Tween;
  public maxShotPoints: number = 10;
  public lastC22: number = 0;
  public aimHere!: GameObjects.Sprite;
  public confettiParticles!: Phaser.GameObjects.Particles.ParticleEmitterManager;
  public confParticlesArr!: Phaser.GameObjects.Particles.ParticleEmitterManager[];
  public confEmittersArr!: Phaser.GameObjects.Particles.ParticleEmitter[];
  public htpStartTime: number = 0;
  public rotationIcon: Phaser.GameObjects.Image;
  public rotationBG: Phaser.GameObjects.Image;

  levelNum: number = 0;
  lastLevelType: number = 0;
  playerBall!: Ball;
  playerBallSkin!: Phaser.GameObjects.Sprite;
  sprite2!: Phaser.Physics.Matter.Sprite;
  keyboard!: { [index: string]: Phaser.Input.Keyboard.Key };
  balls!: Ball[];
  levels: number[] = [];
  shotPointers!: Phaser.Physics.Matter.Sprite[];
  targetHole!: Phaser.Physics.Matter.Sprite;
  targetHoleSkin!: Phaser.GameObjects.Sprite;

  constructor() {
    super(CST.SCENES.PHYSICS);
  }

  preload() {}

  create() {
    SoundPlayer.getInstance().currentScene = this;

    //@ts-ignore
    window.curSceneRef = this;
    this.gameStatsModel = GameStatsModel.getInstance();
    LevelFactory.getInstance().createPhysicsScene(this);

    ResizeManagerD.getInstance().resize2();

    //ResizeManagerC.getInstance().spacebar = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

    LevelFactory.getInstance().startPX = this.m_layer_cover22.x - this.bg1.width / 2 + 124;

    console.log("this.lastLevelType1: " + this.lastLevelType);
    //LevelFactory.getInstance().createLevel(Math.floor(Math.random()*15.9999)+1,this);
    this.levelNum++;

    if (this.levelNum > 1) {
      this.gameStatsModel.totalPoints += 1;
      this.gameStatsModel.currentScore += 1;
    } else {
      this.gameStatsModel.currentScore = 0;
    }
    this.lastLevelType = Math.max(1, this.lastLevelType);
    const lastEasyType: number = 3;

    if (this.levels.length == 0) {
      this.levels[0] = 24;
      this.levels[1] = 23;
      this.levels[2] = 22;

      for (let i = 3; i < 21; i++) {
        this.levels[i] = i;
      }
      Utils.shuffleArray(this.levels);
    }
    if (this.levelNum == 1) {
      this.lastLevelType = 2; //
    } else if (this.levelNum < 2)
      this.lastLevelType =
        1 +
        ((this.lastLevelType + Math.floor(Math.random() * (lastEasyType - 1.00001))) %
          lastEasyType);
    else {
      this.lastLevelType = this.levels.pop() as number;
      this.lastLevelType = Math.max(lastEasyType, this.lastLevelType);
    }

    console.log("this.lastLevelType2: " + this.lastLevelType);
    LevelFactory.getInstance().createLevel(this.lastLevelType, this);
    LevelFactory.getInstance().createFrame();

    if (!SoundPlayer.getInstance().isMusicPlaying) {
      this.musicBtn.anims.nextFrame();
    }

    this.scoreText.setText(String(this.levelNum - 1));

    this.matter.world.on(
      "collisionstart",
      function (event: any) {
        //@ts-ignore
        const locScene: PhysicsScene = this; // eslint-disable-line @typescript-eslint/no-this-alias
        if (!locScene.playerBall.ballPhys || !locScene.playerBall.ballPhys.body) {
          return;
        }
        //  Loop through all of the collision pairs
        const pairs = event.pairs;

        for (let i = 0; i < pairs.length; i++) {
          //@ts-ignore
          if (
            locScene.playerBall.ballPhys.body == pairs[i].bodyA ||
            locScene.playerBall.ballPhys.body == pairs[i].bodyB
          ) {
            //console.log("collision ball ");

            if (locScene.game.getTime() - locScene.playerBall.ballPhys.getData("collTime") < 50) {
              //console.log("crush damage1");
              if (locScene.playerBall.ballPhys.getData("crushDamage") > 0) {
                locScene.playerBall.ballPhys.setData(
                  "crushDamage",
                  locScene.playerBall.ballPhys.getData("crushDamage") + 1,
                );
              } else {
                locScene.playerBall.ballPhys.setData("crushDamage", 1);
              }
            } else {
              SoundPlayer.getInstance().playSound(
                "marble_hit" + String(Math.floor(Math.random() * 2.999) + 1) + "",
              );
            }
            locScene.playerBall.ballPhys.setData("collTime", locScene.game.getTime());
          }

          if (pairs[i].bodyA.gameObject && pairs[i].bodyB.gameObject) {
            if (
              (pairs[i].bodyA.gameObject.getData("isEnemy") &&
                locScene.playerBall.ballPhys.body == pairs[i].bodyB) ||
              (pairs[i].bodyB.gameObject.getData("isEnemy") &&
                locScene.playerBall.ballPhys.body == pairs[i].bodyA)
            ) {
              locScene.playerBall.ballPhys.setData("crushDamage", 50);
              SoundPlayer.getInstance().playSound("saw_single");
            }
          }
        }
      },
      this,
    );

    //@ts-ignore
    this.matter.world.setBounds(-300, -200, 2 * 1200, 2 * 2000).disableGravity();

    //this.matter.world.setBounds(-300, -200, 2*1200,2*2000)
    this.balls = [];

    this.playerBall.ballPhys.data.set("animNum", this.balls.length);
    this.balls.push(this.playerBall);

    this.playerBall.ballPhys.active = true;
    this.shotController = new ShotController(this);
    this.shotController.bindInput();

    if (!SoundPlayer.getInstance().focusListenersAdded) this.initOnFocus();
  }

  update(time: number, delta: number) {
    //delta 16.666 @ 60fps
    const levelFactory: LevelFactory = LevelFactory.getInstance();
    //@ts-ignore
    if (typeof window.game != "undefined") {
      ResizeManagerD.getInstance().resize2();
    }

    this.shotController.updateTutorialArrow();
    if (this.isPaused || this.isRotationPaused) {
      return;
    }

    if (!this.playerBall || !this.playerBall.ballPhys || !this.playerBall.ballPhys.body) {
      return;
    }

    if (this.playerBall && ButtonManager.getInstance().tweenArr.length > 0) {
      if (this.matter.world.enabled) this.matter.world.pause();
      return;
    } else {
      if (!this.matter.world.enabled) this.matter.world.resume();
    }

    if (levelFactory.movingObstacles.length > 0) {
      for (let i = 0; i < levelFactory.movingObstacles.length; i++) {
        const mo: MovingObject = levelFactory.movingObstacles[i];

        let dist: number = 0;
        if (mo.circleMove) {
          if (mo.radiant == -1) {
            mo.radiant = Phaser.Math.Distance.Between(
              mo.cMoveX,
              mo.cMoveY,
              mo.objPhys.x,
              mo.objPhys.y,
            );
            dist = mo.radiant;
            if (!mo.objPhys.getData("isEnemy")) mo.angle = mo.objPhys.angle;
            mo.objPhys.setStatic(false);
            mo.objPhys.setPosition(
              mo.cMoveX - dist * Math.sin(Phaser.Math.DEG_TO_RAD * (90 + mo.objPhys.angle)),
              mo.cMoveY + dist * Math.cos(Phaser.Math.DEG_TO_RAD * (90 + mo.objPhys.angle)),
            );
          } else {
            //dist*Math.cos(Phaser.Math.DEG_TO_RAD*(90+mo.objAnim.angle))*0.1);
            dist = mo.radiant;
            mo.objPhys.setStatic(false);
            if (!mo.objPhys.getData("isEnemy")) mo.objPhys.setAngle(mo.angle);
            mo.angle = mo.angle - delta * mo.speed;
            mo.destX = mo.cMoveX - dist * Math.sin(Phaser.Math.DEG_TO_RAD * (90 + mo.angle));
            mo.destY = mo.cMoveY + dist * Math.cos(Phaser.Math.DEG_TO_RAD * (90 + mo.angle));
            mo.objPhys.setVelocity(
              (mo.destX - mo.objPhys.x) * 0.2,
              (mo.destY - mo.objPhys.y) * 0.2,
            );
            //mo.objAnim.setVelocity(1,1);
          }

          //mo.objAnim.setPosition(
          //    mo.cMoveX - dist*Math.sin(Phaser.Math.DEG_TO_RAD*(90+mo.objAnim.angle)),
          //    mo.cMoveY + dist*Math.cos(Phaser.Math.DEG_TO_RAD*(90+mo.objAnim.angle)));
        } else {
          if (mo.fixedX) {
            mo.objPhys.setVelocity(0, mo.speed);
            mo.objPhys.setPosition(mo.startX, mo.objPhys.y);
          }
          if (mo.fixedY) {
            mo.objPhys.setVelocity(mo.speed, 0);
            mo.objPhys.setPosition(mo.objPhys.x, mo.startY);
          }
          //mo.objAnim.setPosition(mo.objAnim.x+mo.speed*delta,mo.objAnim.y);

          if (mo.fixedY) {
            if (mo.speed > 0) {
              if (mo.objPhys.x > 800 + levelFactory.startPX) {
                mo.objPhys.setPosition(-100 + (mo.objPhys.x - 800), mo.objPhys.y);
              }
            } else {
              if (mo.objPhys.x < -100 + levelFactory.startPX) {
                mo.objPhys.setPosition(mo.objPhys.x + 800 + 100, mo.objPhys.y);
              }
            }
          }

          if (mo.fixedX) {
            if (mo.speed > 0) {
              if (mo.objPhys.y > 1100) {
                mo.objPhys.setPosition(mo.objPhys.x, -100 + (mo.objPhys.y - 1100));
              }
            } else {
              if (mo.objPhys.y < -100) {
                mo.objPhys.setPosition(mo.objPhys.x, 1100 - (mo.objPhys.y + 100));
              }
            }
          }
          //@ts-ignore
          if (
            //@ts-ignore
            Math.abs(mo.angularVelocity - mo.objPhys.body.angularVelocity) > 0.001
          ) {
            //console.log(mo.objPhys);
            mo.objPhys.setAngularVelocity(mo.angularVelocity);
            //mo.objPhys.setVelocity(0,0);
            //mo.objPhys.setStatic(true);
          }
        }

        mo.objShadow.setPosition(
          mo.objShadow.x + mo.objPhys.x - mo.lastX,
          mo.objShadow.y + mo.objPhys.y - mo.lastY,
        );

        //mo.objShadow.setPosition(mo.objPhys.x-this.m_layer_cover22.x,mo.objPhys.y-this.m_layer_cover22.y+20);
        //console.log("mo2 x:" + String(mo.objShadow.x)+" y: "+String(mo.objShadow.y));
        mo.objShadow.setAngle(mo.objPhys.angle);

        mo.objSkin.setPosition(
          mo.objSkin.x + mo.objPhys.x - mo.lastX,
          mo.objSkin.y + mo.objPhys.y - mo.lastY,
        );
        //mo.objSkin.setPosition(mo.objPhys.x-this.m_layer_cover22.x,mo.objPhys.y-this.m_layer_cover22.y+20);
        //console.log("mo3 x:" + String(mo.objSkin.x)+" y: "+String(mo.objSkin.y));
        if (!mo.objPhys.getData("isEnemy")) mo.objSkin.setAngle(mo.objPhys.angle);

        mo.lastX = mo.objPhys.x;
        mo.lastY = mo.objPhys.y;
      }
    }

    if (
      Phaser.Math.Distance.Between(
        0,
        0,
        this.playerBall.ballPhys.body.velocity.x,
        this.playerBall.ballPhys.body.velocity.y,
      ) < 0.2
    ) {
      this.playerBall.ballPhys.setVelocity(
        this.playerBall.ballPhys.body.velocity.x * 0.5,
        this.playerBall.ballPhys.body.velocity.y * 0.5,
      );
    }

    if (
      Phaser.Math.Distance.Between(
        0,
        0,
        this.playerBall.ballPhys.body.velocity.x,
        this.playerBall.ballPhys.body.velocity.y,
      ) < 0.05
    ) {
      const disth = Phaser.Math.Distance.Between(
        this.playerBall.ballPhys.x,
        this.playerBall.ballPhys.y,
        this.targetHole.x,
        this.targetHole.y,
      );
      //console.log("set to remove 1 ");
      if (this.playerBall.ballPhys.getData("started") && disth > 80) {
        this.playerBall.ballPhys.setData(
          "removeTime",
          this.playerBall.ballPhys.getData("removeTime") + 1,
        );

        if (this.playerBall.ballPhys.getData("removeTime") > 10) {
          this.playerBall.ballPhys.setData("toRemove", true);
          this.levelNum = 0;
          if (!this.expAnim) {
            this.expAnim = this.make.sprite({
              x: this.playerBall.ballAnim.x,
              y: this.playerBall.ballAnim.y,
              key: "balls",
              frame: "KulaZoltaBams_F0011",
            });

            this.m_layer_cover22.add(this.expAnim);
            SoundPlayer.getInstance().playSound("glasssmash");
            SoundPlayer.getInstance().stopSound("marbleroll");
            this.expAnim.play("bams");
            //@ts-ignore
            this.expAnim.anims.timeScale = 2;
            //@ts-ignore
            this.expAnim.anims.stopAfterRepeat(0);
            console.log("on destroy complete added 1");
            this.expAnim.on(Phaser.Animations.Events.ANIMATION_STOP, this.onDestroyComplete, this);
            //this.expAnim.on("animationstop", this.onDestroyComplete, this);
          }
        }
      }
    }

    if (this.playerBall.ballPhys.getData("crushDamage") > 5) {
      this.playerBall.ballPhys.setData("toRemove", true);
      this.levelNum = 0;
    }

    //if((this.game.getTime()-this.input.activePointer.upTime<2*delta) &&
    /*if(this.input.keyboard.keys){
            this.showGameOver();
            return;
        }*/
    this.shotController.updateShot();
    this.shotController.updateAimPreview();

    const dist = Phaser.Math.Distance.Between(
      this.playerBall.ballPhys.x,
      this.playerBall.ballPhys.y,
      this.targetHole.x,
      this.targetHole.y,
    );

    if (dist < 80) {
      const dx = this.targetHole.x - this.playerBall.ballPhys.x;
      const dy = this.targetHole.y - this.playerBall.ballPhys.y;

      if (dist < 5) {
        if (
          Math.abs(this.playerBall.ballPhys.body.velocity.x) +
            Math.abs(this.playerBall.ballPhys.body.velocity.y) >
          0
        ) {
          SoundPlayer.getInstance().playSound("swoosh");
          SoundPlayer.getInstance().stopSound("marbleroll");
          this.playStarsAnim();
          UIManager.getInstance().createParticles(this, true, 800);
        }
        this.playerBall.ballPhys.setVelocity(0, 0);
        this.playerBall.ballPhys.setPosition(this.targetHole.x, this.targetHole.y);
        //console.log("set to remove");
        this.playerBall.fallSpeed += delta;
        if (this.playerBall.fallSpeed > 200)
          this.playerBall.ballAnim.setAlpha(
            this.playerBall.ballAnim.alpha - this.playerBall.fallSpeed / 5000,
          );

        this.playerBall.ballAnim.setScale(
          this.playerBall.ballAnim.scaleX - this.playerBall.fallSpeed / 300000,
        );
        this.playerBall.ballPhys.alpha = 0;
        if (this.playerBall.fallSpeed > 900) {
          this.playerBall.ballPhys.setData("toRemove", true);
        }
      } else {
        this.playerBall.ballPhys.setVelocity(
          (this.playerBall.ballPhys.body.velocity.x * 1.1 * Math.abs(dist)) / 80,
          (this.playerBall.ballPhys.body.velocity.y * 1.1 * Math.abs(dist)) / 80,
        );
        this.playerBall.ballPhys.applyForce(
          new Phaser.Math.Vector2(0.00005 * delta * dx, 0.00005 * delta * dy),
        );
      }
    }

    let itemsRemoved: number = 0;

    for (let i = 0; i < this.balls.length; i++) {
      const ball: Ball = this.balls[i];
      const ballPhys: Phaser.Physics.Matter.Sprite = this.balls[i].ballPhys;
      const sprAnim: Phaser.GameObjects.Sprite = this.balls[i].ballAnim;
      const sprSensor: Phaser.GameObjects.Sprite = this.balls[i].ballSensor;
      const shadowAnim: Phaser.GameObjects.Sprite = this.balls[i].ballShadow;
      const sprBody: any = ballPhys.body;
      //let vlength:number = Phaser.Math.Distance.Between(0,0,spr.body.velocity.x,spr.body.velocity.y);
      const vlength: number = Phaser.Math.Distance.Between(
        sprBody.positionPrev.x,
        sprBody.positionPrev.y,
        sprBody.position.x,
        sprBody.position.y,
      );

      sprAnim.anims.timeScale = 0;
      //sprAnim.anims.setTimeScale(0);
      sprAnim.anims.resume();
      if (sprAnim.getData("toRemove")) {
        sprAnim.setVisible(false);
        shadowAnim.setVisible(false);
        ballPhys.setVisible(false);
      }

      const frameDist: number = Phaser.Math.Distance.Between(
        sprBody.position.x,
        sprBody.position.y,
        ballPhys.data.get("lastFramePosX"),
        ballPhys.data.get("lastFramePosY"),
      );

      if (frameDist > 2) {
        ballPhys.data.set("lastFramePosX", sprBody.position.x);
        ballPhys.data.set("lastFramePosY", sprBody.position.y);

        let framenum: number = 0;
        if (ball.dir == 1)
          framenum = sprAnim.anims.currentFrame.index + sprAnim.anims.currentAnim.frames.length - 2;
        else framenum = sprAnim.anims.currentFrame.index;
        framenum = framenum % sprAnim.anims.currentAnim.frames.length;
        sprAnim.anims.setCurrentFrame(sprAnim.anims.currentAnim.frames[framenum]);
        sprAnim.anims.pause();
        SoundPlayer.getInstance().setRate(
          "marbleroll",
          Math.max(0.25, Math.min(0.9, frameDist / 5)),
        );
      }
      if (vlength > 0.001) {
        let angle: number = Phaser.Math.Angle.Between(
          sprBody.positionPrev.x,
          sprBody.positionPrev.y,
          sprBody.position.x,
          sprBody.position.y,
        );
        angle = Phaser.Math.RadToDeg(angle) + 90;
        if (Math.abs(ball.prevAngle - angle) > 90) {
          ball.dir = (ball.dir + 1) % 2;
        }
        sprAnim.setAngle(angle + 180 * ball.dir);
        ball.prevAngle = angle;
      }
      sprAnim.setPosition(sprAnim.x + ballPhys.x - ball.lastX, sprAnim.y + ballPhys.y - ball.lastY);

      shadowAnim.setPosition(
        shadowAnim.x + ballPhys.x - ball.lastX,
        shadowAnim.y + ballPhys.y - ball.lastY,
      );

      ball.lastX = ballPhys.x;
      ball.lastY = ballPhys.y;
      sprSensor.setPosition(ballPhys.x, ballPhys.y);

      if (ballPhys.getData("toRemove")) {
        if (ballPhys.getData("crushDamage") > 5) {
          if (!this.expAnim) {
            this.expAnim = this.make.sprite({
              x: sprAnim.x,
              y: sprAnim.y,
              key: "balls",
              frame: "KulaZoltaBams_F0011",
            });

            this.m_layer_cover22.add(this.expAnim);
            SoundPlayer.getInstance().playSound("glasssmash");
            SoundPlayer.getInstance().stopSound("marbleroll");
            this.expAnim.play("bams");
            //@ts-ignore
            this.expAnim.anims.timeScale = 2;
            //@ts-ignore
            this.expAnim.anims.stopAfterRepeat(0);
            //this.expAnim.on("animationcomplete", this.onDestroyComplete, this);
            console.log("on destroy complete added 2");
            //this.expAnim.on("animationstop", this.onDestroyComplete, this);
            this.expAnim.on(Phaser.Animations.Events.ANIMATION_STOP, this.onDestroyComplete, this);
            //this.expAnim.on(Phaser.Animations.Events.ANIMATION_REPEAT, this.onDestroyComplete, this);
          }

          sprAnim.setVisible(false);
        }
        sprAnim.setVisible(false);
        shadowAnim.setVisible(false);
        ballPhys.setVisible(false);
        this.balls.splice(i, 1);
        sprAnim.destroy();
        sprSensor.destroy();
        shadowAnim.destroy();
        ballPhys.destroy();
        i--;
        itemsRemoved++;
      }
    }

    if (!this.expAnim && itemsRemoved > 0) {
      this.showGameOver();
    }
  }

  playStarsAnim(posx: number = -1, posy: number = -1): any {
    if (posx == -1) {
      posx = Utils.getGlobalX(this.targetHoleSkin, this);
      posy = Utils.getGlobalY(this.targetHoleSkin, this);
    } else {
      posx = Utils.getGlobalX(posx, this);
      posy = Utils.getGlobalY(posy, this);
    }

    this.particles = this.add.particles("balls", "Star");

    this.emitter = this.particles.createEmitter({
      speed: { min: 150, max: 300 },
      alpha: { start: 1, end: 0.5 },
      scale: 0.3,
      accelerationY: -800,
      lifespan: { min: 300, max: 500 },
      blendMode: "NORMAL",
      frequency: 8100,
      gravityY: 2000,
      quantity: 20,
      maxParticles: 100,
      x: posx,
      y: posy,
      on: false,
    });
    if (!this.confParticlesArr) {
      this.confParticlesArr = [];
      this.confEmittersArr = [];
    } else {
      if (this.confParticlesArr.length > 20) {
        console.log("cont children num: " + this.m_layer_cover22.length);
        for (const particles of this.confParticlesArr) {
          particles.destroy();
        }
        for (const emitter of this.confEmittersArr) {
          emitter.remove();
        }
        this.confParticlesArr = [];
        this.confEmittersArr = [];
      }
    }
    this.confParticlesArr.push(this.particles);
    this.confEmittersArr.push(this.emitter);
    this.particles.emitParticleAt(posx, posy);
  }

  gotoRestart() {
    this.gameStatsModel.lastUnlockedShownNum = this.gameStatsModel.lastUnlockedNum;
    this.restartBtn.anims.previousFrame();
    GameOverMediator.getInstance().cleanGameOverScreen(this);
    ButtonManager.getInstance().clearTweens();
    this.game.scene.stop(CST.SCENES.MENU);
    ButtonManager.getInstance().clearTweens();
    this.game.scene.start(CST.SCENES.PHYSICS);
    //WorkerBeeAPIService.getInstance().startLogAction();
  }

  showGameOver() {
    //console.log("icon name:"+ GameStatsModel.getInstance().getUnlockedBallIcon(GameStatsModel.getInstance().lastUnlockedNum));
    console.log("show game over ");
    if (this.levelNum > 0) {
      ButtonManager.getInstance().clearTweens();
      this.game.scene.stop(CST.SCENES.MENU);
      ButtonManager.getInstance().clearTweens();
      this.game.scene.start(CST.SCENES.PHYSICS);
      return;
    }
    GameOverMediator.getInstance().createGameOverScreen(this);
  }

  onDestroyComplete(): any {
    //console.log("onDestroyComplete "+String(animation) + " " + String(frame));
    console.log("onDestroyComplete ");
    this.expAnim.destroy();
    //@ts-ignore
    this.expAnim = undefined;
    this.showGameOver();
  }

  pauseAfterRotation() {
    console.log("pauseAfterRotation");

    if (this.matter.world.enabled) {
      this.isRotationPaused = true;
      this.matter.world.pause();
    }
  }

  resumeAfterRotation() {
    console.log("resumeAfterRotation");
    this.isRotationPaused = false;
    if (!(this.playerBall && ButtonManager.getInstance().tweenArr.length > 0)) {
      this.matter.world.resume();
      SoundPlayer.getInstance().setVolume("marbleroll", 0.5);
    }
  }

  onResume() {
    //console.log("onresume");
    if (this.isPaused) {
      if (SoundPlayer.getInstance().wasMusicPlaying) {
        SoundPlayer.getInstance().onFocusResumeUnmute();
      }
      this.btnResume.destroy();
      this.pausedCurtain.destroy();
      this.pausedIcon.destroy();
      if (!(this.playerBall && ButtonManager.getInstance().tweenArr.length > 0)) {
        this.matter.world.resume();
        SoundPlayer.getInstance().setVolume("marbleroll", 0.5);
      }
    }
  }

  gotoPause() {
    console.log("gotopause");
    let pauseEnabled: boolean = true;
    if (this.endScreenTryAgain && this.endScreenTryAgain.parentContainer) {
      pauseEnabled = false;
      //this.isPaused = true;
    }

    if (pauseEnabled && !this.isPaused) {
      this.pauseBtnShape = this.pauseBtn.getBounds();
      this.pausedCurtain = this.make.sprite({
        x: 0,
        y: 0,
        key: "balls",
        frame: "PausedCurtain",
      });
      this.pausedCurtain.setScale(this.bg1.height / this.pausedCurtain.height); //.setSize(scene.bg1.width,scene.bg1.height);
      this.pausedCurtain.setAlpha(0.7);
      this.m_layer_cover22Top.add(this.pausedCurtain);

      this.pausedIcon = this.make.sprite({
        x: 0,
        y: -180,
        key: "balls",
        frame: "PausedIcon",
      });
      this.m_layer_cover22Top.add(this.pausedIcon);

      this.btnResume = this.make
        .sprite({
          x: 80,
          y: 250,
          key: "balls",
          frame: "Tap_0002",
        })
        .play("btnPlay");
      this.m_layer_cover22Top.add(this.btnResume);
      this.isPaused = true;
      this.matter.world.pause();
      //SoundPlayer.getInstance().setVolume("marbleroll",0);
    }
  }
}
