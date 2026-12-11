import { PhysicsScene } from "../scenes/PhysicsScene";

export class Utils {
  private static instance: Utils;

  constructor() {}

  static getInstance() {
    if (!Utils.instance) {
      Utils.instance = new Utils();
      // ... any one time initialization goes here ...
    }
    return Utils.instance;
  }

  static shuffleArray(array: any) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = array[i];
      array[i] = array[j];
      array[j] = temp;
    }
  }

  static getLocalX(arg: any, scene: PhysicsScene): number {
    let x: number;
    if (typeof arg == "number")
      x = arg; ///scene.m_layer_basic.scale;
    else x = arg.x / scene.m_layer_basic.scale;

    return x - scene.m_layer_basic.x - scene.m_layer_cover22.x; //
  }

  static getGlobalX(arg: any, scene: PhysicsScene): number {
    //console.log("typeof(arg): " + typeof(arg));
    let x: number;
    if (typeof arg == "number") x = arg * scene.m_layer_basic.scale;
    else x = arg.x * scene.m_layer_basic.scale;

    return x + scene.m_layer_basic.x + scene.m_layer_cover22.x * scene.m_layer_basic.scale;
  }

  static getGlobalY(arg: any, scene: PhysicsScene): number {
    let y: number;
    if (typeof arg == "number") y = arg * scene.m_layer_basic.scale;
    else y = arg.y * scene.m_layer_basic.scale;

    return y + scene.m_layer_basic.y + scene.m_layer_cover22.y * scene.m_layer_basic.scale;
  }
}
