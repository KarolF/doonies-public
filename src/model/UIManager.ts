import { PhysicsScene } from "../scenes/PhysicsScene";

export class UIManager {
  private static instance: UIManager;

  constructor() {}

  static getInstance() {
    if (!UIManager.instance) {
      UIManager.instance = new UIManager();
      // ... any one time initialization goes here ...
    }
    return UIManager.instance;
  }

  public static waitForMs(ms: number) {
    return new Promise((r: any) => {
      if (ms > 0) {
        setTimeout(r, ms);
      } else {
        r();
      }
    });
  }

  public createParticles(scene: PhysicsScene, minimal: boolean = true, offsetY: number = 0) {
    console.log("createParticles");

    const mScale: number = window.innerWidth / 640 / 2; //1.2*scene.m_layer_basic.scale*scene.m_layer_cover22.scale;
    let maxParticles: number = 50;
    let speed: any = { min: 1200 * mScale, max: 3600 * mScale };
    let angle2: any = { min: 120 + 180, max: 170 + 180 };
    const pscale: any = { start: 0.4 * Math.pow(mScale, 1.1), end: 0 };
    //let x:number = scene.m_layer_cover22.x*scene.m_layer_basic.scale+scene.m_layer_basic.x-scene.redCurtain.width/2;
    //let x2:number = scene.m_layer_cover22.x*scene.m_layer_basic.scale+scene.m_layer_basic.x+scene.redCurtain.width/2;
    let x2: number = -400;
    //let y:number = 0;
    let y: number = 400; //-1385/2+offsetY;
    const createNew: boolean = true;
    if (minimal) {
      if (offsetY == 0) y = 0;

      x2 = 0;
      angle2 = { min: 200, max: 340 };
      maxParticles = 20;
      speed = { min: 1200 * Math.pow(mScale, 1.1), max: 3600 * Math.pow(mScale, 1.1) };
    }

    if (!scene.confParticlesArr) {
      scene.confParticlesArr = [];
      scene.confEmittersArr = [];
    }
    if (createNew) {
      for (let i: number = 1; i < 6; i++) {
        const frameName: string = "Star";
        //@ts-ignore
        scene.confettiParticles = scene.add.particles("balls", frameName);
        scene.m_layer_cover22.add(scene.confettiParticles);
        console.log(i);
        //@ts-ignore

        const emitter: Phaser.GameObjects.Particles.ParticleEmitter =
          scene.confettiParticles.createEmitter({
            frame: frameName,
            x: x2,
            y: y,
            lifespan: 2000,
            speed: speed,
            angle: angle2,
            gravityY: 1300,
            maxParticles: maxParticles,
            scale: pscale,
            quantity: 16,
            //@ts-ignore
            particleClass: ConParticle,
          });

        /*emitter = scene.confettiParticles.createEmitter(
                {
                    frame: frameName,
                    x: x,
                    y: y,
                    lifespan: 2000,
                    speed: speed,
                    angle: angle,
                    gravityY: 1300,
                    maxParticles:maxParticles, 
                    scale: pscale,
                    quantity: 16,
                    //@ts-ignore
                    particleClass:ConParticle
                });*/
        scene.confParticlesArr.push(scene.confettiParticles);
        scene.confEmittersArr.push(emitter);
      }
    } else {
      for (let i: number = 1; i < scene.confParticlesArr.length + 1; i++) {
        console.log("start");
        //console.log(scene.confEmittersArr[i]);
        const frameName: string = "Star";
        scene.confettiParticles = scene.confParticlesArr[i - 1];
        scene.m_layer_cover22.bringToTop(scene.confettiParticles);

        scene.confettiParticles.createEmitter({
          frame: frameName,
          x: x2,
          y: y,
          lifespan: 2000,
          speed: speed,
          angle: angle2,
          gravityY: 1300,
          maxParticles: maxParticles,
          scale: pscale,
          quantity: 16,
          //@ts-ignore
          particleClass: ConParticle,
        });

        scene.confettiParticles.emitParticleAt(x2, y);
        /*let emit2:Phaser.GameObjects.Particles.ParticleEmitter = scene.confettiParticles.createEmitter(
                    {
                        frame: frameName,
                        x: x2,
                        y: y,
                        lifespan: 2000,
                        speed: speed,
                        angle: angle2,
                        gravityY: 1300,
                        maxParticles:maxParticles, 
                        scale: pscale,
                        quantity: 16,
                        //@ts-ignore
                        particleClass:ConParticle
                    });*/
      }
    }
  }
}

class ConParticle extends Phaser.GameObjects.Particles.Particle {
  public t: number = 0;
  public i: number = 0;
  public decay: number = 0;
  constructor(emitter: Phaser.GameObjects.Particles.ParticleEmitter) {
    super(emitter);

    this.t = 0;
    this.i = 0;
    this.decay = 120 + Math.random() * 30;
  }

  update(delta: number, step: number, processors: any[]): boolean {
    const result = super.update(delta, step, processors);

    this.t += delta;

    this.i++;

    if (this.i > 5) {
      this.velocityX = (this.velocityX * this.decay) / 200;
      this.velocityY = (this.velocityY * this.decay) / 200;
      //this.maxVelocityY=Math.max(this.maxVelocityY*0.9,150);
    }

    //this.alpha = this.i/17;

    this.t -= step;

    return result;
  }
}
