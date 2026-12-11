import { MenuScene } from "../scenes/MenuScene";

export class GameStatsModel {
  public totalPoints: number = 0;
  public currentScore: number = 0;
  public lastUnlockedNum: number = 1;
  public lastUnlockedShownNum: number = 1;
  public lastTotalPointsShowed: number = 0;
  public currentBallSelected: number = 1;
  public progressData!: any;
  public DOONIES_HIGHSCORE: string = "DOONIES_HIGHSCORE";
  public DOONIES_TOTALPOINTS: string = "DOONIES_TOTALPOINTS";
  public DOONIES_BALLSELECTED: string = "DOONIES_BALLSELECTED";
  public isIE11: boolean = false;
  public isMobile: boolean = false;
  public loadedData: { highscore: number } = {
    highscore: 0,
  };
  private static instance: GameStatsModel;

  constructor() {
    this.progressData = {
      ball1: {
        name: "brown",
        points: 0,
        iconName: "Brown0060",
      },
      ball2: {
        name: "fogger",
        points: 10,
        //points:2,
        iconName: "Fogger0061",
      },
      ball3: {
        name: "chicken",
        points: 30,
        //points:4,
        iconName: "Chicken0061",
      },
      ball4: {
        name: "snow",
        points: 50,
        //points:6,
        iconName: "Snow0061",
      },
      ball5: {
        name: "tomato",
        points: 80,
        //points:8,
        iconName: "Tomato0061",
      },
      ball6: {
        name: "blue",
        points: 120,
        //points:10,
        iconName: "Blue0061",
      },
      ball7: {
        name: "kiss",
        points: 170,
        //points:12,
        iconName: "Kiss0061",
      },
    };
  }

  static getInstance() {
    if (!GameStatsModel.instance) {
      GameStatsModel.instance = new GameStatsModel();
    }
    return GameStatsModel.instance;
  }

  loadDataFromLocalStorage() {
    if (!MenuScene.saveSoundScoreMode) return;
    this.loadedData.highscore = Number(window.localStorage.getItem(this.DOONIES_HIGHSCORE) || "0");
    if (window.localStorage.getItem(this.DOONIES_TOTALPOINTS) != null) {
      this.totalPoints = Number(window.localStorage.getItem(this.DOONIES_TOTALPOINTS));
      this.currentBallSelected = Number(window.localStorage.getItem(this.DOONIES_BALLSELECTED));
      this.lastTotalPointsShowed = this.totalPoints;
      this.refreshLastUnlockedNum();
      this.lastUnlockedShownNum = this.lastUnlockedNum;
    }
  }

  public refreshLastUnlockedNum() {
    let maxBallNum: number = 1;
    for (let i: number = 1; i < 8; i++) {
      if (this.progressData["ball" + i]["points"] <= this.totalPoints) maxBallNum = i;
    }
    this.lastUnlockedNum = maxBallNum;
  }

  public getUnlockedBallIcon(num: number): string {
    return this.progressData["ball" + num]["iconName"] as string;
  }

  public getCurrentBallProgress(points: number): number {
    let progress: number = 0;

    if (this.lastUnlockedShownNum == 1) {
      return points / this.progressData["ball2"]["points"];
    } else if (this.lastUnlockedShownNum == 7) {
      return 0;
    } else {
      const prog0: number = this.progressData["ball" + this.lastUnlockedShownNum]["points"];
      const prog1: number = this.progressData["ball" + (this.lastUnlockedShownNum + 1)]["points"];
      progress = (points - prog0) / (prog1 - prog0);
      return Math.min(progress, 1);
    }
  }
}
