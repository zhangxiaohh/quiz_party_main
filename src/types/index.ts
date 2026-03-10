//TS的类型定义
// 角色类型定义
export interface Character {
  id: number;
  name: string;
  image: string;
  summary: string;
  minimumScore: number;
}

// 排行榜条目类型定义
export interface LeaderboardEntry {
  userName: string;        // 用户名
  image: string;
  name: string;
  score: number;
}

// 测验答案类型定义
export interface QuizAnswer {
  id: number;
  title: string;
}

// 测验响应类型定义
export interface QuizResponse {
  win: string;
  lose: string;
}

// 测验类型定义
export interface Quiz {
  id: number;
  title: string;
  items: QuizAnswer[];
  correctAnswer: number;  // 修正拼写
  response: QuizResponse;
}

// 答题状态类型
export type QuizStatus = 'win' | 'lose' | 'timeout' | null;
