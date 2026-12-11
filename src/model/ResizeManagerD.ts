import { GameStatsModel } from "./GameStatsModel";

export class ResizeManagerD {
  public static instance: ResizeManagerD;
  public static NONEMODE: boolean = true;
  public static FITMODE: boolean = true;
  public static RESIZEMODE: boolean = false;
  public static IOSMODE: boolean = false;
  public static DESKTOPMODE: boolean = true;

  public tweenArr!: Phaser.Tweens.Tween[];
  public spacebar!: any;
  public static lastWidth: number = 0;
  public static lastHeight: number = 0;

  public static PhaserEngineConfig: any;
  public static EngineValues = {
    display: {
      designWidth: 1,
      designHeight: 1,
      responsiveWidth: 1,
      responsiveHeight: 1,
      dpi: 1,
      lastWidth: 1,
      lastHeight: 1,
    },
  };

  constructor() {}

  static getInstance(): ResizeManagerD {
    if (!ResizeManagerD.instance) {
      ResizeManagerD.instance = new ResizeManagerD();
    }
    return ResizeManagerD.instance;
  }

  public onWindowResize() {}

  public drawRect(scene: any) {
    const graphics: Phaser.GameObjects.Graphics = scene.add.graphics();

    const color = 0xffff00;
    const thickness = 4;
    const alpha = 1;
    const w = scene.game.scale.width;
    const h = scene.game.scale.height;

    graphics.clear();
    graphics.lineStyle(thickness, color, alpha);
    graphics.fillStyle(0x220992, 1);
    graphics.strokeRect(5, 5, w - 10, h - 10);
    graphics.fillRect(5, 5, w - 10, h - 10);
    graphics.strokeRect(w / 2 - 150, h / 2 - 150, 300, 300);
  }

  static GetRealScreenSize() {
    const PATCH_INNER_HEIGHT = true;

    let widthCss = window.innerWidth;
    let heightCss = window.innerHeight;

    if (document.documentElement && "clientWidth" in document.documentElement) {
      widthCss = document.documentElement.clientWidth;
      heightCss = document.documentElement.clientHeight;
    }

    let bodyRect = { bottom: 0, top: 0 };
    if (ResizeManagerD.IOSMODE) {
      // Another act out of desperation...
      if (document.documentElement && "getBoundingClientRect" in document.documentElement)
        bodyRect = document.documentElement.getBoundingClientRect();
      else if ("getBoundingClientRect" in document.body)
        bodyRect = document.body.getBoundingClientRect();

      if (bodyRect) {
        //@ts-ignore
        widthCss = bodyRect.right - bodyRect.left;
        heightCss = bodyRect.bottom - bodyRect.top;
      }
    }
    const ret = { w: widthCss, h: heightCss };
    if (PATCH_INNER_HEIGHT) ret.h = window.innerHeight;
    return ret;
  }
  static GetRealScreenHeigth() {
    return ResizeManagerD.GetRealScreenSize().h;
  }
  static GetRealScreenWidth() {
    return ResizeManagerD.GetRealScreenSize().w;
  }

  static init() {
    const EngineValues: any = ResizeManagerD.EngineValues;
    const phaserEngineConfig: any = ResizeManagerD.PhaserEngineConfig;
    if (ResizeManagerD.DESKTOPMODE) {
      //GetOs().desktop) {
      EngineValues.display.designWidth = phaserEngineConfig.scale.width;
      EngineValues.display.designHeight = phaserEngineConfig.scale.height;
    } else {
      const designPixelRatio = phaserEngineConfig.scale.height / phaserEngineConfig.scale.width;
      let deviceWindowRatio = 1;

      if (ResizeManagerD.GetRealScreenHeigth() > ResizeManagerD.GetRealScreenWidth())
        deviceWindowRatio =
          ResizeManagerD.GetRealScreenHeigth() / ResizeManagerD.GetRealScreenWidth();
      else
        deviceWindowRatio =
          ResizeManagerD.GetRealScreenWidth() / ResizeManagerD.GetRealScreenHeigth();

      let newDPI = deviceWindowRatio / designPixelRatio;
      newDPI = Math.min(Math.max(newDPI, 1), 2); // Clamp((newDPI), 1, 2)
      EngineValues.display.dpi = newDPI;
      EngineValues.display.designWidth = phaserEngineConfig.scale.width * EngineValues.display.dpi;
      EngineValues.display.designHeight =
        phaserEngineConfig.scale.height * EngineValues.display.dpi;
    }
  }

  update() {
    const EngineValues: any = ResizeManagerD.EngineValues;

    if (
      ResizeManagerD.GetRealScreenWidth() != EngineValues.display.lastWidth ||
      ResizeManagerD.GetRealScreenHeigth() != EngineValues.display.lastHeight
    ) {
      EngineValues.display.lastWidth = ResizeManagerD.GetRealScreenWidth();
      EngineValues.display.lastHeight = ResizeManagerD.GetRealScreenHeigth();
      ResizeManagerD.getInstance().resize2();
      //drawRect(this);
    }
  }

  resize2() {
    const EngineValues: any = ResizeManagerD.EngineValues;

    const ratioRealWH = ResizeManagerD.GetRealScreenWidth() / ResizeManagerD.GetRealScreenHeigth();
    const ratioDesignHW = EngineValues.display.designHeight / EngineValues.display.designWidth;
    EngineValues.display.responsiveWidth =
      EngineValues.display.designWidth * ratioDesignHW * ratioRealWH; //gdzie ratio wh to BetterDisplayModel.GET_WIDTH() / BetterDisplayModel.GET_HEIGHT()
    EngineValues.display.responsiveHeight = EngineValues.display.designHeight;

    //@ts-ignore
    window.game.scale.setGameSize(
      EngineValues.display.responsiveWidth,
      EngineValues.display.responsiveHeight,
    );
    //@ts-ignore
    ResizeManagerD.getInstance().resize(0, 0, window.curSceneRef);
    //console.log(EngineValues.display)

    /** 
          PLUS 
          if (pAnchorX == 3) pDisplayObj.x = ResponsiveData.responsiveWidth
          if (pAnchorX == 2) pDisplayObj.x = ResponsiveData.responsiveWidth / 2
          if (pAnchorX == 1) pDisplayObj.x = 0
          if (pAnchorY == 3) pDisplayObj.y = ResponsiveData.responsiveHeight
          if (pAnchorY == 2) pDisplayObj.y = ResponsiveData.responsiveHeight / 2
          if (pAnchorY == 1) pDisplayObj.y = 0
        */
  }

  async resize(width: number, height: number, scene: any) {
    //@ts-ignore
    const wgame: any = window.game;
    const EngineValues: any = ResizeManagerD.EngineValues;
    const eWidth: number = EngineValues.display.responsiveWidth;
    const eHeight: number = EngineValues.display.responsiveHeight;

    const l_screenData: any = {};

    wgame.canvas.getBoundingClientRect();

    if (ResizeManagerD.RESIZEMODE) {
      l_screenData.innerWidth = eWidth;
      l_screenData.innerHeight = eHeight;
    } else {
      l_screenData.innerWidth = eWidth;
      l_screenData.innerHeight = eHeight;
      //document.documentElement.clientHeight+Math.abs(relsvg.top);
    }
    ResizeManagerD.lastHeight = eHeight;
    //l_screenData.innerHeight;
    ResizeManagerD.lastWidth = eWidth;

    //@ts-ignore
    l_screenData.scaleWidth = l_screenData.innerWidth / scene.game.bm.moonEngineBootVals.gameWidth;
    //@ts-ignore
    l_screenData.scaleHeight =
      l_screenData.innerHeight / scene.game.bm.moonEngineBootVals.gameHeight;

    if (l_screenData.scaleWidth > l_screenData.scaleHeight) {
      l_screenData.higherScale = l_screenData.scaleWidth;
      l_screenData.lowerScale = l_screenData.scaleHeight;
    } else {
      l_screenData.higherScale = l_screenData.scaleHeight;
      l_screenData.lowerScale = l_screenData.scaleWidth;
    }

    l_screenData.multiplierWidth = 1 / l_screenData.scaleWidth;
    l_screenData.multiplierHeight = 1 / l_screenData.scaleHeight;

    if (l_screenData.multiplierWidth > l_screenData.multiplierHeight) {
      l_screenData.higherMultiplier = l_screenData.multiplierWidth;
      l_screenData.lowerMultiplier = l_screenData.multiplierHeight;
    } else {
      l_screenData.higherMultiplier = l_screenData.multiplierHeight;
      l_screenData.lowerMultiplier = l_screenData.multiplierWidth;
    }

    l_screenData.newScale = l_screenData.lowerScale;
    l_screenData.reverseNewScale = 1 / l_screenData.newScale;

    //pass data
    l_screenData.screenScaleForGame = l_screenData.newScale;
    l_screenData.screenMaxWidthForGame = l_screenData.innerWidth * l_screenData.higherMultiplier;
    l_screenData.screenMaxHeightForGame = l_screenData.innerHeight * l_screenData.higherMultiplier;

    ResizeManagerD.showRotationScreen(scene);

    const screenData = l_screenData;

    //@ts-ignore
    const m_layer_basic: Phaser.GameObjects.Container = scene.m_layer_basic;
    m_layer_basic.setScale(screenData.screenScaleForGame);
    m_layer_basic.setPosition(0, 0);

    scene.lastC22 = scene.m_layer_cover22.y;
    //@ts-ignore
    scene.m_layer_cover22.setPosition(
      screenData.screenMaxWidthForGame / 2,
      screenData.screenMaxHeightForGame / 2,
    );

    if (scene.m_layer_cover22Top) {
      scene.m_layer_cover22Top.setPosition(
        screenData.screenMaxWidthForGame / 2,
        screenData.screenMaxHeightForGame / 2,
      );
    }
    //@ts-ignore
    scene.m_layer_cover00.x = 0;
    //@ts-ignore
    scene.m_layer_cover00.y = 0;
    //this.m_layer_cover00.setDisplaySize(screenData.screenMaxWidthForGame,screenData.screenMaxHeightForGame);

    //@ts-ignore
    scene.m_layer_cover33.x = screenData.screenMaxWidthForGame;
    //@ts-ignore
    scene.m_layer_cover33.y = screenData.screenMaxHeightForGame;
    //let sceneA:Phaser.Scene;
    //scene.cameras.resize(screenData.innerWidth,screenData.innerHeight);
    if (ResizeManagerD.NONEMODE) {
      if (
        scene.game.renderer.width != screenData.innerWidth ||
        scene.game.renderer.height != screenData.innerHeight
      ) {
        scene.game.renderer.resize(
          screenData.innerWidth,
          screenData.innerHeight /*+Math.abs(ResizeManager.getTop())*/,
        );
        scene.cameras.resize(
          screenData.innerWidth,
          screenData.innerHeight /*+Math.abs(ResizeManager.getTop())*/,
        );
      }
    }
    if (scene.rotationBG)
      scene.rotationBG.setScale(eWidth / scene.rotationBG.width, eHeight / scene.rotationBG.height);
  }

  public static showRotationScreen(scene: any) {
    const EngineValues: any = ResizeManagerD.EngineValues;
    const eWidth: number = EngineValues.display.responsiveWidth;
    const eHeight: number = EngineValues.display.responsiveHeight;

    if (
      GameStatsModel.getInstance().isMobile &&
      ResizeManagerD.getInnerHeight() < window.innerWidth
    ) {
      if (typeof scene.rotationBG == "undefined" || typeof scene.rotationBG.scene == "undefined") {
        scene.rotationBG = scene.make.image(
          {
            x: eWidth / 2,
            y: eHeight / 2,
            key: "balls",
            frame: "PausedCurtain",
          },
          true,
        );
        try {
          scene.pauseAfterRotation();
        } catch (e) {
          console.log(e);
        }

        scene.rotationBG.setScale(
          eWidth / scene.rotationBG.width,
          eHeight / scene.rotationBG.height,
        );
        scene.rotationBG.setInteractive();
      } else {
        scene.rotationBG.setPosition(eWidth / 2, eHeight / 2);
      }
      if (
        typeof scene.rotationIcon == "undefined" ||
        typeof scene.rotationIcon.scene == "undefined"
      ) {
        scene.rotationIcon = scene.make.image(
          {
            x: eWidth / 2,
            y: eHeight / 2,
            key: "balls",
            frame: "rotate-device",
          },
          true,
        );
      } else {
        scene.rotationIcon.setPosition(eWidth / 2, eHeight / 2);
      }
    } else {
      if (
        typeof scene.rotationIcon != "undefined" &&
        typeof scene.rotationIcon.scene != "undefined"
      ) {
        scene.rotationIcon.destroy();
      }
      if (typeof scene.rotationBG != "undefined" && typeof scene.rotationBG.scene != "undefined") {
        scene.rotationBG.destroy();
        try {
          scene.resumeAfterRotation();
        } catch (e) {
          console.log(e);
        }
      }
    }
  }

  public static getInnerHeight(): number {
    //@ts-ignore
    if (window.isIOS) {
      //@ts-ignore
      const relsvg = window.game.canvas.getBoundingClientRect();
      //@ts-ignore
      return relsvg.bottom - relsvg.top;
    }
    return window.innerHeight;
  }

  public static getTop(): number {
    //@ts-ignore
    const relsvg = window.game.canvas.getBoundingClientRect();
    //@ts-ignore
    if (window.isIOS) {
      return relsvg.bottom - relsvg.top;
    }
    //return 2*Math.abs(relsvg.top);
    return 0;
  }

  public static update() {
    //@ts-ignore
    if (typeof window.game != "undefined") {
      //@ts-ignore
      window.game.canvas.getBoundingClientRect();
      if (
        ResizeManagerD.lastWidth != window.innerWidth ||
        ResizeManagerD.lastHeight != ResizeManagerD.getWindowHeight()
      ) {
        //this.debugText.text =  this.debugText.text + "\n update resize";
        //console.log("update resize.orientation");
        //console.log(window.orientation);
        //@ts-ignore
        window.game.scale.resize(
          Math.round(window.innerWidth),
          //@ts-ignore
          ResizeManagerD.getWindowHeight(),
          //@ts-ignore
          window.game.scene,
        );
      }
    }
  }
  public static getWindowHeight(): number {
    //return ResizeManagerC.getInnerHeight();
    //@ts-ignore
    const relsvg = window.game.canvas.getBoundingClientRect();
    if (window.innerWidth > window.innerHeight) {
      //return Math.round(window.innerHeight+relsvg.top);
      //return window.innerHeight;
      return Math.round(window.innerHeight + Math.abs(relsvg.top));
    } else {
      //return Math.round(window.innerHeight-relsvg.top/2);
      return Math.round(window.innerHeight + Math.abs(relsvg.top));
      //return window.innerHeight;
    }
  }

  public initialize(scene: any) {
    //@ts-ignore
    window.game = scene.game;

    scene.m_layer_basic = scene.make.container({}, true);
    scene.m_layer_cover22 = scene.make.container({}, false);
    scene.m_layer_cover00 = scene.make.container({}, false);
    scene.m_layer_cover33 = scene.make.container({}, false);
    scene.m_layer_basic.add(scene.m_layer_cover00);
    scene.m_layer_basic.add(scene.m_layer_cover22);
    scene.m_layer_basic.add(scene.m_layer_cover33);
    scene.game.curSceneRef = scene;
  }
}
