export class ButtonManager {
  public static instance: ButtonManager;

  public tweenArr!: Phaser.Tweens.Tween[];
  public onStartCallback!: any;

  constructor() {}
  static getInstance(): ButtonManager {
    if (!ButtonManager.instance) {
      ButtonManager.instance = new ButtonManager();
      ButtonManager.instance.tweenArr = [];
    }
    return ButtonManager.instance;
  }

  clearTweens(): any {
    for (const tween of this.tweenArr) {
      //@ts-ignore
      if (tween instanceof Phaser.Tweens.Tween) {
        //@ts-ignore
        tween.remove();
      }
    }
    console.log(this.tweenArr.length);
    this.tweenArr.length = 0;
  }

  public setupTween(
    sprite: Phaser.GameObjects.Image,
    scene: Phaser.Scene,
    deltaX: number,
    deltaY: number,
    duration: number,
  ) {
    sprite.x = sprite.x - deltaX;
    sprite.y = sprite.y - deltaY;
    const tween: Phaser.Tweens.Tween = scene.add.tween({
      targets: sprite,
      x: sprite.x + deltaX,
      y: sprite.y + deltaY,
      duration: duration,
      ease: "Cubic",
      onComplete: this.onDefComplete,
    });

    this.tweenArr.push(tween);
  }

  public setupAlphaTween(
    sprite: Phaser.GameObjects.Image,
    scene: Phaser.Scene,
    destAlpha: number,
    duration: number,
    startDelay: number = 0,
  ) {
    let tween: Phaser.Tweens.Tween;
    if (typeof this.onStartCallback != "undefined") {
      tween = scene.add.tween({
        targets: sprite,
        alpha: destAlpha,
        duration: duration,
        ease: "Cubic",
        delay: startDelay,
        onStart: this.onStartCallback,
        onComplete: this.onDefComplete,
      });
    } else {
      tween = scene.add.tween({
        targets: sprite,
        alpha: destAlpha,
        duration: duration,
        ease: "Cubic",
        delay: startDelay,
        onComplete: this.onDefComplete,
      });
    }

    this.tweenArr.push(tween);
    return tween;
  }

  public onDefComplete(arg1: any) {
    ButtonManager.getInstance().tweenArr.splice(
      ButtonManager.getInstance().tweenArr.indexOf(arg1),
      1,
    );
    //@ts-ignore
    arg1.remove();
  }

  public setupButton(button: any) {
    button.setInteractive();

    button.on("pointerover", (button.onPointerOver = function () {}), button);

    button.on(
      "pointerout",
      (button.onPointerOut = function () {
        //console.log("outaa here");
        this.anims.previousFrame();
      }),
      button,
    );

    button.on(
      "pointerdown",
      () => {
        button.anims.nextFrame();
      },
      button,
    );
  }
}
