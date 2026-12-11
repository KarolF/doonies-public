import { CST } from "../CST";
import { AnimationFactory } from "../model/AnimationFactory";
import { ButtonManager } from "../model/ButtonManager";
import { SoundPlayer } from "../model/SoundPlayer";
import { GameStatsModel } from "../model/GameStatsModel";
import { ResizeManagerD } from "../model/ResizeManagerD";
export class MenuScene extends Phaser.Scene {
  public m_layer_basic!: Phaser.GameObjects.Container;
  public m_layer_cover22!: Phaser.GameObjects.Container;
  public m_layer_cover00!: Phaser.GameObjects.Container;
  public m_layer_cover33!: Phaser.GameObjects.Container;
  public debugText!: Phaser.GameObjects.Text;
  public debugMode: boolean = false;
  private musicBtn!: Phaser.GameObjects.Sprite;
  private highscoreIcon!: Phaser.GameObjects.Sprite;
  private logo!: Phaser.GameObjects.Image;
  private highscoreIconTween!: Phaser.Tweens.Tween;
  private soundSwitchBtnShape: any;
  public text!: Phaser.GameObjects.BitmapText;
  public debstr!: string;
  public coverImages!: any[];
  public backgrounds!: any[];
  public titleImg!: Phaser.GameObjects.Image;
  //public workerBeeAPIService!:WorkerBeeAPIService;
  public static saveSoundScoreMode: boolean = true;
  public static instance: MenuScene;

  public rotationIcon: Phaser.GameObjects.Image;
  public rotationBG: Phaser.GameObjects.Image;

  constructor() {
    super({
      key: CST.SCENES.MENU,
    });
  }

  playBtn!: Phaser.GameObjects.Sprite;

  preload() {
    //ResizeManagerC.lastHeight = 0;
    MenuScene.instance = this;
    try {
      AnimationFactory.getInstance().createBallsAnimations(this);
    } catch (e) {
      this.debstr = String(e) as string;
      console.log("createAnimations error");
    }
  }

  initSoundPlayer() {
    SoundPlayer.getInstance().create(this);
  }

  initContainers() {
    this.m_layer_cover22 = this.make.container({}, false);
    this.m_layer_cover00 = this.make.container({}, false);
    this.m_layer_cover33 = this.make.container({}, false);
    this.m_layer_basic.add(this.m_layer_cover00);
    this.m_layer_basic.add(this.m_layer_cover22);
    this.m_layer_basic.add(this.m_layer_cover33);

    //@ts-ignore
    this.game.curSceneRef = this;
    //this.debugText.setText(this.debugText.text + "\n create 4 ");
  }

  initCoverImages() {
    this.backgrounds = [
      this.make.image({ x: 0, y: 0, key: "PaperBG.png" }),
      this.make.image({ x: 0 + 850, y: 0, key: "PaperBG.png" }),
      this.make.image({ x: 0 - 850, y: 0, key: "PaperBG.png" }),
    ];

    this.coverImages = [
      this.make.image({ x: -150, y: -200, key: "balls", frame: "MadScientist" }),
      this.make.image({ x: 200, y: -150, key: "balls", frame: "Rakieta" }),
      this.make.image({ x: -200, y: 350, key: "balls", frame: "KingKong" }),
      this.make.image({ x: 0, y: -250, key: "Title.png" }),
      this.make.image({ x: 100, y: -120, key: "balls", frame: "Brown0033" }),

      this.make.image({ x: -200, y: -420, key: "balls", frame: "Fogger0061" }),
      this.make.image({ x: 200, y: -390, key: "balls", frame: "Tomato0062" }),
      this.make.image({ x: 100, y: -480, key: "balls", frame: "Obstacle_BlackCrayon" }),
      this.make.image({ x: 540, y: +80, key: "balls", frame: "Obstacle_Pencil" }),
      this.make.image({ x: -300, y: -30, key: "balls", frame: "Eraser" }),

      this.make.image({ x: -300, y: 400, key: "balls", frame: "Kapsel" }),
    ];

    this.titleImg = this.coverImages[3];

    for (const background of this.backgrounds) {
      //@ts-ignore
      this.m_layer_cover22.add(background);
    }
    for (const image of this.coverImages) {
      //@ts-ignore
      this.m_layer_cover22.add(image);
    }

    this.coverImages[4].setScale(0.7, 0.7);
    this.coverImages[5].setScale(0.7, 0.7);
    this.coverImages[7].setAngle(240);
    this.coverImages[8].setAngle(290);
    this.coverImages[9].setAngle(340);

    this.cameras.main.setBackgroundColor(0xfef9e9);
  }

  create() {
    this.cameras.main.setBackgroundColor(0xffffff);
    ButtonManager.getInstance().clearTweens();
    this.initSoundPlayer();
    //@ts-ignore
    //WorkerBeeAPIService.getInstance().startAction();

    this.m_layer_basic = this.make.container({}, true);
    if (ResizeManagerD.FITMODE) {
      this.m_layer_basic.x = 300;
      this.m_layer_basic.y = 512;
    }

    this.initContainers();

    this.initCoverImages();
    //this.debugText = this.add.text(100, 100, 'Phaser',{ fontFamily: 'Arial', fontSize: 20, color: '#000000' });
    //this.debugText.setText(this.debugText.text + "\n create 5 ");
    //@ts-ignore
    window.game = this.game;
    /*if(ResizeManagerC.NONEMODE || ResizeManagerC.RESIZEMODE){            
            window.addEventListener('resize', ResizeManagerC.getInstance().onWindowResize, false);
        }*/
    //this.debugText.setText(this.debugText.text + "\n create 6 ");

    //@ts-ignore
    window.curSceneRef = this;

    ResizeManagerD.getInstance().resize2();
    window.addEventListener("resize", ResizeManagerD.getInstance().resize2);
    //let test1 = this.make.bitmapText(400, 50, 'obelixpro', '0', 63);
    //@ts-ignore
    this.text = this.make.bitmapText(
      //@ts-ignore
      { x: 0, y: -460, font: "obelixpro", text: "0", size: 63, align: 0, add: false },
      false,
    );
    //console.log(this.text);
    this.m_layer_cover22.add(this.text);

    const gsm = GameStatsModel.getInstance();

    gsm.loadDataFromLocalStorage();
    this.text.setText(String(gsm.loadedData.highscore));

    this.showHighscore();
    AnimationFactory.getInstance().createButtonAnimations(this);

    this.coverImages[0].setAngle(-10);
    this.coverImages[0].setScale(0.7);
    this.coverImages[0].setAlpha(0.6);

    this.coverImages[1].setScale(1);
    this.coverImages[1].setAlpha(0.6);

    this.coverImages[2].setScale(0.9);
    this.coverImages[2].setAlpha(0.6);
    this.coverImages[2].setAngle(12);

    this.playBtn = this.make
      .sprite({ x: 80, y: 250, key: "balls", frame: "Tap_0002" })
      .play("btnPlay");

    this.m_layer_cover22.add(this.playBtn);

    this.musicBtn = this.make
      .sprite({
        x: this.titleImg.x + 250,
        y: -440,
        key: "balls",
        frame: "MusicOff",
      })
      .play("soundBtnAnim");
    this.m_layer_cover22.add(this.musicBtn);
    this.musicBtn.anims.pause();

    if (!SoundPlayer.getInstance().isMusicPlaying) {
      this.musicBtn.anims.nextFrame();
    }
    this.musicBtn.setInteractive();
    this.playBtn.setInteractive();
    ButtonManager.getInstance().setupTween(this.playBtn, this, 0, -800, 700);
    ButtonManager.getInstance().setupTween(this.titleImg, this, 0, 800, 500);

    this.input.on("pointerup", () => {
      this.soundSwitchBtnShape = this.musicBtn.getBounds();

      if (
        this.soundSwitchBtnShape.contains(this.input.activePointer.x, this.input.activePointer.y)
      ) {
        return;
      }

      console.log("OPEN THE GATES");

      SoundPlayer.getInstance().playSound("puck", { volume: 0.5 });
      SoundPlayer.getInstance().playSound("dooniesmusic", { volume: 0.4, loop: true });

      this.playBtn.anims.previousFrame();

      this.game.scene.stop(CST.SCENES.MENU);
      ButtonManager.getInstance().clearTweens();

      this.cleanMenu();
      this.game.scene.start(CST.SCENES.PHYSICS);
    });

    this.musicBtn.on("pointerup", () => {
      console.log("toggle sound");

      SoundPlayer.getInstance().setSoundEnabled(!SoundPlayer.getInstance().isMusicPlaying);
      if (!SoundPlayer.getInstance().isMusicPlaying) this.sound.stopAll();
      else {
        SoundPlayer.getInstance().playSound("dooniesmusic", { volume: 0.4, loop: true });
      }

      SoundPlayer.getInstance().playSound("puck", { volume: 0.5 });

      if (SoundPlayer.getInstance().isMusicPlaying) this.musicBtn.anims.previousFrame();
      else this.musicBtn.anims.nextFrame();
    });

    //@ts-ignore
    const wgame: any = window.game;

    wgame.canvas.getBoundingClientRect();

    console.log(wgame.canvas);
    console.log("nonemode init1");
  }

  showHighscore() {
    const gsm: GameStatsModel = GameStatsModel.getInstance();
    if (!gsm.loadedData) {
      return;
    }
    if (!gsm.loadedData.highscore || gsm.loadedData.highscore <= 0) {
      return;
    }

    this.highscoreIcon = this.make.sprite({
      x: -220,
      y: -440,
      key: "balls",
      frame: "HighscoreIcon",
    });

    this.m_layer_cover22.add(this.highscoreIcon);
    this.highscoreIconTween = this.add.tween({
      repeat: -1,
      loop: true,
      targets: this.highscoreIcon,
      scaleX: 1.2,
      scaleY: 1.2,
      yoyo: true,
      duration: 500,
      ease: "Sine",
    });
    ButtonManager.getInstance().setupTween(this.highscoreIcon, this, 0, 800, 700);
  }

  update() {
    //delta 16.666 @ 60fps
    ResizeManagerD.getInstance().update();
    //ResizeManagerD.getInstance().drawRect(this);
  }

  public cleanMenu() {
    console.log("cleanGameOverScreen");
    if (this.highscoreIconTween) this.highscoreIconTween.remove();

    if (this.logo) this.logo.destroy();
    if (this.highscoreIcon) this.highscoreIcon.destroy();
    if (this.highscoreIcon) this.highscoreIcon.destroy();
    if (this.m_layer_basic) this.m_layer_basic.destroy();
    if (this.m_layer_cover00) this.m_layer_cover00.destroy();
    if (this.m_layer_cover22) this.m_layer_cover22.destroy();
    if (this.m_layer_cover33) this.m_layer_cover33.destroy();
    if (this.text) this.text.destroy();
    if (this.playBtn) this.playBtn.destroy();
  }

  setupButton(button: any) {
    button.setInteractive();
    button.on(
      "pointerover",
      (button.onPointerOver = function () {
        //this.getKeys(pointer);
      }),
      button,
    );

    button.on(
      "pointerout",
      (button.onPointerOut = function () {
        console.log("outaa here");
        this.anims.previousFrame();
      }),
      button,
    );
  }
}
