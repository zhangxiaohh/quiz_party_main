import { describe, it, expect, beforeEach, vi } from 'vitest';
import { StorageService } from '@/utils/storage';
import type { LeaderboardEntry } from '@/types';

// 模拟 localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
};

// 将模拟的 localStorage 赋值给全局对象
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('StorageService', () => {
  // 在每个测试用例执行之前都会运行一下
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('getUserName', () => {
    it('should return username when it exists in localStorage', () => {
      // 模拟 localStorage.getItem 返回用户名
      localStorageMock.getItem.mockReturnValue('张三');

      const result = StorageService.getUserName();

      expect(localStorageMock.getItem).toHaveBeenCalledWith('userName');
      expect(result).toBe('张三');
    });

    it('should return null when username does not exist', () => {
      // 模拟 localStorage.getItem 返回 null
      localStorageMock.getItem.mockReturnValue(null);

      const result = StorageService.getUserName();

      expect(localStorageMock.getItem).toHaveBeenCalledWith('userName');
      expect(result).toBeNull();
    });
  });

  describe('setUserName', () => {
    it('should save username to localStorage', () => {
      const userName = '李四';

      StorageService.setUserName(userName);

      expect(localStorageMock.setItem).toHaveBeenCalledWith('userName', userName);
    });
  });

  describe('getScore', () => {
    it('should return parsed score when it exists in localStorage', () => {
      // 模拟 localStorage 中存储的分数
      localStorageMock.getItem.mockReturnValue('85');

      const result = StorageService.getScore();

      expect(localStorageMock.getItem).toHaveBeenCalledWith('score');
      expect(result).toBe(85);
    });

    it('should return 0 when score does not exist', () => {
      localStorageMock.getItem.mockReturnValue(null);

      const result = StorageService.getScore();

      expect(localStorageMock.getItem).toHaveBeenCalledWith('score');
      expect(result).toBe(0);
    });
  });

  describe('setScore', () => {
    it('should save score to localStorage as JSON string', () => {
      const score = 95;

      StorageService.setScore(score);

      expect(localStorageMock.setItem).toHaveBeenCalledWith('score', JSON.stringify(score));
    });
  });

  describe('getLeaderboard', () => {
    it('should return parsed leaderboard when it exists', () => {
      const mockLeaderboard: LeaderboardEntry[] = [
        { userName: '张三', image: 'image1.jpg', name: '角色1', score: 90 },
        { userName: '李四', image: 'image2.jpg', name: '角色2', score: 85 },
      ];

      localStorageMock.getItem.mockReturnValue(JSON.stringify(mockLeaderboard));

      const result = StorageService.getLeaderboard();

      expect(localStorageMock.getItem).toHaveBeenCalledWith('leaderboard');
      expect(result).toEqual(mockLeaderboard);
    });

    it('should return empty array when leaderboard does not exist', () => {
      localStorageMock.getItem.mockReturnValue(null);

      const result = StorageService.getLeaderboard();

      expect(localStorageMock.getItem).toHaveBeenCalledWith('leaderboard');
      expect(result).toEqual([]);
    });
  });
  describe('setLeaderboard', () => {
    it('should save leaderboard to localStorage as JSON string', () => {
      const mockLeaderboard: LeaderboardEntry[] = [
        { userName: '王五', image: 'image3.jpg', name: '角色3', score: 100 },
      ];

      StorageService.setLeaderboard(mockLeaderboard);

      expect(localStorageMock.setItem).toHaveBeenCalledWith('leaderboard', JSON.stringify(mockLeaderboard));
    });
  });

  describe('addToLeaderboard', () => {
    it('should add new entry to existing leaderboard', () => {
      const existingLeaderboard: LeaderboardEntry[] = [
        { userName: '张三', image: 'image1.jpg', name: '角色1', score: 90 },
      ];
      const newEntry: LeaderboardEntry = {
        userName: '赵六',
        image: 'image4.jpg',
        name: '角色4',
        score: 95,
      };

      // 模拟获取现有排行榜数据
      localStorageMock.getItem.mockReturnValue(JSON.stringify(existingLeaderboard));

      StorageService.addToLeaderboard(newEntry);

      // 验证先获取了现有数据
      expect(localStorageMock.getItem).toHaveBeenCalledWith('leaderboard');

      // 验证保存了包含新条目的完整排行榜
      const expectedLeaderboard = [...existingLeaderboard, newEntry];
      expect(localStorageMock.setItem).toHaveBeenCalledWith('leaderboard', JSON.stringify(expectedLeaderboard));
    });

    it('should add entry to empty leaderboard', () => {
      const newEntry: LeaderboardEntry = {
        userName: '新用户',
        image: 'new-image.jpg',
        name: '新角色',
        score: 80,
      };

      // 模拟空的排行榜
      localStorageMock.getItem.mockReturnValue(null);

      StorageService.addToLeaderboard(newEntry);

      expect(localStorageMock.getItem).toHaveBeenCalledWith('leaderboard');
      expect(localStorageMock.setItem).toHaveBeenCalledWith('leaderboard', JSON.stringify([newEntry]));
    });
  });
});
