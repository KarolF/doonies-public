import { Physics, GameObjects } from "phaser";
import { PhysicsScene } from "../scenes/PhysicsScene";
import { Ball } from "../model/Ball";
import { MovingObject } from "./MovingObject";
import { ButtonManager } from "./ButtonManager";
import { LevelFactory } from "./LevelFactory";

export class LevelLayoutBuilder {
  public static instance: LevelLayoutBuilder;

  static getInstance(): LevelLayoutBuilder {
    if (typeof LevelLayoutBuilder.instance == "undefined") {
      LevelLayoutBuilder.instance = new LevelLayoutBuilder();
      // ... any one time initialization goes here ...
    }
    return LevelLayoutBuilder.instance;
  }

  createLevel(levelNum: number, scene: PhysicsScene, levelFactory: LevelFactory): any {
    const globalScaleY: number = levelFactory.globalScaleY;
    levelFactory.deltaY = (scene.m_layer_cover22.y * 2 - 960) / 2;
    levelFactory.deltaY = Math.max(0, levelFactory.deltaY);
    const deltaY: number = levelFactory.deltaY;
    console.log("deltay: " + deltaY);
    levelFactory.movingObstacles.length = 0;
    levelFactory.scene = scene;
    levelFactory.createBackground(levelNum, scene);
    levelFactory.createUI(scene);
    let posBallX: number = 0;
    let posBallY: number = 0;

    let holeX: number = 0;
    let holeY: number = 0;

    const startPX: number = levelFactory.startPX;

    //levelNum = 24;

    levelFactory.createShapes();

    if (levelNum == 1) {
      posBallX = startPX + 170 + Math.random() * 210;
      posBallY = 650 * globalScaleY + this.toGlobalY(Math.random() * 120);

      holeX = startPX + 180 + Math.random() * 190;
      holeY = 180 * globalScaleY + this.toGlobalY(Math.random() * 120);

      //@ts-ignore
      levelFactory.createPencil(
        startPX + 118.95575,
        this.toGlobalY(881.64886),
        -43.390087,
        0.7,
        0.36679804,
      );
      levelFactory.createPencil(
        startPX + 141.6022,
        this.toGlobalY(127.39376),
        44.14919,
        0.7,
        0.41076127,
      );
      levelFactory.createPencil(
        startPX + 495.70593,
        this.toGlobalY(139.04239),
        144.4281,
        0.7,
        0.34991884,
      );
      levelFactory.createPencil(
        startPX + 473.59125,
        this.toGlobalY(886.0783),
        -141.51344,
        0.7,
        0.3953076,
      );
    }

    if (levelNum == 2) {
      posBallX = startPX + 150 + Math.random() * 250;
      posBallY = 600 * globalScaleY + this.toGlobalY(Math.random() * 150);

      holeX = startPX + 150 + Math.random() * 250;
      holeY = 200 * globalScaleY + this.toGlobalY(Math.random() * 200);

      levelFactory.createPencil(
        startPX + 118.95575,
        this.toGlobalY(881.64886),
        -43.390087,
        0.65685165,
        0.36679804,
      );
      levelFactory.createPencil(
        startPX + 495.70593,
        this.toGlobalY(139.04239),
        144.4281,
        0.7,
        0.34991884,
      );
    }

    if (levelNum == 3) {
      const hangle = Math.random() * 360;
      const hradius = 70 + Math.random() * 10;

      posBallX = startPX + 300;
      posBallY = this.toGlobalY(770);
      holeX = startPX + 300 + hradius * Math.cos((hangle / 180) * Math.PI);
      holeY =
        260 * globalScaleY + hradius * Math.sin((hangle / 180) * Math.PI) + deltaY * globalScaleY;

      levelFactory.createPencil(
        startPX + 141.6022,
        this.toGlobalY(127.39376),
        44.14919,
        0.7,
        0.41076127,
      );

      levelFactory.createPencil(
        startPX + 473.59125,
        this.toGlobalY(886.0783),
        -141.51344,
        0.7,
        0.3953076,
      );

      const obstacleTypeNum = Math.floor(Math.random() * 3.9999);
      let oAngle: number = 60 + Math.random() * 60;
      if (Math.random() < 0.5) {
        oAngle = 240 + Math.random() * 60;
      }
      if (obstacleTypeNum == 0) {
        levelFactory.createSharpener(startPX + 300.59125, this.toGlobalY(500.0783), oAngle, 1, 1);
      }
      if (obstacleTypeNum == 1)
        levelFactory.createBlackCrayon(startPX + 300.59125, this.toGlobalY(500.0783), oAngle, 1, 1);

      if (obstacleTypeNum == 2) {
        levelFactory.createPen(startPX + 300.59125, this.toGlobalY(500.0783), oAngle, 0.3, 0.3);
      }
      if (obstacleTypeNum == 3) {
        levelFactory.createPencil(startPX + 300.59125, this.toGlobalY(500.0783), oAngle, 0.4, 0.4);
      }
      //Obstacle_Pencil_3.name = "Obstacle_Pencil_3";
      //Obstacle_Pencil_3.visible = false;
      //Obstacle_Pencil_4.setScale(0.9411074, 0.3953076);
    }

    if (levelNum == 4) {
      if (Math.random() < 0.5) {
        posBallX = startPX + 80 + Math.random() * 60;
        posBallY = 520 * globalScaleY + this.toGlobalY(Math.random() * 250);
        holeX = startPX + 420 + Math.random() * 130;
        holeY = 220 * globalScaleY + this.toGlobalY(Math.random() * 550);
      } else {
        posBallX = startPX + 420 + Math.random() * 130;
        posBallY = 520 * globalScaleY + this.toGlobalY(Math.random() * 250);
        holeX = startPX + 80 + Math.random() * 60;
        holeY = 220 * globalScaleY + this.toGlobalY(Math.random() * 550);
      }

      const omx: number = startPX + 300.59125;
      const omy = (posBallY + holeY) / 2 - 80 + Math.random() * 160 * globalScaleY;
      const obstacleTypeNum = Math.floor(Math.random() * 2.9999);
      const oAngle: number = -15 + Math.random() * 30;
      if (obstacleTypeNum == 0) levelFactory.createBlackCrayon(omx, omy, oAngle, 1, 1);

      if (obstacleTypeNum == 1) {
        levelFactory.createPen(omx, omy, oAngle, 0.3, 0.3);
      }
      if (obstacleTypeNum == 2) {
        levelFactory.createPencil(omx, omy, oAngle, 0.4, 0.4);
      }

      if (levelFactory.scene.levelNum > levelFactory.hardModeLevel) {
        if (posBallY > 500 && omy > 500)
          levelFactory.createObstaclesInCircle((posBallX + omx) / 2, this.toGlobalY(200), 1, 100);
        if (posBallY < 500 && omy < 500)
          levelFactory.createObstaclesInCircle((posBallX + omx) / 2, this.toGlobalY(850), 1, 100);
      }
    }

    if (levelNum == 5) {
      posBallX = startPX + 400 + Math.random() * 80;
      posBallY = 660 + Math.random() * 110 + deltaY * globalScaleY;
      holeX = startPX + 400 + Math.random() * 80;
      holeY = 160 + Math.random() * 150 + deltaY * globalScaleY;

      levelFactory.createPencil(startPX + 40, holeY - 30, 45, 0.7, 0.41076127);
      levelFactory.createPencil(startPX + 40, posBallY + 30, -45, 0.9411074, 0.3953076);
      const omy = 550;
      levelFactory.createBlackCrayon(
        startPX + 450.59125,
        omy + deltaY * globalScaleY,
        -90,
        1.8,
        1.8,
      );

      if (levelFactory.scene.levelNum > levelFactory.hardModeLevel) {
        levelFactory.createObstaclesInCircle(holeX, holeY, 1, 120);
      }
    }

    if (levelNum == 6) {
      let mspeed =
        (0.04 + 0.08 * Math.random()) * (0.5 + Math.min(0.5, levelFactory.scene.levelNum / 15));
      if (Math.random() < 0.5) {
        mspeed = -mspeed;
      }

      if (Math.random() < 0.5) {
        posBallX = startPX + 200 + Math.random() * 350;
        posBallY = 780 * globalScaleY + this.toGlobalY(Math.random() * 50);
        holeX = startPX + 80 + Math.random() * 220;
        holeY = 160 * globalScaleY + this.toGlobalY(Math.random() * 20);

        levelFactory.createBlackCrayon(
          startPX + 40,
          holeY + (150 + Math.random() * 100) * globalScaleY,
          90,
          1,
          1,
        );

        if (levelFactory.scene.levelNum > levelFactory.hardModeLevel)
          levelFactory.createRotatingEraser(
            startPX + 550,
            holeY + (150 + Math.random() * 100) * globalScaleY,
            mspeed,
          );

        levelFactory.createBlackCrayon(
          startPX + 550,
          posBallY + (-150 - Math.random() * 100) * globalScaleY,
          -90,
          1.5,
          1.5,
        );
      } else {
        posBallX = startPX + 80 + Math.random() * 220;
        posBallY = 780 * globalScaleY + this.toGlobalY(Math.random() * 50);
        holeX = startPX + 200 + Math.random() * 350;
        holeY = 160 * globalScaleY + this.toGlobalY(Math.random() * 20);

        levelFactory.createBlackCrayon(
          startPX + 550,
          holeY + (150 + Math.random() * 100) * globalScaleY,
          -90,
          1,
          1,
        );

        if (levelFactory.scene.levelNum > levelFactory.hardModeLevel)
          levelFactory.createRotatingEraser(
            startPX + 40,
            holeY + (150 + Math.random() * 100) * globalScaleY,
            mspeed,
          );

        levelFactory.createBlackCrayon(
          startPX + 40,
          posBallY + (-150 - Math.random() * 100) * globalScaleY,
          90,
          1.5,
          1.5,
        );
      }
    }

    if (levelNum == 7) {
      posBallX = startPX + 100 + Math.random() * 450;
      holeX = startPX + 100 + Math.random() * 450;

      let mspeed: number =
        4 + Math.floor(Math.random() * (0.999 + Math.min(12, levelFactory.scene.levelNum / 2)));
      let obstNum: number =
        1 + Math.floor(Math.random() * (0.999 + Math.min(2, levelFactory.scene.levelNum / 4)));
      if (levelFactory.scene.levelNum > levelFactory.hardModeLevel) obstNum = 4;

      if (Math.random() < 0.5) {
        mspeed = -mspeed;
      }
      holeY = this.toGlobalY(200 + Math.random() * 50);
      posBallY = this.toGlobalY(700 + Math.random() * 80);

      levelFactory.createLine(0, this.toGlobalY(500), 100, this.toGlobalY(500));

      for (let i: number = 0; i < obstNum; i++) {
        levelFactory.movingObstacle = levelFactory.createMovingOfType(
          startPX - 100 + i * 300,
          this.toGlobalY(500.0783),
        );
        levelFactory.initMovingObstacle(
          levelFactory.movingObstacle,
          true,
          false,
          mspeed,
          levelFactory.movingObstacle.objPhys.y,
          90,
          1,
          0,
        );
      }
    }

    if (levelNum == 8) {
      posBallX = startPX + 100 + Math.random() * 450;
      holeX = startPX + 100 + Math.random() * 450;

      const offsetY: number = this.toGlobalY(300 + Math.random() * 70);

      posBallY = offsetY + (350 + Math.random() * 70) * globalScaleY;
      //holey = 850+Math.random()*50;
      holeY = offsetY + (-100 - Math.random() * 50) * globalScaleY;

      let mspeed: number =
        2 + Math.floor(Math.random() * (0.999 + Math.min(2, levelFactory.scene.levelNum / 10)));
      let obstNum: number =
        1 + Math.floor(Math.random() * (0.999 + Math.min(2, levelFactory.scene.levelNum / 4)));
      if (levelFactory.scene.levelNum > levelFactory.hardModeLevel) obstNum = 3;

      if (Math.random() < 0.5) {
        mspeed = -mspeed;
      }
      levelFactory.createLine(0, offsetY, 100, offsetY);
      levelFactory.createLine(0, offsetY + 200, 100, offsetY + 200);
      for (let i: number = 0; i < obstNum; i++) {
        levelFactory.movingObstacle = levelFactory.createMovingOfType(
          startPX + 100 + i * 300,
          offsetY,
        );
        levelFactory.initMovingObstacle(
          levelFactory.movingObstacle,
          true,
          false,
          mspeed,
          levelFactory.movingObstacle.objPhys.y,
          90,
          mspeed,
          0,
        );

        levelFactory.movingObstacle = levelFactory.createMovingOfType(
          startPX - 100 + i * 300,
          offsetY + 200 * globalScaleY,
        );
        levelFactory.initMovingObstacle(
          levelFactory.movingObstacle,
          true,
          false,
          -mspeed,
          levelFactory.movingObstacle.objPhys.y,
          90,
          1,
          0,
        );
      }
    }

    if (levelNum == 9) {
      posBallX = startPX + 100 + Math.random() * 450;
      holeX = startPX + 270 + Math.random() * 110;

      holeY = this.toGlobalY(100 + Math.random() * 150);
      posBallY = this.toGlobalY(650 + Math.random() * 50);

      let mspeed: number =
        0.1 + 0.15 * Math.random() * (0.999 + Math.min(1, levelFactory.scene.levelNum / 10));
      let obstNum: number =
        1 + Math.floor(Math.random() * (0.999 + Math.min(2, levelFactory.scene.levelNum / 4)));
      if (levelFactory.scene.levelNum > levelFactory.hardModeLevel) obstNum = 3;

      if (Math.random() < 0.5) {
        mspeed = -mspeed;
      }

      levelFactory.createCircle(holeX, holeY, 200);
      for (let i: number = 0; i < obstNum; i++) {
        const posx: number = holeX - 200 * Math.sin(Phaser.Math.DEG_TO_RAD * (90 + 90 + 120 * i));
        const posy: number = holeY + 200 * Math.cos(Phaser.Math.DEG_TO_RAD * (90 + 90 + 120 * i));

        levelFactory.movingObstacle = levelFactory.createMovingOfType(posx, posy);
        levelFactory.initMovingObstacle(
          levelFactory.movingObstacle,
          false,
          false,
          mspeed,
          posy,
          90 + 120 * i,
          1,
          0,
        );
        levelFactory.initCircleMove(levelFactory.movingObstacle, holeX, holeY);
      }
    }

    if (levelNum == 10) {
      if (Math.random() < 0.5) {
        posBallX = startPX + 100;
        holeX = startPX + 500;
      } else {
        posBallX = startPX + 500;
        holeX = startPX + 100;
      }

      const offsetX: number = startPX + 200 + Math.random() * 100;
      const sdist: number = 1200 / 3; //levelFactory.scene.game.renderer.height/3;

      holeY = this.toGlobalY(250 + Math.random() * 250);
      posBallY = this.toGlobalY(400 + Math.random() * 100);

      let mspeed: number =
        2 + 5 * Math.random() * (0.999 + Math.min(1, levelFactory.scene.levelNum / 10));
      let obstNum: number =
        1 + Math.floor(Math.random() * (0.999 + Math.min(2, levelFactory.scene.levelNum / 4)));
      if (levelFactory.scene.levelNum > levelFactory.hardModeLevel) obstNum = 3;

      if (Math.random() < 0.5) {
        mspeed = -mspeed;
      }

      levelFactory.createLine(
        offsetX,
        -100 + deltaY * globalScaleY,
        offsetX,
        100 + deltaY * globalScaleY,
      );
      levelFactory.createLine(
        offsetX + 100,
        -100 + deltaY * globalScaleY,
        offsetX + 100,
        100 + deltaY * globalScaleY,
      );
      for (let i: number = 0; i < obstNum; i++) {
        levelFactory.movingObstacle = levelFactory.createMovingOfType(
          offsetX,
          (-100 + sdist * i) * globalScaleY,
        );
        levelFactory.initMovingObstacle(
          levelFactory.movingObstacle,
          false,
          false,
          mspeed,
          NaN,
          0,
          0,
          mspeed,
        );
        levelFactory.movingObstacle.fixedX = true;
        levelFactory.movingObstacle.startX = levelFactory.movingObstacle.objPhys.x;

        levelFactory.movingObstacle = levelFactory.createMovingOfType(
          offsetX + 100,
          this.toGlobalY(-100 + sdist * i),
        );
        levelFactory.initMovingObstacle(
          levelFactory.movingObstacle,
          false,
          false,
          -mspeed,
          NaN,
          0,
          0,
          1,
        );
        levelFactory.movingObstacle.fixedX = true;
        levelFactory.movingObstacle.startX = levelFactory.movingObstacle.objPhys.x;
      }
    }

    if (levelNum == 11) {
      if (Math.random() < 0.5) {
        posBallX = startPX + 100;
        holeX = startPX + 500;
      } else {
        posBallX = startPX + 500;
        holeX = startPX + 100;
      }

      const offsetX: number = startPX + 250 + Math.random() * 150;
      const sdist: number = 1200 / 4; //levelFactory.scene.game.renderer.height/3;

      holeY = this.toGlobalY(250 + Math.random() * 250);
      //holey = 850+Math.random()*50;
      posBallY = this.toGlobalY(400 + Math.random() * 100);

      let mspeed: number =
        4 + 4 * Math.random() * (0.999 + Math.min(1, levelFactory.scene.levelNum / 10));
      let obstNum: number =
        2 + Math.floor(Math.random() * (0.999 + Math.min(2, levelFactory.scene.levelNum / 4)));

      if (levelFactory.scene.levelNum > levelFactory.hardModeLevel) obstNum = 4;
      //let mspeed:number = 4+Math.random()*8;
      if (Math.random() < 0.5) {
        mspeed = -mspeed;
      }
      levelFactory.createLine(offsetX, -100, offsetX, 100);
      for (let i: number = 0; i < obstNum; i++) {
        levelFactory.movingObstacle = levelFactory.createMovingOfType(
          offsetX,
          this.toGlobalY(-100 + sdist * i),
        );
        levelFactory.initMovingObstacle(
          levelFactory.movingObstacle,
          false,
          false,
          mspeed,
          NaN,
          0,
          0,
          mspeed,
        );
        levelFactory.movingObstacle.fixedX = true;
        levelFactory.movingObstacle.startX = levelFactory.movingObstacle.objPhys.x;
      }
    }

    if (levelNum == 12) {
      posBallX = startPX + 250 + Math.random() * 200;

      holeX = startPX + 270 + Math.random() * 110;

      posBallY = this.toGlobalY(600 + Math.random() * 150);
      holeY = this.toGlobalY(200 + Math.random() * 100);

      let mspeed: number =
        (0.15 + 0.1 * Math.random()) * (0.5 + Math.min(1, levelFactory.scene.levelNum / 10));
      let obstNum: number =
        1 + Math.floor(Math.random() * (0.999 + Math.min(2, levelFactory.scene.levelNum / 4)));
      if (levelFactory.scene.levelNum > levelFactory.hardModeLevel) obstNum = 3;
      if (Math.random() < 0.5) {
        mspeed = -mspeed;
      }
      levelFactory.createCircle(posBallX, posBallY, 200);
      for (let i: number = 0; i < obstNum; i++) {
        const posx: number =
          posBallX - 200 * Math.sin(Phaser.Math.DEG_TO_RAD * (90 + 90 + 120 * i));
        const posy: number =
          posBallY + 200 * Math.cos(Phaser.Math.DEG_TO_RAD * (90 + 90 + 120 * i));

        levelFactory.movingObstacle = levelFactory.createMovingOfType(posx, posy);
        levelFactory.initMovingObstacle(
          levelFactory.movingObstacle,
          false,
          true,
          mspeed,
          NaN,
          90 + 120 * i,
          1,
          0,
        );
        levelFactory.initCircleMove(levelFactory.movingObstacle, posBallX, posBallY);
      }
    }

    if (levelNum == 13) {
      const offsetY: number = this.toGlobalY(650 + Math.random() * 50);
      const offsetMov: number = Math.random() * 50;

      holeY = 50 * globalScaleY + offsetY;
      posBallY = 50 * globalScaleY + offsetY;

      if (Math.random() < 0.5) {
        posBallX = startPX + 150;
        holeX = startPX + 450;
      } else {
        holeX = startPX + 150;
        posBallX = startPX + 450;
      }
      let mspeed: number =
        (5 + 12 * Math.random()) * (0.5 + Math.min(1, levelFactory.scene.levelNum / 10));

      if (Math.random() < 0.5) {
        mspeed = -mspeed;
      }

      levelFactory.createSharpener(startPX + 300, 50 * globalScaleY + offsetY, 90, 0.8, 0.8);
      levelFactory.createSharpener(startPX + 300, 150 * globalScaleY + offsetY, 90, 0.8, 0.8);
      levelFactory.createSharpener(startPX + 150, 150 * globalScaleY + offsetY, 90, 0.8, 0.8);
      levelFactory.createSharpener(startPX + 450, 150 * globalScaleY + offsetY, 90, 0.8, 0.8);

      levelFactory.createLine(
        0,
        -400 * globalScaleY + offsetY + offsetMov,
        100,
        -400 * globalScaleY + offsetY + offsetMov,
      );

      levelFactory.movingObstacle = new MovingObject(
        scene,
        posBallX,
        -400 * globalScaleY + offsetY + offsetMov,
        "balls",
        "Obstacle_Pencil",
        { shape: levelFactory.shapes.Obstacle_Pencil },
        "",
        "ObstacleShadow_Pencil",
      );

      const movingObstacle: MovingObject = levelFactory.movingObstacle;

      movingObstacle.speed = mspeed;
      movingObstacle.scale(0.2, 0.2);
      movingObstacle.setAngle(90);
      movingObstacle.fixedY = true;
      movingObstacle.objPhys.setVelocity(1, 0);
      levelFactory.movingObstacles.push(levelFactory.movingObstacle);

      if (levelFactory.scene.levelNum > levelFactory.hardModeLevel)
        levelFactory.createObstaclesInLine(holeX, -200 * globalScaleY + offsetY + offsetMov, 2, 1);
    }

    if (levelNum == 14) {
      posBallX = startPX + 150 + Math.random() * 300;
      holeX = startPX + 170 + Math.random() * 210;
      posBallY = this.toGlobalY(750 + Math.random() * 150);
      holeY = this.toGlobalY(200 + Math.random() * 50);

      let mspeed: number =
        (0.15 + 0.1 * Math.random()) * (0.5 + Math.min(1, levelFactory.scene.levelNum / 10));
      if (levelFactory.scene.levelNum > levelFactory.hardModeLevel) mspeed = 0.4;

      let hspeed: number = mspeed;
      let obstacleNum: number = 2;
      if (Math.random() < 0.5) {
        hspeed = -hspeed;
      }
      if (Math.random() < 0.5) {
        hspeed = hspeed * 0.5;
      }
      if (Math.random() < 0.5) {
        obstacleNum = 3;
      }
      if (Math.random() < 0.5) {
        mspeed = -mspeed;
      }
      levelFactory.createCircle(posBallX, posBallY, 200);
      levelFactory.createCircle(holeX, holeY, 200);
      for (let i: number = 0; i < obstacleNum; i++) {
        if (i < 2 || mspeed < 0) {
          const posx: number =
            posBallX -
            200 * Math.sin(Phaser.Math.DEG_TO_RAD * (90 + 90 + 60 * (5 - obstacleNum) * i));
          const posy: number =
            posBallY +
            200 * Math.cos(Phaser.Math.DEG_TO_RAD * (90 + 90 + 60 * (5 - obstacleNum) * i));
          levelFactory.movingObstacle = levelFactory.createMovingOfType(posx, posy);
          levelFactory.initMovingObstacle(
            levelFactory.movingObstacle,
            false,
            true,
            mspeed,
            NaN,
            90 + 60 * (5 - obstacleNum) * i,
            1,
            0,
          );
          levelFactory.initCircleMove(levelFactory.movingObstacle, posBallX, posBallY);
        }

        if (i < 2 || mspeed > 0) {
          const posx: number =
            holeX - 200 * Math.sin(Phaser.Math.DEG_TO_RAD * (90 + 90 + 60 * (5 - obstacleNum) * i));
          const posy: number =
            holeY + 200 * Math.cos(Phaser.Math.DEG_TO_RAD * (90 + 90 + 60 * (5 - obstacleNum) * i));
          levelFactory.movingObstacle = levelFactory.createMovingOfType(posx, posy);
          levelFactory.initMovingObstacle(
            levelFactory.movingObstacle,
            false,
            true,
            hspeed,
            NaN,
            90 + 60 * (5 - obstacleNum) * i,
            1,
            0,
          );
          levelFactory.initCircleMove(levelFactory.movingObstacle, holeX, holeY);
        }
      }
    }

    if (levelNum == 15) {
      posBallX = startPX + 250 + Math.random() * 200;
      holeX = startPX + 270 + Math.random() * 110;
      posBallY = 700 + Math.random() * 50 + deltaY * globalScaleY;
      holeY = 80 + Math.random() * 30 + deltaY * globalScaleY;

      const midX: number = (posBallX + holeX) / 2 - 100 + Math.random() * 200;
      const midY: number = (posBallY + holeY) / 2;

      let obstacleNum: number = 2;
      let mspeed: number =
        (0.15 + 0.1 * Math.random()) * (0.5 + Math.min(1, levelFactory.scene.levelNum / 10));

      if (Math.random() < 0.5) {
        obstacleNum = 3;
      }
      if (levelFactory.scene.levelNum > levelFactory.hardModeLevel) {
        obstacleNum = 4;
        mspeed = 0.5;
      }

      if (Math.random() < 0.5) {
        mspeed = -mspeed;
      }

      levelFactory.createCircle(midX, midY, 200);
      for (let i: number = 0; i < obstacleNum; i++) {
        if (i > 0 || obstacleNum == 2) {
          const posx: number =
            midX - 200 * Math.sin(Phaser.Math.DEG_TO_RAD * (90 + 90 + 60 * (5 - obstacleNum) * i));
          const posy: number =
            midY + 200 * Math.cos(Phaser.Math.DEG_TO_RAD * (90 + 90 + 60 * (5 - obstacleNum) * i));

          levelFactory.movingObstacle = levelFactory.createMovingOfType(posx, posy);
          levelFactory.initMovingObstacle(
            levelFactory.movingObstacle,
            false,
            true,
            mspeed,
            NaN,
            90 + 60 * (5 - obstacleNum) * i,
            1,
            0,
          );
          levelFactory.initCircleMove(levelFactory.movingObstacle, midX, midY);
        }
      }
    }

    if (levelNum == 16) {
      posBallX = startPX + 100 + Math.random() * 450;
      holeX = startPX + 100 + Math.random() * 450;

      const offsetY: number = this.toGlobalY(350 + Math.random() * 100);
      let holeNum: number = 1;
      posBallY = offsetY + (370 + Math.random() * 30) * globalScaleY;
      holeY = offsetY - 250 * globalScaleY;

      let mspeed: number =
        (3 + 4 * Math.random()) * (0.5 + Math.min(1, levelFactory.scene.levelNum / 10));
      if (levelFactory.scene.levelNum > levelFactory.hardModeLevel) {
        mspeed = 13;
      }
      if (Math.random() < 0.5) {
        mspeed = -mspeed;
      }

      levelFactory.createLine(
        100,
        offsetY - 100 * globalScaleY,
        200 + 10,
        offsetY - 100 * globalScaleY,
      );
      levelFactory.createLine(
        100,
        offsetY + 250 * globalScaleY,
        200 + 10,
        offsetY + 250 * globalScaleY,
      );
      for (let i: number = 0; i < 3; i++) {
        if (Math.random() < 0.9 && (holeNum == 0 || i < 2)) {
          levelFactory.movingObstacle = levelFactory.createMovingOfType(
            startPX - 100 + i * 300,
            offsetY - 100 * globalScaleY,
          );
          levelFactory.initMovingObstacle(
            levelFactory.movingObstacle,
            true,
            false,
            mspeed,
            levelFactory.movingObstacle.objPhys.y,
            90,
            mspeed,
            0,
          );
        } else {
          holeNum--;
        }

        if (Math.random() < 0.9 && (holeNum == 0 || i < 2)) {
          levelFactory.movingObstacle = levelFactory.createMovingOfType(
            startPX - 100 + i * 300,
            offsetY + 250 * globalScaleY,
          );
          levelFactory.initMovingObstacle(
            levelFactory.movingObstacle,
            true,
            false,
            -mspeed,
            levelFactory.movingObstacle.objPhys.y,
            90,
            mspeed,
            0,
          );
        } else {
          holeNum--;
        }
      }
    }

    if (levelNum == 17) {
      posBallX = startPX + 150 + Math.random() * 250;

      holeX = startPX + 160 + Math.random() * 230;

      holeY = this.toGlobalY(100 + Math.random() * 100);
      posBallY = this.toGlobalY(700 + Math.random() * 100);

      let obstX: number = 120 + Math.random() * 50;
      const obstY: number = this.toGlobalY(400 + Math.random() * 100);

      let mspeed =
        (0.04 + 0.08 * Math.random()) * (0.5 + Math.min(0.5, levelFactory.scene.levelNum / 15));
      if (Math.random() < 0.5) {
        mspeed = -mspeed;
      }
      for (let i: number = 0; i < 2; i++) {
        obstX += 300 * i;
        levelFactory.createRotatingEraser(startPX + obstX, obstY, mspeed);
      }
      if (scene.levelNum > levelFactory.hardModeLevel) {
        levelFactory.createCap(holeX + 180, holeY, -20 + Math.random() * 40, 1, 1);
        levelFactory.createCap(holeX - 180, holeY, -20 + Math.random() * 40, 1, 1);
      }
    }

    if (levelNum == 18) {
      const xmode: number = Math.floor(Math.random() * 1.999);
      const ymode: number = 1; //Math.floor(Math.random()*1.999);
      const midmode: number = Math.floor(Math.random() * 1.999);
      let obstX: number = 0;
      let obstY: number = 0;
      if (xmode == 0) {
        posBallX = startPX + 50 + Math.random() * 60;
        holeX = startPX + 450 + Math.random() * 60;
      } else {
        posBallX = startPX + 450 + Math.random() * 60;
        holeX = startPX + 50 + Math.random() * 60;
      }

      if (ymode == 0) {
        posBallY = this.toGlobalY(150 + Math.random() * 80);
        holeY = this.toGlobalY(100 + Math.random() * 100);
        obstY = holeY + 400 * globalScaleY;
      } else {
        posBallY = this.toGlobalY(800 - Math.random() * 80);
        holeY = this.toGlobalY(850 - Math.random() * 100);
        obstY = holeY - 400 * globalScaleY;
      }

      obstX = Math.max(posBallX, holeX) - startPX; //((holex+pballx-2*startPX)/2+600)/2

      levelFactory.createBlackCrayon(
        (holeX + posBallX) / 2,
        posBallY + (ymode == 0 ? (-50 + Math.random() * 50) * globalScaleY : 0),
        ymode == 0 ? 180 : 0,
        1.5,
        1.5,
      );
      if (midmode == 1) {
        obstX = (holeX + posBallX) / 2 - startPX;
        if (ymode == 0) {
          obstY = this.toGlobalY(750);
        } else {
          obstY = this.toGlobalY(200);
        }
      }

      levelFactory.movingObstacle = new MovingObject(
        scene,
        startPX + obstX,
        obstY,
        "balls",
        "Eraser",
        { shape: levelFactory.shapes.Obstacle_Eraser },
        "",
        "EraserShadow",
      );
      levelFactory.movingObstacle.speed = 0;
      levelFactory.movingObstacle.startY = levelFactory.movingObstacle.objPhys.y;
      levelFactory.movingObstacle.startX = levelFactory.movingObstacle.objPhys.x;
      levelFactory.movingObstacle.scale(0.9, 0.9);

      levelFactory.movingObstacle.objPhys.setStatic(false);
      levelFactory.movingObstacle.angularVelocity =
        (Math.floor(Math.random() * 1.999) * 2 - 1) * (Math.random() * 0.02 + 0.02);

      if (midmode == 0) {
        if (xmode == 0) {
          if (ymode == 0) {
            levelFactory.movingObstacle.angularVelocity = Math.abs(
              levelFactory.movingObstacle.angularVelocity,
            );
          } else {
            levelFactory.movingObstacle.angularVelocity = -Math.abs(
              levelFactory.movingObstacle.angularVelocity,
            );
          }
        } else {
          if (ymode == 0) {
            levelFactory.movingObstacle.angularVelocity = -Math.abs(
              levelFactory.movingObstacle.angularVelocity,
            );
          } else {
            levelFactory.movingObstacle.angularVelocity = Math.abs(
              levelFactory.movingObstacle.angularVelocity,
            );
          }
        }
      }
      const j1: Phaser.Physics.Matter.Sprite = scene.matter.add.sprite(
        startPX + obstX,
        obstY,
        "balls",
        "Eraser",
      );
      j1.setCircle(1);
      //LevelFactory.getInstance().debugObstacles.push(j1);

      j1.setFrictionAir(0.0005);
      j1.setDensity(1000000);
      j1.setCollidesWith(0);
      j1.setVisible(false);
      j1.setStatic(true);

      //@ts-ignore
      scene.matter.add.joint(
        //@ts-ignore
        j1.body,
        levelFactory.movingObstacle.objPhys.body,
        0,
        0.999,
      );

      levelFactory.movingObstacle.objPhys.setAngularVelocity(
        levelFactory.movingObstacle.angularVelocity,
      );
      levelFactory.movingObstacles.push(levelFactory.movingObstacle);

      const Obstacle_Pinezka = levelFactory.createPin(
        startPX + obstX - 10,
        obstY - 10,
        -43.390087,
        0.8,
        0.8,
      );
      Obstacle_Pinezka.setCollidesWith(0);
    }

    if (levelNum == 19) {
      const ymode: number = 1; //Math.floor(Math.random()*1.999);
      const obstXA: number = 200 + Math.random() * 200;

      let obstY: number = 0;
      let obstYB: number = 0;
      posBallX = startPX + 200 + Math.random() * 200;
      holeX = startPX + 200 + Math.random() * 200;
      if (ymode == 0) {
        posBallY = this.toGlobalY(200 + Math.random() * 50);
        holeY = this.toGlobalY(850 + Math.random() * 50);
        obstY = holeY - 250 * globalScaleY;
        obstYB = posBallY + (150 + Math.random() * 50) * globalScaleY;
      } else {
        posBallY = this.toGlobalY(750 + Math.random() * 50);
        holeY = this.toGlobalY(100 + Math.random() * 20);
        obstY = posBallY - 250 * globalScaleY;
        obstYB = holeY + (150 + Math.random() * 50) * globalScaleY;
      }

      let mspeed: number =
        (Math.floor(Math.random() * 1.999) * 2 - 1) * (Math.random() * 0.02 + 0.02);
      mspeed = Math.abs(mspeed);

      levelFactory.createRotatingEraser(startPX + obstXA, obstY, mspeed);
      levelFactory.movingObstacle.setAngle(0);

      mspeed = 2 + 5 * Math.random() * (0.999 + Math.min(1, levelFactory.scene.levelNum / 10));
      const obstNum: number =
        1 + Math.floor(Math.random() * (0.999 + Math.min(2, levelFactory.scene.levelNum / 4)));

      if (Math.random() < 0.5) mspeed = -mspeed;

      levelFactory.createLine(startPX - 400, obstYB, startPX - 100, obstYB);

      for (let i: number = 0; i < obstNum; i++) {
        levelFactory.movingObstacle = levelFactory.createMovingOfType(
          startPX - 100 + i * 300,
          obstYB,
        );
        levelFactory.initMovingObstacle(
          levelFactory.movingObstacle,
          true,
          false,
          mspeed,
          levelFactory.movingObstacle.objPhys.y,
          90,
          1,
          0,
        );
      }
    }

    if (levelNum == 20) {
      posBallX = startPX + 200 + Math.random() * 200;
      posBallY = this.toGlobalY(700 + Math.random() * 50);
      holeX = startPX + 200 + Math.random() * 200;
      holeY = this.toGlobalY(160 + Math.random() * 100);

      const omy = (posBallY + holeY) / 2 - 80 + Math.random() * 160;
      levelFactory.createCap(startPX + 300.59125, omy, -20 + Math.random() * 40, 1, 1);
      levelFactory.createCap(
        holeX - 120 - Math.random() * 50,
        holeY,
        -20 + Math.random() * 40,
        1,
        1,
      );

      if (levelFactory.scene.levelNum > levelFactory.hardModeLevel - 5) {
        levelFactory.createCap(
          holeX + 120 + Math.random() * 50,
          holeY,
          -20 + Math.random() * 40,
          1,
          1,
        );
      }

      if (levelFactory.scene.levelNum > levelFactory.hardModeLevel) {
        levelFactory.createObstaclesInCircle(posBallX, posBallY, 1, 120);
      }
    }

    if (levelNum == 21) {
      const offsetY: number = this.toGlobalY(400 + Math.random() * 100);
      const offsetX: number = startPX + 220 + Math.random() * 50;

      posBallX = offsetX + 120 + Math.random() * 80;
      holeX = offsetX - 120 - Math.random() * 60;

      posBallY = offsetY + (350 + Math.random() * 20) * globalScaleY;
      //holey = 850+Math.random()*50;
      holeY = offsetY + (-200 - Math.random() * 100) * globalScaleY;

      if (Math.random() < 0.5) {
        posBallX = offsetX - 120 - Math.random() * 60;
        holeX = offsetX + 120 + Math.random() * 80;
      }

      let mspeed: number =
        2 + Math.floor(Math.random() * (0.999 + Math.min(2, levelFactory.scene.levelNum / 10)));
      const obstNum: number =
        1 + Math.floor(Math.random() * (0.999 + Math.min(2, levelFactory.scene.levelNum / 4)));

      //let mspeed:number = 1*(2+Math.random()*1);
      if (Math.random() < 0.5) {
        mspeed = -mspeed;
      }
      levelFactory.createLine(0, offsetY, 100, offsetY);
      levelFactory.createLine(offsetX, 10, offsetX, 100);

      for (let i: number = 0; i < obstNum; i++) {
        levelFactory.movingObstacle = new MovingObject(
          scene,
          startPX + 100 + i * 300,
          offsetY,
          "balls",
          "Kapsel",
          levelFactory.shapes.Kapsel,
          "",
          "Kapsel_Cien",
        );

        levelFactory.initMovingObstacle(
          levelFactory.movingObstacle,
          true,
          false,
          mspeed,
          levelFactory.movingObstacle.objPhys.y,
          90,
          mspeed,
          0,
        );

        levelFactory.movingObstacle = new MovingObject(
          scene,
          offsetX,
          -100 + 300 * i + deltaY * globalScaleY,
          "balls",
          "Kapsel",
          levelFactory.shapes.Kapsel,
          "",
          "Kapsel_Cien",
        );

        levelFactory.movingObstacle.speed = mspeed;
        levelFactory.movingObstacle.fixedX = true;
        levelFactory.movingObstacle.startX = levelFactory.movingObstacle.objPhys.y;
        levelFactory.movingObstacle.objPhys.setStatic(false);
        levelFactory.movingObstacle.startX = levelFactory.movingObstacle.objPhys.x;

        levelFactory.movingObstacle.objPhys.setVelocity(0, mspeed);
        levelFactory.movingObstacles.push(levelFactory.movingObstacle);
      }
      //movingObstacle.setMass(10000000000000);
      //console.log(movingObstacle.body.)
      //obstacleMiddle.applyForce(new Phaser.Math.Vector2(0.00005*100,0));
    }

    if (levelNum == 22) {
      posBallX = startPX + 150 + Math.random() * 250;
      holeX = startPX + 160 + Math.random() * 230;
      holeY = this.toGlobalY(100 + Math.random() * 100);
      posBallY = this.toGlobalY(750 + Math.random() * 100);

      const obstX: number = holeX - 200 + Math.random() * 80 - startPX;
      const obstY: number = this.toGlobalY(450 + Math.random() * 150);
      const obstXB: number = holeX + 200 - Math.random() * 80 - startPX;
      const obstYB: number = obstY + (-150 + Math.random() * 300) * globalScaleY;

      let mspeed =
        (0.04 + 0.07 * Math.random()) * (0.5 + Math.min(0.4, levelFactory.scene.levelNum / 15));
      if (scene.levelNum > levelFactory.hardModeLevel) {
        mspeed = 0.11 * 0.9;
      }
      if (Math.random() < 0.5) {
        mspeed = -mspeed;
      }
      levelFactory.createCap(startPX + obstXB, obstYB, 0, 1, 1);
      levelFactory.createRotatingEraser(startPX + obstX, obstY, mspeed);

      if (scene.levelNum > levelFactory.hardModeLevel) {
        let d1: number = Phaser.Math.Distance.Between(posBallX, posBallY, startPX + obstX, obstY);
        d1 += Phaser.Math.Distance.Between(posBallX, posBallY, startPX + obstXB, obstYB);
        let d2: number = Phaser.Math.Distance.Between(holeX, holeY, startPX + obstX, obstY);
        d2 += Phaser.Math.Distance.Between(holeX, holeY, startPX + obstXB, obstYB);
        if (d1 > d2)
          levelFactory.createObstaclesInCircle(posBallX, posBallY, 1, 120, -mspeed * 1.5);
        else levelFactory.createObstaclesInCircle(holeX, holeY, 1, 120, -mspeed * 1.5);
      }
    }

    if (levelNum == 23) {
      let xmode: number = 0;
      let obstX: number = 0;
      let obstXA: number = 0;
      let obstXB: number = 0;
      const obstY: number = this.toGlobalY(270);

      posBallY = this.toGlobalY(600 + Math.random() * 150);
      holeY = obstY;

      if (Math.random() < 0.5) {
        obstX = 150 + Math.random() * 50;
        posBallX = startPX + obstX;
        holeX = startPX + 500;
        obstXA = holeX - Math.random() * 150;
        obstXB = holeX - Math.random() * 150;
      } else {
        xmode = 1;
        obstX = 350 + Math.random() * 50;
        posBallX = startPX + obstX;
        holeX = startPX + 100;
        obstXA = holeX + Math.random() * 150;
        obstXB = holeX + Math.random() * 150;
      }
      if (scene.levelNum > levelFactory.hardModeLevel) {
        levelFactory.createCap(obstXA, holeY - 130 * globalScaleY, 0, 1, 1);
      }
      levelFactory.createCap(obstXB, holeY + 130 * globalScaleY, 0, 1, 1);
      levelFactory.createPencil(startPX + obstX, obstY, xmode == 0 ? 45 : 135, 0.4, 0.4);
    }

    if (levelNum == 24) {
      let obstX: number = 0;
      let obstXA: number = 0;
      const obstY: number = this.toGlobalY(170);

      posBallY = this.toGlobalY(750 + Math.random() * 100);
      holeY = obstY;

      if (Math.random() < 0.5) {
        obstX = 150 + Math.random() * 50;
        posBallX = startPX + obstX;
        holeX = startPX + 500;

        obstXA = holeX - Math.random() * 150;
      } else {
        obstX = 350 + Math.random() * 50;
        posBallX = startPX + obstX;
        holeX = startPX + 100;
        obstXA = holeX + Math.random() * 150;
      }
      obstXA = (holeX + posBallX) / 2 - 150 + Math.random() * 300;

      let jscale: number =
        0.5 + 0.3 * Math.random() * (0.5 + Math.min(0.5, levelFactory.scene.levelNum / 15));
      if (scene.levelNum > levelFactory.hardModeLevel) {
        jscale = Math.min(jscale, 0.65);
        posBallY = 820;
      }
      const posJAX: number = obstXA;
      const posJAY: number = (holeY + posBallY) / 2 - 130 + Math.random() * 20;
      const obstacleJabzoA = levelFactory.createShadowSprite(
        "Jabzo",
        "Kapsel_Cien",
        { shape: "circle", radius: 100 },
        posJAX,
        posJAY,
        0,
        jscale,
        jscale,
        true,
      );
      obstacleJabzoA.setData("isEnemy", false);

      const posJBX: number = obstXA + Math.random() * 150;
      const posJBY: number = (holeY + posBallY) / 2 + (100 + Math.random() * 20) * globalScaleY;
      const obstacleJabzoB = levelFactory.createShadowSprite(
        "Jabzo",
        "Kapsel_Cien",
        { shape: "circle", radius: 100 },
        posJBX,
        posJBY,
        0,
        jscale,
        jscale,
        true,
      );
      obstacleJabzoB.setData("isEnemy", false);

      if (scene.levelNum > levelFactory.hardModeLevel) {
        const dist1: number = Phaser.Math.Distance.Between(posJAX, posJAY, posBallX, posBallY);
        const dist2: number = Phaser.Math.Distance.Between(posJBX, posJBY, holeX, holeY);
        if (dist1 > 200) levelFactory.createObstaclesInCircle(posBallX, posBallY, 1, 110, 0.3);
        else if (dist2 > 200) levelFactory.createObstaclesInCircle(holeX, holeY, 1, 110, 0.3);
      }
    }

    scene.targetHole = scene.matter.add.sprite(holeX, holeY, "balls", "Cel").setOrigin(1);
    scene.targetHole.setScale(1);
    scene.targetHole.setVisible(false);
    scene.targetHoleSkin = scene.make.sprite({
      x: holeX - levelFactory.scene.m_layer_cover22.x,
      y: holeY - levelFactory.scene.m_layer_cover22.y,
      key: "balls",
      frame: "Cel",
    });

    levelFactory.scene.m_layer_cover22.add(scene.targetHoleSkin);

    //@ts-ignore
    scene.targetHole.setBody({ type: "circle", radius: 43, label: "hole" }, {});
    scene.targetHole.setDataEnabled();
    scene.targetHole.setData("isHole", true);
    scene.targetHole.setSensor(true);
    scene.playerBall = new Ball(
      scene,
      posBallX,
      posBallY,
      "balls",
      "Blue0061",
      "blue",
      "BallShadow",
    );

    const pBallPhys: Physics.Matter.Sprite = scene.playerBall.ballPhys;
    const pBallSensor: Physics.Matter.Sprite = scene.playerBall.ballSensor;
    let pBallAnim: GameObjects.Sprite = scene.playerBall.ballAnim;
    const pBallShadow: GameObjects.Sprite = scene.playerBall.ballShadow;

    pBallSensor.setScale(0.75);
    pBallSensor.setVisible(false);
    pBallAnim.setScale(0.75);
    pBallShadow.setScale(0.9);

    scene.m_layer_cover22.add(pBallShadow);
    scene.m_layer_cover22.add(pBallAnim);
    levelFactory.renderSelectedBall(scene);
    pBallAnim = scene.playerBall.ballAnim;

    //@ts-ignore
    pBallSensor.setBody({ type: "circle", radius: 43, label: "anim" }, {});
    pBallSensor.setSensor(true);

    pBallPhys.setScale(0.75);
    pBallPhys.setBody({ type: "circle", radius: 43 }, {});
    pBallPhys.setBounce(0.8);
    pBallPhys.setDataEnabled();
    pBallPhys.data.set("lastFramePosX", 0);
    pBallPhys.data.set("lastFramePosY", 0);
    pBallPhys.setCollisionCategory(levelFactory.cat3);
    pBallPhys.setCollidesWith([levelFactory.cat1, levelFactory.cat2]);

    levelFactory.createHTP();

    pBallAnim = scene.playerBall.ballAnim;

    const buttonManager: ButtonManager = ButtonManager.getInstance();
    if (posBallY > 500) {
      console.log("bay: " + pBallAnim.y);
      buttonManager.setupTween(pBallAnim, scene, pBallAnim.x, pBallAnim.y - 800, 900);
      //console.log(buttonManager.tweenArr[buttonManager.tweenArr.length-1]);
      buttonManager.setupTween(pBallShadow, scene, pBallShadow.x, pBallShadow.y - 800, 900);
      buttonManager.setupTween(
        scene.targetHoleSkin,
        scene,
        scene.targetHoleSkin.x,
        scene.targetHoleSkin.y + 800,
        900,
      );
    } else {
      console.log("bay: " + pBallAnim.y);
      buttonManager.setupTween(pBallAnim, scene, pBallAnim.x, pBallAnim.y + 800, 900);
      //console.log(buttonManager.tweenArr[buttonManager.tweenArr.length-1]);
      buttonManager.setupTween(pBallShadow, scene, pBallShadow.x, pBallShadow.y + 800, 900);
      buttonManager.setupTween(
        scene.targetHoleSkin,
        scene,
        scene.targetHoleSkin.x,
        scene.targetHoleSkin.y - 800,
        900,
      );
    }
  }

  toGlobalY(value: number): number {
    const levelFactory: LevelFactory = LevelFactory.getInstance();
    return value * levelFactory.globalScaleY + levelFactory.deltaY * levelFactory.globalScaleY;
  }
}
