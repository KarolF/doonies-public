import { MenuScene } from "../scenes/MenuScene";

export class AnimationFactory {
  private static instance: AnimationFactory;
  public scene!: MenuScene;

  static getInstance() {
    if (!AnimationFactory.instance) {
      AnimationFactory.instance = new AnimationFactory();
    }
    return AnimationFactory.instance;
  }

  createCustomAnim(key: string, prefix: string, start: number, end: number) {
    this.scene.anims.create({
      key: key,
      frameRate: 10,
      frames: this.scene.anims.generateFrameNames("balls", {
        prefix: prefix,
        start: start,
        end: end,
      }),
      repeat: -1,
    });
  }

  createBallsAnimations(scene: MenuScene) {
    this.scene = scene;
    console.log(" create animation bams");

    this.createCustomAnim("bams", "KulaZoltaBams_F00", 11, 22);
    this.createCustomAnim("brown", "Brown00", 31, 60);
    this.createCustomAnim("fogger", "Fogger00", 61, 90);
    this.createCustomAnim("chicken", "Chicken00", 61, 90);
    this.createCustomAnim("snow", "Snow00", 61, 90);
    this.createCustomAnim("tomato", "Tomato00", 61, 90);
    this.createCustomAnim("blue", "Blue00", 61, 90);
  }

  createButtonAnimations(scene: MenuScene) {
    scene.anims.create({
      key: "btnPlay",
      frameRate: 2,
      repeat: -1,
      frames: [
        { key: "balls", frame: "Tap_0001" },
        { key: "balls", frame: "Tap_0002" },
      ],
    });

    scene.anims.create({
      key: "soundBtnAnim",
      frameRate: 10,
      frames: [
        { key: "balls", frame: "MusicOn" },
        { key: "balls", frame: "MusicOff" },
      ],
    });

    scene.anims.create({
      key: "pauseBtnAnim",
      frameRate: 10,
      frames: [
        { key: "balls", frame: "Btn_Pause" },
        { key: "balls", frame: "Btn_Pause" },
      ],
    });
  }
}
