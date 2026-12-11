import { MenuScene } from "../scenes/MenuScene";
import { GameStatsModel } from "./GameStatsModel";

export class SoundPlayer {
  public currentScene!: any;
  public isMusicPlaying: boolean = false;
  public musicStarted: boolean = false;
  public wasMusicPlaying: boolean = false;
  public decodedAll!: boolean;
  public markers!: object[];
  public markersMap: object = {};
  public wasMuted: boolean = false;
  public sounds: any = {};
  public soundConfigs: any = {};
  public debugMode: boolean = false;
  public focusListenersAdded: boolean = false;
  private static instance: SoundPlayer;

  constructor() {}

  static getInstance() {
    if (!SoundPlayer.instance) {
      SoundPlayer.instance = new SoundPlayer();
    }
    return SoundPlayer.instance;
  }

  setSoundEnabled(enabled: boolean) {
    this.isMusicPlaying = enabled;
    window.localStorage.setItem("dnsSoundEnabled", this.isMusicPlaying ? "true" : "false");
  }

  loadSoundEnabled() {
    this.isMusicPlaying = window.localStorage.getItem("dnsSoundEnabled") == "false" ? false : true;
  }

  onFocusMute() {
    this.wasMusicPlaying = this.isMusicPlaying;
    this.currentScene.game.sound.stopAll();
  }

  onFocusResumeUnmute() {
    this.isMusicPlaying = this.wasMusicPlaying;
    if (this.wasMusicPlaying) {
      this.playSound("dooniesmusic", { volume: 0.5, loop: true });
      if (
        typeof this.currentScene != "undefined" &&
        typeof this.currentScene.playerBall != "undefined" &&
        typeof this.currentScene.playerBall.ballPhys != "undefined" &&
        typeof this.currentScene.playerBall.ballPhys.body != "undefined" &&
        typeof this.currentScene.playerBall.ballPhys.body.velocity != "undefined"
      ) {
        if (
          Math.abs(this.currentScene.playerBall.ballPhys.body.velocity.x) +
            Math.abs(this.currentScene.playerBall.ballPhys.body.velocity.y) >
          0
        ) {
          this.playSound("marbleroll", { volume: 0.5 });
        }
      }
      //this.level.sound.playAudioSprite('sfx', 'music', {volume:0.4});
    }
    this.wasMusicPlaying = false;
  }

  setRate(name: string, rate: number) {
    if (this.sounds[name]) this.sounds[name].setDetune(-3000 + rate * 3000);
  }
  setVolume(name: string, volume: number) {
    if (this.sounds[name]) this.sounds[name].setVolume(volume);
  }

  stopSound(name: string) {
    //console.log("stop sound: " + name);
    if (this.sounds[name]) {
      this.sounds[name].pause();
    }
  }

  playSound(soundName: string, configObj: any = null) {
    console.log("play sound: " + soundName);
    if (!this.isMusicPlaying) return;

    if (this.debugMode) {
      //@ts-ignore
      window.input.defaultValue = window.input.defaultValue + " playsound ";
    }
    //return;
    try {
      if (GameStatsModel.getInstance().isIE11 && !this.currentScene.isIOSSound) {
        console.log("isIE11 true");
        if (soundName == "dooniesmusic") {
          if (typeof configObj !== "undefined")
            this.currentScene.sound.playAudioSprite("sfx", soundName, configObj);
          else this.currentScene.sound.playAudioSprite("sfx", soundName);
        }
      }
      if (!GameStatsModel.getInstance().isIE11 && this.musicStarted) {
        if (soundName == "dooniesmusic") {
          this.currentScene.sound.play(soundName, this.soundConfigs[soundName]);
        } else if (!this.currentScene.isIOSSound) {
          this.sounds[soundName].play();
        }
      }
    } catch (e) {
      console.log(" play sound error ");
      console.log(e);
      if (this.debugMode) {
        //@ts-ignore
        window.input.defaultValue = window.input.defaultValue + " ps error " + e.message;
      }
    }
  }

  onUp() {
    console.log("sp onup");
    if (!this.currentScene.isIOSSound && !this.musicStarted && this.isMusicPlaying) {
      //this.level.sound.play('Music');
      this.musicStarted = true;
      this.playSound("dooniesmusic", { volume: 0.4, loop: true });
      //this.level.sound.playAudioSprite('sfx', 'music', {volume:0.4});
    }
  }

  onDown() {
    console.log("sp ondown");
    if (this.currentScene.isIOSSound && !this.musicStarted && this.isMusicPlaying) {
      //this.level.sound.play('Music');
      this.musicStarted = true;
      this.playSound("dooniesmusic", { volume: 0.4, loop: true });
      //this.level.sound.playAudioSprite('sfx', 'music', {volume:0.4});
    }
  }

  addSound(name: string, volume: number = 1, isLooped: boolean = false) {
    //@ts-ignore
    const scene: Phaser.Scene = this.currentScene;
    this.sounds[name] = scene.game.sound.add(name, { volume: volume, loop: isLooped });
    this.soundConfigs[name] = { volume: volume, loop: isLooped };
  }

  create(scene: any) {
    try {
      this.currentScene = scene;
      if (this.debugMode) {
        //@ts-ignore
        window.input.defaultValue = window.input.defaultValue + " soundsPlayer create1 ";
      }

      if (!GameStatsModel.getInstance().isIE11) {
        if (this.currentScene.debugMode) {
          //@ts-ignore
          window.input.defaultValue = window.input.defaultValue + " isIE11 false ";
        }
        //@ts-ignore
        if (this.currentScene.isIOSSound) {
          if (this.currentScene.debugMode) {
            //@ts-ignore
            window.input.defaultValue = window.input.defaultValue + " isIOS true ";
          }
        }
        this.addSound("marble_hit1");
        this.addSound("marble_hit2", 0.7);
        this.addSound("marble_hit3");
        this.addSound("puck");
        this.addSound("glasssmash");
        this.addSound("swoosh");
        this.addSound("saw_single");
        this.addSound("marbleroll", 0.4, true);
        this.addSound("dooniesmusic", 0.4, true);
        this.decodedCallback = function () {
          this.decodedAll = true;
          console.log("decodedCallback");
        };
      }

      if (this.debugMode) console.log("sounds player create");
      this.musicStarted = false;
      this.isMusicPlaying = false;
      if (MenuScene.saveSoundScoreMode) this.loadSoundEnabled();
      else this.isMusicPlaying = true;

      if (this.debugMode) {
        //@ts-ignore
        window.input.defaultValue = window.input.defaultValue + " soundsPlayer create2 ";
      }
      this.musicStarted = true;
    } catch (e) {
      console.log("Sound player init error");
    }
  }

  decodedCallback() {}
}
