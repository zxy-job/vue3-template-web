<template>
  <el-card>
    <h3>Web Worker 斐波那契计算器</h3>
    <div style="margin: 20px 0">
      <el-input-number v-model="num" :min="1" :max="50" />
      <el-button
        type="primary"
        @click="startCalculation"
        :loading="calculating"
      >
        开始计算
      </el-button>
      <el-button type="primary" @click="calculateDirectly" :loading="calculating">
        开始计算1
      </el-button>
      <el-button type="danger" @click="stopWorker" :disabled="!calculating">
        强制停止
      </el-button>
    </div>
    <div v-if="result !== null">
      计算结果:
      <span style="color: #409eff; font-weight: bold">{{ result }}</span>
    </div>
    <div>Hello World</div>
    <div style="margin-top: 10px; color: #909399; font-size: 12px">
      提示：试着在计算时拖动窗口或点击按钮，你会发现页面依然流畅！
    </div>
  </el-card>
</template>

<script setup>
import { ref, onBeforeUnmount } from "vue";
import { fibonacci } from "@/utils/fibonacci";

const num = ref(40);
const result = ref(null);
const calculating = ref(false);
let workerInstance = null;

// --- 1. 定义 Worker 内部代码 (字符串形式) ---
const workerScript = `
    // 斐波那契递归函数 (非常耗时)
    function fib(n) {
      if (n <= 1) return n;
      return fib(n - 1) + fib(n - 2);
    }

    self.onmessage = function(e) {
      const start = Date.now();
      const n = e.data;

      // 开始计算
      const res = fib(n);
      const time = Date.now() - start;

      // 发回结果
      self.postMessage({ status: 'success', result: res, time });
    };
  `;

// 斐波那契递归函数 (非常耗时) - 直接计算版本，用于测试
const calculateDirectly = () => {
  result.value = fibonacci(num.value);
  console.info("result===", result.value);
};

const startCalculation = () => {
  result.value = null;
  calculating.value = true;

  // --- 2. 动态创建 Worker ---
  // 将字符串转换为 Blob 对象
  const blob = new Blob([workerScript], { type: "application/javascript" });
  // 生成临时的 Blob URL (例如: blob:http://localhost/...)
  const workerUrl = URL.createObjectURL(blob);

  // 初始化 Worker
  workerInstance = new Worker(workerUrl);

  // --- 3. 发送任务 ---
  workerInstance.postMessage(num.value);

  // --- 4. 接收结果 ---
  workerInstance.onmessage = (e) => {
    const { result: res, time } = e.data;
    result.value = `${res} (耗时 ${time}ms)`;
    terminateWorker(); // 算完就销毁
  };

  workerInstance.onerror = (err) => {
    console.error("Worker 报错:", err);
    terminateWorker();
  };
};

// 停止/销毁 Worker
const stopWorker = () => {
  if (workerInstance) {
    workerInstance.terminate(); // 立即杀死线程
    result.value = "计算已人为终止";
    terminateWorker();
  }
};

// 清理函数
const terminateWorker = () => {
  calculating.value = false;
  workerInstance = null;
};

// 组件销毁时务必清理
onBeforeUnmount(() => {
  if (workerInstance) workerInstance.terminate();
});
</script>