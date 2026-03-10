import request from '@/utils/request';
import type { Quiz, Character } from '@/types';

/**
 * 测验相关 API
 */

// 获取所有测验题目
export const getQuizzes = (): Promise<Quiz[]> => {
  return request({
    url: '/api/quizzes',
    method: 'GET',
  });
};

// 获取所有角色
export const getCharacters = (): Promise<Character[]> => {
  return request({
    url: '/api/characters',
    method: 'GET',
  });
};
