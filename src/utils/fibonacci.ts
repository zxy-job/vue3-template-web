/**
 * 斐波那契递归函数
 * @param n 输入数字
 * @returns 第n个斐波那契数
 */
export function fibonacci(n: number): number {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

/**
 * 非阻塞 Web Worker 版本的斐波那契计算
 * @param n 输入数字
 */
export function workerScript(n: number): number {
  return fibonacci(n);
}

/**
 * 阻塞主线程版本的斐波那契计算
 * @param n 输入数字
 */
export function workerScript1(n: number): number {
  return fibonacci(n);
}