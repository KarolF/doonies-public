import { Physics } from "phaser";
import { PhysicsScene } from "../scenes/PhysicsScene";
import { MovingObject } from "./MovingObject";
import { ButtonManager } from "./ButtonManager";
import { SoundPlayer } from "./SoundPlayer";
import { Utils } from "../utils/Utils";
import { MenuScene } from "../scenes/MenuScene";
import { GameStatsModel } from "./GameStatsModel";
import { UIRenderer } from "./UIRenderer";

import { ResizeManagerD } from "./ResizeManagerD";
import { LevelLayoutBuilder } from "./LevelLayoutBuilder";

export class LevelFactory {
  public static instance: LevelFactory;

  public scene!: PhysicsScene;
  public shapes: any;
  public debugObstacles: Phaser.GameObjects.GameObject[] = [];
  public movingObstacles: MovingObject[] = [];
  public staticObstacles: MovingObject[] = [];
  public movingObstacle!: MovingObject;
  public cat1: number = -1;
  public cat2: number = -1;
  public cat3: number = -1;

  public frame1!: Phaser.Physics.Matter.Image;
  public frame2!: Phaser.Physics.Matter.Image;
  public frame3!: Phaser.Physics.Matter.Image;
  public frame4!: Phaser.Physics.Matter.Image;
  public hardModeLevel: number = 15;
  public startPX!: number;
  public globalScaleX: number = 1;
  public globalScaleY: number = 960 / 1024;
  public deltaY: number = 0;

  constructor() {
    // do something construct...
  }
  static getInstance(): LevelFactory {
    if (typeof LevelFactory.instance == "undefined") {
      LevelFactory.instance = new LevelFactory();
      // ... any one time initialization goes here ...
    }
    return LevelFactory.instance;
  }

  public onHTPTweenComplete() {
    console.log("onHTPTweenComplete");
    const scene = LevelFactory.getInstance().scene;
    scene.howToPlay.setPosition(scene.targetHoleSkin.x, scene.targetHoleSkin.y);
    LevelFactory.getInstance().scene.tweenHTP.remove();

    scene.tweenHTP = scene.add.tween({
      targets: scene.howToPlay,
      x: scene.playerBall.ballAnim.x,
      y: scene.playerBall.ballAnim.y,
      duration: 1000,
      ease: "Cubic",
      onComplete: this.onHTPTweenComplete,
    });
  }

  createPhysicsScene(scene: PhysicsScene) {
    console.log("createPhysicsScene");
    SoundPlayer.getInstance().currentScene = scene;

    SoundPlayer.getInstance().musicStarted = true;
    this.scene = scene;
    scene.mouseStartX = 0;
    scene.shotPointers = [];

    scene.matter.world.setBounds(-1300, -1200, 3 * 1200, 3 * 2000).disableGravity();

    LevelFactory.getInstance().cleanLevel();

    scene.initContainers();
    ResizeManagerD.getInstance().resize2();

    if (this.cat1 == -1) {
      this.cat1 = scene.matter.world.nextCategory();
      this.cat2 = scene.matter.world.nextCategory();
      this.cat3 = scene.matter.world.nextCategory();
    }

    scene.bg1 = scene.make.image({ x: 0, y: 0, key: "PaperBG.png" }, false);
    scene.bg2 = scene.make.image({ x: 850, y: 0, key: "PaperBG.png" }, false);
    scene.bg3 = scene.make.image({ x: -850, y: 0, key: "PaperBG.png" }, false);

    scene.bg1.active = true;
    scene.bg2.active = true;
    scene.bg3.active = true;

    scene.m_layer_cover22.add(scene.bg1);
    scene.m_layer_cover22Top.add(scene.bg2);
    scene.m_layer_cover22Top.add(scene.bg3);

    //@ts-ignore
    window.game = scene.game;

    //@ts-ignore
    scene.game.curSceneRef = scene;
    //@ts-ignore

    window.game.canvas.getBoundingClientRect();
    //fit

    console.log("bg1 y: " + scene.bg1.y);
    console.log("scene.m_layer_cover22Top y: " + scene.m_layer_cover22Top.y);
    console.log("scene.m_layer_basic y: " + scene.m_layer_basic.y);
  }

  createUI(scene: PhysicsScene) {
    //@ts-ignore
    scene.scoreText = scene.make.bitmapText(
      {
        x: 0,
        y: -460,
        font: "obelixpro",
        text: "0",
        size: 63,
        //@ts-ignore
        align: 0,
        add: false,
      },
      false,
    );
    console.log(scene.scoreText);
    scene.m_layer_cover22Top.add(scene.scoreText);

    scene.pauseBtn = scene.make
      .sprite({ x: 150, y: -440, key: "balls", frame: "Btn_Pause" })
      .play("pauseBtnAnim");
    scene.m_layer_cover22Top.add(scene.pauseBtn);
    scene.pauseBtn.anims.pause();

    if (!SoundPlayer.getInstance().isMusicPlaying) {
      scene.pauseBtn.anims.nextFrame();
    }

    scene.pauseBtnShape = scene.pauseBtn.getBounds();
    scene.buttonShapes.push(scene.pauseBtnShape);
    scene.pauseBtn.setInteractive();

    scene.pauseBtn.on("pointerup", () => {
      console.log("pause button clicked");
      scene.gotoPause();
    });

    scene.musicBtn = scene.make
      .sprite({ x: 250, y: -440, key: "balls", frame: "MusicOff" })
      .play("soundBtnAnim");
    scene.m_layer_cover22Top.add(scene.musicBtn);
    scene.musicBtn.anims.pause();

    if (!SoundPlayer.getInstance().isMusicPlaying) {
      scene.musicBtn.anims.nextFrame();
    }

    scene.soundSwitchBtnShape = scene.musicBtn.getBounds();
    scene.buttonShapes.push(scene.soundSwitchBtnShape);

    scene.musicBtn.setInteractive();
    scene.musicBtn.on("pointerup", () => {
      scene.soundSwitchBtnShape = scene.musicBtn.getBounds();
      //console.log("toggle sound");
      //console.log(scene.soundSwitchBtnShape);
      //console.log("x: " + scene.input.activePointer.x + ", y:" +scene.input.activePointer.y);

      /*if(scene.soundSwitchBtnShape.contains(scene.input.activePointer.x, 
                scene.input.activePointer.y)){
                    console.log("shape contains pointer");
                }*/
      const soundPlayer: SoundPlayer = SoundPlayer.getInstance();

      soundPlayer.setSoundEnabled(!soundPlayer.isMusicPlaying);
      if (!soundPlayer.isMusicPlaying) scene.sound.stopAll();
      else {
        soundPlayer.playSound("dooniesmusic", { volume: 0.5 });
        if (
          typeof scene != "undefined" &&
          typeof scene.playerBall != "undefined" &&
          typeof scene.playerBall.ballPhys != "undefined" &&
          typeof scene.playerBall.ballPhys.body != "undefined" &&
          typeof scene.playerBall.ballPhys.body.velocity != "undefined"
        ) {
          //console.log("unmute veloc: " +scene.playerBall.ballPhys.body.velocity.x);
          if (
            Math.abs(scene.playerBall.ballPhys.body.velocity.x) +
              Math.abs(scene.playerBall.ballPhys.body.velocity.y) >
            0
          ) {
            soundPlayer.playSound("marbleroll", { volume: 0.5 });
          }
        }
      }

      soundPlayer.playSound("puck", { volume: 0.5 });
      if (soundPlayer.isMusicPlaying) scene.musicBtn.anims.previousFrame();
      else scene.musicBtn.anims.nextFrame();
    });
  }

  createBackground(levelNum: number, scene: PhysicsScene) {
    let nextY: number = 0;
    let nextX: number = 0;
    const imgArr: string[] = [
      "Monkey",
      "MadScientist",
      "Krolik",
      "Marchewki",
      "Sepy",
      "Slimak",
      "KingKong",
      "Rakieta",
      "Samolot2",
      "Upior",
      "Samolot1",
    ];
    Utils.shuffleArray(imgArr);
    for (let i: number = 0; i < 6; i++) {
      let bgScale = 0.5 + Math.random() * 0.25;
      let bgx = this.startPX + 100 + Math.random() * 400;

      const imgName = imgArr.pop();
      if (imgName == "Krolik" || imgName == "KingKong" || imgName == "MadScientist") {
        bgScale = 0.4 + Math.random() * 0.15;
      }

      if (nextX != 0) {
        bgx = this.startPX + nextX;
        nextX = -1;
        bgScale = 0.5;
      }

      const bgSprite1 = scene.make.sprite({
        x: bgx - scene.m_layer_cover22.x,
        y: 100 - scene.m_layer_cover22.y + nextY,
        key: "balls",
        frame: imgName,
      });

      bgScale *= 0.9;
      bgSprite1.setScale(bgScale, bgScale);
      bgSprite1.alpha = 0;
      bgSprite1.setAngle(-15 + Math.random() * 30);

      scene.m_layer_cover22.add(bgSprite1);
      if (nextX == -1) {
        nextX = 0;
        nextY = bgSprite1.y + bgSprite1.height / 2 + 0 + scene.m_layer_cover22.y;
      } else {
        if (bgSprite1.width < 400) {
          if (bgx < this.startPX + 300) {
            bgSprite1.x = this.startPX + 100 + Math.random() * 50 - scene.m_layer_cover22.x;
            nextX = 400;
          } else {
            bgSprite1.x = this.startPX + 350 + Math.random() * 100 - scene.m_layer_cover22.x;
            nextX = 100;
          }
          i--;
        } else {
          nextX = 0;
          nextY = bgSprite1.y + bgSprite1.height / 2 - 20 + scene.m_layer_cover22.y;
        }
      }
      ButtonManager.getInstance().setupAlphaTween(bgSprite1, scene, 0.6, 900);
    }
  }

  createLine(startX: number, startY: number, endX: number, endY: number) {
    const minLineY: number = -300;
    //if(ResizeManagerC.FITMODE && (startY==endY)){
    //startX-=600;
    //minLineY= -1000
    //}
    const dist: number = Phaser.Math.Distance.Between(startX, startY, endX, endY);
    const dx: number = (endX - startX) / dist;
    const dy: number = (endY - startY) / dist;
    let ivis: number = 0;
    for (let i: number = 0; i < 25; i++) {
      if (
        startX - this.scene.m_layer_cover22.x + i * dx * 80 > minLineY &&
        startX - this.scene.m_layer_cover22.x + i * dx * 80 < 700 &&
        startY - this.scene.m_layer_cover22.y + i * dy * 80 < 1100 &&
        startY - this.scene.m_layer_cover22.y + i * dy * 80 > -600
      ) {
        const skinSprite = this.scene.make.sprite({
          x: startX - this.scene.m_layer_cover22.x + i * dx * 80,
          y: startY - this.scene.m_layer_cover22.y + i * dy * 80,
          key: "balls",
          frame: "ElementLiniPoKtorejCosJezdzi",
        });
        this.scene.m_layer_cover22.add(skinSprite);
        skinSprite.alpha = 0;
        skinSprite.setAngle(
          (180 * Phaser.Math.Angle.Between(startX, startY, endX, endY)) / Math.PI,
        );
        ButtonManager.getInstance().setupAlphaTween(skinSprite, this.scene, 1, 500, ivis * 20);
        ivis = ivis + 1;
      }
    }
  }

  createCircle(startX: number, startY: number, radius: number) {
    for (let i: number = 0; i < 15; i++) {
      const skinSprite = this.scene.make.sprite({
        x: startX - this.scene.m_layer_cover22.x + Math.cos((2 * Math.PI * i) / 15) * radius,
        y: startY - this.scene.m_layer_cover22.y + Math.sin((2 * Math.PI * i) / 15) * radius,
        key: "balls",
        frame: "ElementLiniPoKtorejCosJezdzi",
      });
      skinSprite.setAngle((360 * i) / 15 + 90);
      this.scene.m_layer_cover22.add(skinSprite);
      skinSprite.alpha = 0;
      ButtonManager.getInstance().setupAlphaTween(skinSprite, this.scene, 1, 500, i * 20);
    }
  }

  createSharpener(
    x: number,
    y: number,
    angle: number,
    scaleX: number,
    scaleY: number,
  ): Physics.Matter.Sprite {
    return this.createShadowSprite(
      "Obstacle_Sharpener",
      "ObstacleShadow_Sharpener",
      { shape: this.shapes.Obstacle_Sharpener },
      x,
      y,
      angle,
      scaleX,
      scaleY,
      true,
    );
  }

  createBlackCrayon(
    x: number,
    y: number,
    angle: number,
    scaleX: number,
    scaleY: number,
  ): Physics.Matter.Sprite {
    return this.createShadowSprite(
      "Obstacle_BlackCrayon",
      "ObstacleShadow_BlackCrayon",
      { shape: this.shapes.Obstacle_BlackCrayon },
      x,
      y,
      angle,
      scaleX,
      scaleY,
      true,
    );
  }

  createPen(
    x: number,
    y: number,
    angle: number,
    scaleX: number,
    scaleY: number,
  ): Physics.Matter.Sprite {
    return this.createShadowSprite(
      "Obstacle_Dlugopis",
      "ObstacleShadow_Dlugopis",
      { shape: this.shapes.Obstacle_Pen },
      x,
      y,
      angle,
      scaleX,
      scaleY,
      true,
    );
  }

  createPencil(
    x: number,
    y: number,
    angle: number,
    scaleX: number,
    scaleY: number,
  ): Physics.Matter.Sprite {
    return this.createShadowSprite(
      "Obstacle_Pencil",
      "ObstacleShadow_Pencil",
      { shape: this.shapes.Obstacle_Pencil },
      x,
      y,
      angle,
      scaleX,
      scaleY,
      true,
    );
  }

  createCap(
    x: number,
    y: number,
    angle: number,
    scaleX: number,
    scaleY: number,
  ): Physics.Matter.Sprite {
    return this.createShadowSprite(
      "Kapsel",
      "Kapsel_Cien",
      { shape: "circle", radius: 50 },
      x,
      y,
      angle,
      scaleX,
      scaleY,
      true,
    );
  }

  createPin(
    x: number,
    y: number,
    angle: number,
    scaleX: number,
    scaleY: number,
  ): Physics.Matter.Sprite {
    return this.createShadowSprite("Pinezka", "", undefined, x, y, angle, scaleX, scaleY, true);
  }

  createRotatingEraser(posX: number, posY: number, speed: number = NaN) {
    let mspeed = (0.04 + 0.08 * Math.random()) * (0.5 + Math.min(0.5, this.scene.levelNum / 15));
    if (Math.random() < 0.5) {
      mspeed = -mspeed;
    }
    mspeed = speed;

    this.movingObstacle = new MovingObject(
      this.scene,
      posX,
      posY,
      "balls",
      "Eraser",
      { shape: this.shapes.Obstacle_Eraser },
      "",
      "EraserShadow",
    );
    this.movingObstacle.speed = 0;
    this.movingObstacle.startY = this.movingObstacle.objPhys.y;
    this.movingObstacle.startX = this.movingObstacle.objPhys.x;
    this.movingObstacle.objPhys.setStatic(false);
    this.movingObstacle.scale(0.9, 0.9);
    this.movingObstacle.setAngle(90);
    this.movingObstacle.angularVelocity = mspeed;
    //@ts-ignore

    const j1: Phaser.Physics.Matter.Sprite = this.scene.matter.add.sprite(
      posX,
      posY,
      "balls",
      "Eraser",
    );
    //j1.setScale(0.0001,0.0001);
    j1.setCircle(1);
    //LevelFactory.getInstance().debugObstacles.push(j1);

    j1.setFrictionAir(0.0005);
    j1.setDensity(1000000);
    j1.setCollidesWith(0);
    j1.setVisible(false);
    j1.setStatic(true);

    //@ts-ignore
    this.scene.matter.add.joint(
      //@ts-ignore
      j1.body,
      this.movingObstacle.objPhys.body,
      0,
      0.999,
    );

    this.movingObstacle.objPhys.setAngularVelocity(this.movingObstacle.angularVelocity);
    this.movingObstacles.push(this.movingObstacle);

    const Obstacle_Pinezka = this.createShadowSprite(
      "Pinezka",
      "",
      undefined,
      posX - 10,
      posY - 10,
      -43.390087,
      0.8,
      0.8,
      true,
    );
    Obstacle_Pinezka.setCollidesWith(0);
  }

  createShadowSprite(
    spriteName: string,
    shadowName: string,
    shape: any | undefined,
    x: number,
    y: number,
    angle: number,
    scaleX: number,
    scaleY: number,
    setStatic: boolean = true,
  ): Physics.Matter.Sprite {
    if (shadowName != "") {
      const shadow1 = this.scene.make.sprite({
        x: x - this.scene.m_layer_cover22.x,
        y: y - this.scene.m_layer_cover22.y + 20,
        key: "balls",
        frame: shadowName,
      });
      shadow1.setScale(scaleX, scaleY);
      if (spriteName == "Jabzo") {
        shadow1.setScale(scaleX * 1.7, scaleY * 1.7);
      }

      shadow1.setAngle(angle);
      this.scene.m_layer_cover22.add(shadow1);
      for (let si = 0; si < 7; si++) {
        this.scene.children.moveDown(shadow1);
      }

      if (shadow1.x > 0) {
        ButtonManager.getInstance().setupTween(
          shadow1,
          this.scene,
          shadow1.x - 500,
          shadow1.y,
          600,
        );
      } else {
        ButtonManager.getInstance().setupTween(
          shadow1,
          this.scene,
          shadow1.x + 500,
          shadow1.y,
          600,
        );
      }
    }

    let spriteM!: Physics.Matter.Sprite;
    if (shape && shape.shape == "circle") {
      spriteM = this.scene.matter.add.sprite(x, y, "balls", spriteName);
      spriteM.setBody({ type: shape.shape, radius: shape.radius }, {});
      spriteM.setData("isEnemy", true);
      spriteM.setCollisionCategory(this.cat1);
    } else {
      spriteM = this.scene.matter.add.sprite(x, y, "balls", spriteName, shape);
    }

    spriteM.setScale(scaleX, scaleY);
    spriteM.setAngle(angle);
    spriteM.setStatic(setStatic);
    spriteM.setVisible(false);

    const skinSprite = this.scene.make.sprite({
      x: x - this.scene.m_layer_cover22.x,
      y: y - this.scene.m_layer_cover22.y,
      key: "balls",
      frame: spriteName,
    });
    if (shape && shape.shape == "circle") {
      spriteM.setData("isEnemy", true);
    }
    skinSprite.setScale(scaleX, scaleY);
    skinSprite.setAngle(angle);

    spriteM.setData("skin", skinSprite);

    this.scene.m_layer_cover22.add(skinSprite);

    if (skinSprite.x > 0) {
      ButtonManager.getInstance().setupTween(
        skinSprite,
        this.scene,
        skinSprite.x - 500,
        skinSprite.y,
        600,
      );
    } else {
      ButtonManager.getInstance().setupTween(
        skinSprite,
        this.scene,
        skinSprite.x + 500,
        skinSprite.y,
        600,
      );
    }

    return spriteM;
  }

  initCircleMove(movingObstacle: MovingObject, cx: number, cy: number) {
    movingObstacle.circleMove = true;
    movingObstacle.cMoveX = cx;
    movingObstacle.cMoveY = cy;
  }

  initMovingObstacle(
    movingObstacle: MovingObject,
    fixedY: boolean,
    isStatic: boolean,
    speed: number = NaN,
    startY: number = NaN,
    angle: number = NaN,
    velocityX: number = NaN,
    velocityY: number = NaN,
  ) {
    movingObstacle.speed = speed;
    movingObstacle.fixedY = fixedY;
    movingObstacle.startY = startY;
    movingObstacle.objPhys.setStatic(isStatic);
    movingObstacle.setAngle(angle);
    movingObstacle.objPhys.setVelocity(velocityX, velocityY);
    this.movingObstacles.push(movingObstacle);
  }

  createShapes() {
    this.shapes = {
      Obstacle_Pencil: {
        type: "fromPhysicsEditor",
        label: "op",
        isStatic: false,
        density: 0.1,
        restitution: 0.1,
        friction: 0.1,
        frictionAir: 0.01,
        frictionStatic: 0.5,
        collisionFilter: {
          group: 0,
          category: this.cat1,
          mask: 255,
        },
        fixtures: [
          {
            label: "op-fixture",
            isSensor: false,
            vertices: [
              [
                { x: 30, y: 0 },
                { x: 60, y: 104 },
                { x: 60, y: 828 },
                { x: 32, y: 836 },
                { x: 12, y: 836 },
                { x: 2, y: 828 },
                { x: 0, y: 104 },
              ],
            ],
          },
        ],
      },

      Obstacle_BlackCrayon: {
        type: "fromPhysicsEditor",
        label: "obc",
        isStatic: false,
        density: 0.1,
        restitution: 0.1,
        friction: 0.1,
        frictionAir: 0.01,
        frictionStatic: 0.5,
        collisionFilter: {
          group: 0,
          category: this.cat1,
          mask: 255,
        },
        fixtures: [
          {
            label: "obc-fixture",
            isSensor: false,
            vertices: [
              [
                { x: 25, y: 40 },
                { x: 42, y: 131 },
                { x: 42, y: 345 },
                { x: 0, y: 345 },
                { x: 0, y: 130 },
                { x: 20, y: 40 },
              ],
            ],
          },
        ],
      },

      Obstacle_Sharpener: {
        type: "fromPhysicsEditor",
        label: "os",
        isStatic: false,
        density: 0.1,
        restitution: 0.1,
        friction: 0.1,
        frictionAir: 0.01,
        frictionStatic: 0.5,
        collisionFilter: {
          group: 0,
          category: this.cat1,
          mask: 255,
        },
        fixtures: [
          {
            label: "os-fixture",
            isSensor: false,
            vertices: [
              [
                { x: 0, y: 0 },
                { x: 106, y: 0 },
                { x: 106, y: 40 },
                { x: 95, y: 83 },
                { x: 106, y: 130 },
                { x: 106, y: 173 },
                { x: 0, y: 173 },
                { x: 0, y: 130 },
                { x: 11, y: 83 },
              ],
            ],
          },
        ],
      },

      Obstacle_Pen: {
        type: "fromPhysicsEditor",
        label: "pen",
        isStatic: false,
        density: 0.1,
        restitution: 0.1,
        friction: 0.1,
        frictionAir: 0.01,
        frictionStatic: 0.5,
        collisionFilter: {
          group: 0,
          category: this.cat1,
          mask: 255,
        },
        fixtures: [
          {
            label: "pen-fixture",
            isSensor: false,
            vertices: [
              [
                { x: 45, y: 0 },
                { x: 96, y: 143 },
                { x: 96, y: 210 },
                { x: 76, y: 310 },
                { x: 84, y: 351 },
                { x: 70, y: 360 },
                { x: 69, y: 543 },
                { x: 42, y: 900 },
                { x: 28, y: 900 },
                { x: 0, y: 543 },
                { x: 0, y: 240 },
                { x: 21, y: 0 },
              ],
            ],
          },
        ],
      },

      Obstacle_Eraser: {
        type: "fromPhysicsEditor",
        label: "eraser",
        isStatic: false,
        density: 0.1,
        restitution: 0.1,
        friction: 0.1,
        frictionAir: 0.01,
        frictionStatic: 0.5,
        collisionFilter: {
          group: 0,
          category: this.cat1,
          mask: 255,
        },
        fixtures: [
          {
            label: "eraser-fixture",
            isSensor: false,
            vertices: [
              [
                { x: 10, y: 9 },
                { x: 138, y: 3 },
                { x: 267, y: 9 },
                { x: 272, y: 43 },
                { x: 267, y: 76 },
                { x: 137, y: 82 },
                { x: 10, y: 75 },
                { x: 6, y: 43 },
              ],
            ],
          },
        ],
      },

      Kapsel: { shape: "circle", radius: 50 },
    };
  }

  createObstaclesInCircle(
    posX: number,
    posY: number,
    obstacleNum: number,
    radius: number,
    mspeed: number = 0,
  ) {
    this.createCircle(posX, posY, radius);
    if (mspeed == 0)
      mspeed = (0.15 + 0.1 * Math.random()) * (0.5 + Math.min(1, this.scene.levelNum / 10));
    for (let i: number = 0; i < obstacleNum; i++) {
      const poslx: number =
        posX - radius * Math.sin(Phaser.Math.DEG_TO_RAD * (90 + 90 + 60 * (5 - obstacleNum) * i));
      const posly: number =
        posY + radius * Math.cos(Phaser.Math.DEG_TO_RAD * (90 + 90 + 60 * (5 - obstacleNum) * i));

      this.movingObstacle = this.createMovingOfType(poslx, posly);
      this.movingObstacle.speed = mspeed;

      this.movingObstacle.circleMove = true;
      this.movingObstacle.cMoveX = posX;
      this.movingObstacle.cMoveY = posY;
      this.movingObstacle.objPhys.setStatic(true);

      this.movingObstacle.setAngle(90 + 60 * (5 - obstacleNum) * i);

      this.movingObstacle.objPhys.setVelocity(1, 0);
      this.movingObstacles.push(this.movingObstacle);
    }
  }

  createObstaclesInLine(posX: number, posY: number, obstacleNum: number, fixedMode: number) {
    if (fixedMode == 0) {
      this.createLine(posX, -100, posX, 100);
    } else {
      this.createLine(-100, posY, 100, posY);
    }
    const mspeed: number =
      4 + Math.floor(Math.random() * (0.999 + Math.min(12, this.scene.levelNum / 2)));

    for (let i: number = 0; i < obstacleNum; i++) {
      /*this.movingObstacle = new MovingObject(scene,offsetX, -100+sdist*i, "balls", 
            "Obstacle_Sharpener", {shape:this.shapes.Obstacle_Sharpener},"", "ObstacleShadow_Sharpener" );*/
      if (fixedMode == 0) {
        this.movingObstacle = this.createMovingOfType(posX, posY + 300 * i);
        this.movingObstacle.speed = mspeed;
        this.movingObstacle.fixedX = true;
        this.movingObstacle.startX = this.movingObstacle.objPhys.x;
        this.movingObstacle.objPhys.setStatic(false);
        this.movingObstacle.startX = this.movingObstacle.objPhys.x;
        this.movingObstacle.objPhys.setVelocity(0, mspeed);
      } else {
        this.movingObstacle = this.createMovingOfType(posX + 300 * i, posY);
        this.movingObstacle.speed = mspeed;
        this.movingObstacle.fixedY = true;
        this.movingObstacle.startY = this.movingObstacle.objPhys.y;
        this.movingObstacle.objPhys.setStatic(false);
        this.movingObstacle.startY = this.movingObstacle.objPhys.y;
        this.movingObstacle.objPhys.setVelocity(mspeed, 0);
        this.movingObstacle.setAngle(90);
      }
      this.movingObstacles.push(this.movingObstacle);
    }
  }

  createMovingOfType(posX: number, posY: number): MovingObject {
    let mobj: any;

    if (Math.random() < 0.33) {
      mobj = new MovingObject(
        this.scene,
        posX,
        posY,
        "balls",
        "Jabzo",
        { shape: "circle", radius: 50 },
        "",
        "Kapsel_Cien",
      );
      mobj.scale(0.5);
    } else if (Math.random() < 0.5) {
      mobj = new MovingObject(
        this.scene,
        posX,
        posY,
        "balls",
        "Kapsel",
        { shape: "circle", radius: 50 },
        "",
        "Kapsel_Cien",
      );
    } else {
      mobj = new MovingObject(
        this.scene,
        posX,
        posY,
        "balls",
        "Obstacle_Sharpener",
        { shape: this.shapes.Obstacle_Sharpener },
        "",
        "ObstacleShadow_Sharpener",
      );
      mobj.scale(0.7);
    }
    return mobj;
  }

  createHTP() {
    const scene: PhysicsScene = this.scene;

    if (GameStatsModel.getInstance().currentScore == 0) {
      /*do{
            scene.gameStatsModel.currentBallSelected +=1+Math.floor(Math.random()*3.999);
            scene.gameStatsModel.currentBallSelected =scene.gameStatsModel.currentBallSelected%7+1;
            }while(scene.gameStatsModel.currentBallSelected>scene.gameStatsModel.lastUnlockedNum)*/
      scene.gameStatsModel.currentBallSelected = scene.gameStatsModel.lastUnlockedNum;

      LevelFactory.getInstance().renderSelectedBall(scene);

      if (MenuScene.saveSoundScoreMode) {
        window.localStorage.setItem(
          scene.gameStatsModel.DOONIES_BALLSELECTED,
          String(scene.gameStatsModel.currentBallSelected),
        );
      }
    }

    scene.joystickPartA = scene.make.sprite({
      x: 0,
      y: 300,
      key: "balls",
      frame: "circleJoy",
    });
    scene.joystickPartA.setAlpha(0);

    scene.m_layer_basic.add(scene.joystickPartA);
    scene.joystickPartB = scene.make.sprite({
      x: 0,
      y: 300,
      key: "balls",
      frame: "circleJoy",
    });
    scene.joystickPartB.setScale(0.5);
    scene.joystickPartB.setAlpha(0);

    scene.m_layer_basic.add(scene.joystickPartB);

    if (!scene.seenHTP) {
      scene.aimHere = scene.make.sprite({
        x: scene.targetHoleSkin.x,
        y: scene.targetHoleSkin.y - 170,
        key: "balls",
        frame: "AimHereArrow",
      });

      scene.m_layer_cover22Top.add(scene.aimHere);

      scene.howToPlay = scene.make
        .sprite({
          x: scene.playerBall.ballAnim.x,
          y: scene.playerBall.ballAnim.y,
          key: "balls",
          frame: "Tap_0002",
        })
        .play("btnPlay");
      scene.howToPlay.setOrigin(69 / 266, 66 / 213);
      scene.howToPlay.anims.pause();
      scene.m_layer_cover22Top.add(scene.howToPlay);

      UIRenderer.getInstance().createArrow(scene);
      UIRenderer.getInstance().showArrow(
        scene,
        scene.targetHoleSkin.x,
        scene.targetHoleSkin.y,
        scene.targetHoleSkin.x,
        scene.targetHoleSkin.y + 100,
      );
      scene.htpStartTime = scene.game.getTime();

      const dist: number = Phaser.Math.Distance.Between(
        scene.targetHoleSkin.x,
        scene.targetHoleSkin.y,
        scene.playerBall.ballAnim.x,
        scene.playerBall.ballAnim.y,
      );
      scene.tweenHTP = scene.add.tween({
        repeat: -1,
        loop: true,
        targets: scene.howToPlay,
        x:
          scene.playerBall.ballAnim.x +
          (200 * (-scene.targetHoleSkin.x + scene.playerBall.ballAnim.x)) / dist,
        y:
          scene.playerBall.ballAnim.y +
          (200 * (-scene.targetHoleSkin.y + scene.playerBall.ballAnim.y)) / dist,
        duration: 1500,
        ease: "Cubic",
      });
      //scene.tweenHTP.play();
    }
  }

  renderSelectedBall(scene: PhysicsScene) {
    const tempbal: Phaser.GameObjects.Sprite = scene.playerBall.ballAnim;
    const frame: string =
      scene.gameStatsModel.progressData["ball" + String(scene.gameStatsModel.currentBallSelected)][
        "iconName"
      ];
    const animName: string =
      scene.gameStatsModel.progressData["ball" + String(scene.gameStatsModel.currentBallSelected)][
        "name"
      ];
    scene.playerBall.ballAnim = scene.make.sprite({
      x: tempbal.x,
      y: tempbal.y,
      key: "balls",
      frame: frame,
    });
    tempbal.destroy();

    scene.playerBall.ballAnim.play(animName);
    scene.playerBall.ballAnim.anims.pause();
    scene.m_layer_cover22.add(scene.playerBall.ballAnim);
    scene.playerBall.ballAnim.setScale(0.75);
  }

  createLevel(levelNum: number, scene: PhysicsScene) {
    LevelLayoutBuilder.getInstance().createLevel(levelNum, scene, this);
  }

  createFrame() {
    //@ts-ignore
    const frameWidth: number = this.scene.game.bm.moonEngineBootVals.gameWidth; //window.innerWidth;
    //@ts-ignore
    const frameHeight: number = this.scene.game.bm.moonEngineBootVals.gameHeight;

    this.frame1 = this.scene.matter.add.image(
      10 + this.startPX,
      frameHeight * 0.5,
      "balls",
      "ObstacleShadow_Sharpener",
    );

    this.frame1.setCollisionCategory(this.cat1);
    this.frame1.setCollidesWith([this.cat1, this.cat3]);
    this.frame1.setScale(100 / this.frame1.width, frameHeight / this.frame1.height);

    this.frame1.setPosition(-50 + this.startPX, frameHeight * 0.5 + this.deltaY);
    this.frame1.setStatic(true);
    this.frame1.setVisible(false);

    let skinSprite = this.scene.make.sprite({
      x: this.startPX - 65 - this.scene.m_layer_cover22.x,
      y: frameHeight * 0.5 - this.scene.m_layer_cover22.y + this.deltaY,
      key: "balls",
      frame: "OgraniczenieBoku",
    });
    skinSprite.setScale(1.55, 1.55);
    skinSprite.setAngle(180);

    this.frame1.setData("skin", skinSprite);

    this.scene.m_layer_cover22.add(skinSprite);

    this.frame2 = this.scene.matter.add.image(
      10 + this.startPX,
      frameHeight * 0.5,
      "balls",
      "ObstacleShadow_Sharpener",
    );
    this.frame2.setCollisionCategory(this.cat1);
    this.frame2.setCollidesWith([this.cat1, this.cat3]);

    this.frame2.setScale(100 / this.frame2.width, frameHeight / this.frame2.height);

    this.frame2.setPosition(this.startPX + frameWidth + 50, this.frame2.y + this.deltaY);
    this.frame2.setStatic(true);
    this.frame2.setVisible(false);

    skinSprite = this.scene.make.sprite({
      x: this.startPX + frameWidth + 65 - this.scene.m_layer_cover22.x,
      y: frameHeight * 0.5 - this.scene.m_layer_cover22.y + this.deltaY,
      key: "balls",
      frame: "OgraniczenieBoku",
    });
    skinSprite.setScale(1.55, 1.55);
    skinSprite.setAngle(0);
    this.scene.m_layer_cover22.add(skinSprite);
    this.frame2.setData("skin", skinSprite);
    this.frame3 = this.scene.matter.add.image(
      10 + this.startPX,
      frameHeight * 0.5,
      "balls",
      "ObstacleShadow_Sharpener",
    );
    this.frame3.setCollisionCategory(this.cat1);
    this.frame3.setCollidesWith([this.cat1, this.cat3]);
    this.frame3.setScale(frameWidth / this.frame3.width, 100 / this.frame3.height);
    this.frame3.setPosition(frameWidth / 2 + this.startPX, -50 + this.deltaY);

    skinSprite = this.scene.make.sprite({
      x: this.startPX + frameWidth / 2 + 65 / 2 - this.scene.m_layer_cover22.x,
      y: -65 - frameHeight / 2,
      key: "balls",
      frame: "OgraniczenieBoku",
    });
    skinSprite.setScale(1.55, 1.55);
    skinSprite.setAngle(270);
    this.scene.m_layer_cover22.add(skinSprite);

    this.frame3.setData("skin", skinSprite);
    this.frame3.setStatic(true);
    this.frame3.setVisible(false);

    this.frame4 = this.scene.matter.add.image(
      10 + this.startPX,
      frameHeight * 0.5,
      "balls",
      "ObstacleShadow_Sharpener",
    );
    this.frame4.setCollisionCategory(this.cat1);
    this.frame4.setCollidesWith([this.cat1, this.cat3]);

    skinSprite = this.scene.make.sprite({
      x: this.startPX + frameWidth / 2 + 65 / 2 - this.scene.m_layer_cover22.x,
      y: frameHeight - this.scene.m_layer_cover22.y + 78 + this.deltaY * this.globalScaleY,
      key: "balls",
      frame: "OgraniczenieBoku",
    });
    skinSprite.setScale(1.55, 1.55);
    skinSprite.setAngle(270);
    this.scene.m_layer_cover22.add(skinSprite);

    this.frame4.setScale(frameWidth / this.frame4.width, 110 / this.frame4.height);
    this.frame4.setPosition(frameWidth / 2 + this.startPX, frameHeight + 58 + this.deltaY);
    this.frame4.setStatic(true);

    console.log("f4d: " + this.frame4.y);
    this.frame4.setVisible(false);
    this.frame4.setData("skin", skinSprite);
  }

  cleanLevel() {
    if (typeof this.frame1 != "undefined") {
      //this.frame1.getData("skin").destroy();
      this.frame1.destroy();
      //@ts-ignore
      this.frame1 = null;
      //this.frame2.getData("skin").destroy();
      this.frame2.destroy();
      this.frame3.destroy();
      this.frame4.destroy();
    }

    for (const obstacle of this.movingObstacles) {
      obstacle.destroy();
    }

    this.movingObstacles.length = 0;
    this.movingObstacles = [];
    if (this.scene && this.scene.expAnim) {
      this.scene.expAnim.destroy();
    }
    this.scene.buttonShapes = []; //.length = 0;
  }
}
