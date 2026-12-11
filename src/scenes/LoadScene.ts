import { CST } from "../CST";
import { GameStatsModel } from "../model/GameStatsModel";
import { ResizeManagerD } from "../model/ResizeManagerD";
export class LoadScene extends Phaser.Scene {
  private static instance: LoadScene;
  public m_layer_basic!: Phaser.GameObjects.Container;
  public m_layer_cover22!: Phaser.GameObjects.Container;
  public m_layer_cover00!: Phaser.GameObjects.Container;
  public m_layer_cover33!: Phaser.GameObjects.Container;
  public loadText!: Phaser.GameObjects.BitmapText;
  public loadLogo!: Phaser.GameObjects.Image;
  public mode: string = "loadPreload";
  public debugText!: Phaser.GameObjects.Text;

  constructor() {
    super({
      key: CST.SCENES.LOAD,
    });
  }

  static getInstance() {
    if (!LoadScene.instance) {
      LoadScene.instance = new LoadScene();
      // ... any one time initialization goes here ...
    }
    return LoadScene.instance;
  }

  init() {
    console.log("init 1");
  }

  loadImages() {
    console.log("loadImages");
    this.load.setPath("./assets/image");

    this.load.image("PaperBG.png", "PaperBG.png");
    this.load.image("Title.png", "Title.png");
  }

  loadAudio() {
    this.load.setPath("./assets/audio");
    let iever: number = 0;
    try {
      //@ts-ignore
      iever = window.bm_c2_msieversion();
    } catch (e) {
      console.log("error iever " + iever);
    }
    console.log("iever " + iever);

    //@ts-ignore
    GameStatsModel.getInstance().isMobile = window.mobileAndTabletCheck();
    //@ts-ignore
    if (iever != 1) {
      //@ts-ignore
      if (window.isIOSSound) {
        for (const key of Object.keys(CST.AUDIOIOS) as Array<keyof typeof CST.AUDIOIOS>) {
          const filename = CST.AUDIOIOS[key];
          this.load.audio(filename.slice(0, -4), filename);
        }
      } else {
        for (const prop of Object.keys(CST.AUDIO) as Array<keyof typeof CST.AUDIO>) {
          const str: string = String(CST.AUDIO[prop]).slice(0, String(CST.AUDIO[prop]).length - 4);

          console.log("|" + str + "|");
          //@ts-ignore
          this.load.audio(
            String(CST.AUDIO[prop]).slice(0, String(CST.AUDIO[prop]).length - 4),
            CST.AUDIO[prop],
          );
        }
      }
    } else {
      GameStatsModel.getInstance().isIE11 = true;
    }
  }

  preload() {
    //@ts-ignore
    window.isIOS = false; ///iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    //@ts-ignore
    window.isIOSSound = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

    console.log(" ls preload 1");

    if (!LoadScene.instance) {
      LoadScene.instance = this;
    }

    this.cameras.main.setBackgroundColor(0xfef9e9);

    this.load.on(
      "progress",
      (percent: number) => {
        //this.cameras.main.setBackgroundColor(0xff0000);
        //loadingBar.fillRect(0, this.game.renderer.height/2,this.game.renderer.width*percent, 50);

        console.log("progress");
        console.log(percent);
        if (this.loadText) {
          this.loadText.setText(String(Math.floor(percent * 100)) + "%");
        } else {
          if (!this.m_layer_basic) {
            //@ts-ignore
            window.game = LoadScene.getInstance().game;
            //@ts-ignore
            window.curSceneRef = LoadScene.getInstance();

            ResizeManagerD.getInstance().initialize(LoadScene.getInstance());
            ResizeManagerD.init();
            ResizeManagerD.getInstance().resize2();
          }

          try {
            this.loadText = this.make.bitmapText(
              {
                x: 0,
                y: 100,
                font: "obelixpro",
                text: "0",
                size: 63,
                //@ts-ignore
                align: 1,
                add: false,
              },
              false,
            );
            this.m_layer_cover22.add(this.loadText);
          } catch (e) {
            console.log(e);
          }
        }
        if (percent == 1) {
          console.log("percent 1 state");
          console.log(this);
          //this.loadComplete();
        }
      },
      this,
    );

    this.load.on(
      "filecomplete",
      (file: any) => {
        console.log("filecomplete");
        console.log(file);
      },
      this,
    );

    this.load.on(
      "loaderror",
      () => {
        console.log("load error");
      },
      this,
    );

    this.load.on(
      "complete",
      () => {
        this.loadStartComplete();
      },
      this,
    );

    this.load.on("load", (file: Phaser.Loader.File) => {
      console.log("load: " + file.src);
      //this.debugText.setText(this.debugText.text + "\n load " + file.src);
    });

    //@ts-ignore
    if (window.bm_c2_msieversion() == 1) {
      this.load.setPath("./assets/audio");

      this.load.audioSprite("sfx", "dooniesmusic.json", ["dooniesmusic.ogg", "dooniesmusic.mp3"]);
    }

    this.load.setPath("./assets/image");
    this.load.bitmapFont("obelixpro", "ScoreFont_1.png", "ScoreFont.xml");
    this.preloadGameAssets();
  }

  loadStartComplete() {
    console.log("complete");
    console.log(this);
    const atlasTexture = this.textures.get("balls");

    atlasTexture.getFrameNames();

    console.log("this.scene.start(CST.SCENES.MENU);");
    this.destroy();
    this.scene.start(CST.SCENES.MENU);

    //this.debugText.setText(this.debugText.text + "\n loadComplete 5 ");
  }

  preloadGameAssets() {
    this.load.setPath("");
    this.load.multiatlas("balls", "./assets/textures.json", "./assets/");
    this.loadImages();
    this.loadAudio();
  }

  create() {
    window.addEventListener("resize", ResizeManagerD.getInstance().resize2);
  }

  destroy() {
    this.m_layer_basic.destroy();
    this.m_layer_cover00.destroy();
    this.m_layer_cover22.destroy();
    this.m_layer_cover33.destroy();
  }

  update() {
    ResizeManagerD.getInstance().resize2();
  }
}
