import type { LeaderboardEntry } from '@/types';

// 将本地存储代码进行封装
export class StorageService {
  //static这样写能直接调用方法，不用创建实例
  //用户名
  static getUserName(): string | null {
    return localStorage.getItem('userName');
  }

  static setUserName(name: string): void {
    localStorage.setItem('userName', name);
  }

  //获取分数
  static getScore(): number {
    const score = localStorage.getItem('score');
    return score ? JSON.parse(score) : 0;
  }

  //设置分数
  static setScore(score: number): void {
    localStorage.setItem('score', JSON.stringify(score));
  }

  // 排行榜
  static getLeaderboard(): LeaderboardEntry[] {
    const data = localStorage.getItem('leaderboard');
    return data ? JSON.parse(data) : [];
  }

  static setLeaderboard(leaderboard: LeaderboardEntry[]): void {
    localStorage.setItem('leaderboard', JSON.stringify(leaderboard));
  }

  //添加一条数据到排行榜上
  static addToLeaderboard(entry: LeaderboardEntry): void {
    //获取现有的排行榜数据
    const leaderboard = this.getLeaderboard();
    //把新的条目追加到数组的末尾
    leaderboard.push(entry);
    this.setLeaderboard(leaderboard);
  }
}