// 洗牌函数
function shuffleArray<T>(array: T[]): T[] {
  // 检查输入是否为数组
  if (!Array.isArray(array)) {
    throw new TypeError('Input must be an array');
  }

  // 初始化当前数组的长度，指向最后一个元素的下一位，
  // 每次循环都将当前元素与随机位置的元素交换，
  // 然后将当前指针向前移动一位，直到指针指向数组的第一个元素
  let curId: number = array.length;

  while (curId) {
    const randId: number = Math.floor(Math.random() * curId);
    curId -= 1;

    const tmp: T = array[curId];

    array[curId] = array[randId];
    array[randId] = tmp;
  }

  return array;
}

export default shuffleArray;
