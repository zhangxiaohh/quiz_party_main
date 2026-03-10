import { describe, it, expect } from 'vitest';
import shuffleArray from '@/utils/shuffleArray';

//单元测试：测试shuffleArray是否符合预期
describe('shuffle array', () => {
  //非数组输入的时候抛出错误
  //it单个测试用例 描述一个具体的测试场景
  //expect断言，验证结果是否符合预期
  it('raise an error on none-array inputs', () => {
    // @ts-expect-error - Testing invalid input
    expect(() => shuffleArray()).toThrow(TypeError);
  });

  it('returns a shuffled array', () => {
    expect(shuffleArray(['heads', 'tails'])).toEqual(expect.arrayContaining(['tails', 'heads']));
  });
});
