import { mount } from '@vue/test-utils';
import MyComponent from './index.vue';
import { workerScript1 } from '@/utils/fibonacci';

// Mock the Worker API since it's not available in test environment
const mockWorker = jest.fn().mockImplementation(() => {
  return {
    postMessage: jest.fn(),
    terminate: jest.fn(),
    onmessage: null,
    onerror: null,
  };
});

// Mock URL.createObjectURL
const mockCreateObjectURL = jest.fn().mockReturnValue('blob:test-url');

beforeAll(() => {
  // Mock Worker and URL
  Object.defineProperty(window, 'Worker', {
    value: mockWorker,
    writable: true,
  });
  Object.defineProperty(window, 'URL', {
    value: {
      createObjectURL: mockCreateObjectURL,
    },
    writable: true,
  });
});

describe('WebWork Component', () => {
  it('renders correctly', async () => {
    const wrapper = mount(MyComponent);

    // 检查标题是否存在
    expect(wrapper.find('h3').text()).toBe('Web Worker 斐波那契计算器');
    
    // 检查是否有 "Hello World" 文本
    expect(wrapper.text()).toContain('Hello World');
    
    wrapper.unmount();
  });

  it('has default number value of 40', async () => {
    const wrapper = mount(MyComponent);
    
    // 在这个组件中，数值是通过 ref 设置的，而不是直接在模板中
    // 我们可以通过访问组件实例来检查
    expect(wrapper.vm.num).toBe(40);
    
    wrapper.unmount();
  });
});

describe('Fibonacci utility functions', () => {
  it('should calculate fibonacci(10) correctly', () => {
    expect(workerScript1(10)).toBe(55);
  });

  it('should calculate fibonacci(0) correctly', () => {
    expect(workerScript1(0)).toBe(0);
  });

  it('should calculate fibonacci(1) correctly', () => {
    expect(workerScript1(1)).toBe(1);
  });

  it('should calculate fibonacci(5) correctly', () => {
    expect(workerScript1(5)).toBe(5);
  });

  it('should calculate fibonacci(40) correctly (the original test case)', () => {
    expect(workerScript1(40)).toBe(102334155);
  });
});