import { SoundPlayer } from "../model/SoundPlayer";

export class BasicScene extends Phaser.Scene {
  public m_layer_basic!: Phaser.GameObjects.Container;
  public m_layer_cover22!: Phaser.GameObjects.Container;
  public m_layer_cover22Top!: Phaser.GameObjects.Container;
  public m_layer_cover00!: Phaser.GameObjects.Container;
  public m_layer_cover33!: Phaser.GameObjects.Container;

  public debugMode: boolean = false;
  public isIE11: boolean = false;
  public isIOS: boolean = false;
  public isIOSSound: boolean = false;

  public isPaused: boolean = false;
  public isRotationPaused: boolean = false;
  public seenHTP: boolean = false;

  bg1!: Phaser.GameObjects.Image;
  bg2!: Phaser.GameObjects.Image;
  bg3!: Phaser.GameObjects.Image;

  mouseStartX!: number;
  mouseStartY!: number;
  mouseEndX!: number;
  mouseEndY!: number;

  constructor(key: string) {
    super({ key });
  }

  initContainers() {
    this.m_layer_basic = this.make.container({}, true);

    this.m_layer_cover22 = this.make.container({}, false);
    this.m_layer_cover00 = this.make.container({}, false);
    this.m_layer_cover33 = this.make.container({}, false);
    this.m_layer_cover22Top = this.make.container({}, false);
    this.m_layer_basic.add(this.m_layer_cover00);
    this.m_layer_basic.add(this.m_layer_cover22);
    this.m_layer_basic.add(this.m_layer_cover33);
    this.m_layer_basic.add(this.m_layer_cover22Top);
  }

  create() {}

  initOnFocus() {
    (function () {
      let hidden = "hidden";

      console.log("initOnFocus");
      // Standards:
      if (hidden in document) document.addEventListener("visibilitychange", onchange);
      else if ((hidden = "mozHidden") in document)
        document.addEventListener("mozvisibilitychange", onchange);
      else if ((hidden = "webkitHidden") in document)
        document.addEventListener("webkitvisibilitychange", onchange);
      else if ((hidden = "msHidden") in document)
        document.addEventListener("msvisibilitychange", onchange);
      // IE 9 and lower:
      else if ("onfocusin" in document) {
        //@ts-ignore
        document.onfocusin = document.onfocusout = onchange;
      }
      // All others:
      else window.onpageshow = window.onpagehide = window.onfocus = window.onblur = onchange;

      SoundPlayer.getInstance().focusListenersAdded = true;

      //@ts-ignore
      function onchange(evt) {
        console.log("onchange");
        if (!SoundPlayer.getInstance().currentScene.firstFocusSkipped) {
          //if(SoundPlayer.getInstance().currentScene.debugMode)
          //    window.input.defaultValue = window.input.defaultValue+" test firstFocusSkipped ";
          SoundPlayer.getInstance().currentScene.firstFocusSkipped = true;
          return;
        }

        //if(window.game.scene.debugMode)
        console.log(evt);
        const v = "visible",
          h = "hidden",
          evtMap = {
            focus: v,
            focusin: v,
            pageshow: v,
            blur: h,
            focusout: h,
            pagehide: h,
          };

        evt = evt || window.event;
        if (evt.type in evtMap) {
          //@ts-ignore
          document.body.className = evtMap[evt.type];
        } else {
          //@ts-ignore
          document.body.className = document[hidden] ? "hidden" : "visible";
        }

        //@ts-ignore
        if (!SoundPlayer.getInstance().currentScene.isPaused)
          SoundPlayer.getInstance().currentScene.gotoPause(); //!document[hidden]);

        //@ts-ignore
        SoundPlayer.getInstance().onFocusMute();
      }

      //@ts-ignore
      // set the initial state (but only if browser supports the Page Visibility API)
      if (document[hidden] !== undefined) {
        //@ts-ignore
        onchange({ type: document[hidden] ? "blur" : "focus" });
      }
    })();
  }
}
