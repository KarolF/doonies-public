import Phaser from "phaser";
import { ResizeManagerD } from "./model/ResizeManagerD";
import { LoadScene } from "./scenes/LoadScene";
import { MenuScene } from "./scenes/MenuScene";
import { PhysicsScene } from "./scenes/PhysicsScene";

let renderType: number = Phaser.AUTO;
//@ts-ignore
window.isIPad = /iPad/.test(navigator.userAgent) && !window.MSStream;
//@ts-ignore
if (window.isIPad) {
  renderType = Phaser.CANVAS;
}

//@ts-ignore
//@ts-ignore
window.mobileAndTabletCheck = function (): boolean {
  const ua = navigator.userAgent;

  return (
    /Android|iPhone|iPad|iPod|Mobile|Tablet|Kindle|Silk/i.test(ua) ||
    (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1)
  );
};
//@ts-ignore
window.bm_c2_msieversion = function () {
  let rv = 0; // Return value assumes failure.

  if (navigator.appName == "Microsoft Internet Explorer") {
    const ua = navigator.userAgent,
      re = new RegExp("MSIE ([0-9]{1,}[\\.0-9]{0,})");

    if (re.exec(ua) !== null) {
      rv = 1;
    }
  }
  //@ts-ignore
  if (!!window.MSInputMethodContext && !!document.documentMode) {
    // This is IE11

    rv = 1;
  }

  if (/Edge\/\d./i.test(navigator.userAgent)) {
    // This is Microsoft Edge
    rv = 2;
  }

  return rv;
};

const config = {
  type: renderType,
  parent: "game-container",
  transparent: true,
  scale: {
    width: 640,
    height: 1050,
    min: {
      width: 135,
      height: 240,
    },
    max: {
      width: 2160 * 2,
      height: 3840 * 2,
    },
    roundPixels: true,
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  physics: {
    default: "matter",
    matter: {
      debug: false,
      //debugBodyColor: 0x000000,
      gravity: 0,
    },
  },
  scene: [LoadScene, MenuScene, PhysicsScene],
};

ResizeManagerD.PhaserEngineConfig = config;
//@ts-ignore
const game = new Phaser.Game(config);
//@ts-ignore
game.bm = {};
//@ts-ignore
game.bm.moonEngineBootVals = {
  scalingEnabled: true,
  gameWidth: 600,
  gameHeight: 960,
  gameOrientation: "Portrait",
  allowOrientationScreen: true,
  allowOSSettingsOverrideRotationScreen: true,
  tweensEnabled: true,
};
//@ts-ignore
window.game = game;

export default game;
