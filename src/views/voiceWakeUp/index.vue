<template>
  <el-card class="voice-container">
    <h3>🎤 语音唤醒设置</h3>

    <div class="settings-section">
      <h4>唤醒词配置</h4>
      <div class="wake-word-input">
        <el-input
          v-model="newWakeWord"
          placeholder="请输入唤醒词（如：你好小明）"
          clearable
          @keyup.enter="addWakeWord"
        >
          <template #append>
            <el-button @click="addWakeWord">添加</el-button>
          </template>
        </el-input>
      </div>

      <div class="wake-word-list">
        <h5>当前唤醒词列表：</h5>
        <el-tag
          v-for="(word, index) in wakeWords"
          :key="index"
          closable
          @close="removeWakeWord(index)"
          style="margin: 5px"
        >
          {{ word }}
        </el-tag>
        <div v-if="wakeWords.length === 0" class="empty-tip">
          暂无唤醒词，请添加
        </div>
      </div>
    </div>

    <div class="control-section">
      <el-button
        type="primary"
        size="large"
        @click="toggleRecording"
        :disabled="!hasPermission || wakeWords.length === 0"
        :loading="isStarting"
      >
        {{ isRecording ? "停止监听" : "启动语音唤醒" }}
      </el-button>

      <el-button @click="testWakeWord" :disabled="!recognition || !isRecording">
        测试唤醒
      </el-button>
    </div>

    <div class="status-section">
      <div v-if="statusText" class="status" :class="statusType">
        <el-icon><Bell /></el-icon>
        {{ statusText }}
      </div>

      <div v-if="recognitionResult" class="result">
        <h5>识别结果：</h5>
        <p>{{ recognitionResult }}</p>
      </div>
      <!-- <div v-if="wakeWordDetected" class="wake-success">
        <el-result icon="success" title="唤醒成功！">
          <template #sub-title>
            <p>
              检测到的唤醒词：
              <strong>{{ wakeWordDetected }}</strong>
            </p>
            <p>时间：{{ new Date().toLocaleTimeString() }}</p>
          </template>
        </el-result>
      </div> -->
    </div>

    <div class="tips">
      <el-alert title="使用说明" type="info" :closable="false" show-icon>
        <template #default>
          <ul>
            <li>请先添加至少一个唤醒词</li>
            <li>点击"启动语音唤醒"开始监听</li>
            <li>对着麦克风说出唤醒词即可触发</li>
            <li>建议使用 Chrome、Edge 等现代浏览器</li>
            <li>首次使用需要允许麦克风权限</li>
          </ul>
        </template>
      </el-alert>
    </div>
  </el-card>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { ElMessage, ElResult } from "element-plus";
import { Bell } from "@element-plus/icons-vue";
import axios from "axios";

// 类型定义
interface ISpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onstart: ((this: ISpeechRecognition, ev: Event) => any) | null;
  onend: ((this: ISpeechRecognition, ev: Event) => any) | null;
  onerror: ((this: ISpeechRecognition, ev: any) => any) | null;
  onresult: ((this: ISpeechRecognition, ev: any) => any) | null;
}

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

// 状态变量
const hasPermission = ref(false);
const isRecording = ref(false);
const isStarting = ref(false);
const recognitionResult = ref("");
const statusText = ref("");
const statusType = ref("");
const wakeWordDetected = ref("");

const apiKey = `${import.meta.env.VITE_APP_DEEPSEEK_API_KEY}`;
const apiUrl = "https://api.deepseek.com/v1/chat/completions";
console.info(
  "apikey=",
  `${import.meta.env.VITE_APP_DEEPSEEK_API_KEY}`,
  "**",
  `${import.meta.env.VITE_APP_BASE_IMPORT_HTTP}/sh/jb/fileImport`
);

// 唤醒词相关
const newWakeWord = ref("");
const wakeWords = ref<string[]>(["你好小明", "嘿助手", "小助手"]);

// 语音识别实例
const recognition = ref<ISpeechRecognition | null>(null);

// 检查浏览器支持
const checkBrowserSupport = () => {
  if (!("SpeechRecognition" in window || "webkitSpeechRecognition" in window)) {
    statusText.value = "您的浏览器不支持语音识别功能";
    statusType.value = "error";
    ElMessage.error(
      "您的浏览器不支持语音识别功能，请使用 Chrome 或 Edge 浏览器"
    );
    return false;
  }
  return true;
};

// 权限申请逻辑
const requestPermission = async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    hasPermission.value = true;
    statusText.value = "麦克风权限已获取";
    statusType.value = "success";
    ElMessage.success("麦克风权限获取成功");
    return stream;
  } catch (err: any) {
    statusText.value = `权限错误：${err.message}`;
    statusType.value = "error";
    ElMessage.error(`麦克风权限获取失败：${err.message}`);
    console.error("麦克风权限获取失败:", err);
  }
};

// 初始化语音识别
const initRecognition = () => {
  if (!checkBrowserSupport()) return;

  const SpeechRecognitionClass =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition.value = new SpeechRecognitionClass();

  recognition.value.continuous = true;
  recognition.value.interimResults = true;
  recognition.value.lang = "zh-CN";

  recognition.value.onstart = () => {
    isRecording.value = true;
    isStarting.value = false;
    statusText.value = "正在监听语音...";
    statusType.value = "info";
    console.log("语音识别已启动");
  };

  recognition.value.onend = () => {
    // 如果是意外停止且仍在录音模式，则重新启动
    if (isRecording.value && !isStarting.value) {
      console.log("语音识别意外结束，尝试重启...");
      setTimeout(() => {
        if (isRecording.value && recognition.value) {
          try {
            recognition.value.start();
          } catch (e) {
            console.error("重启语音识别失败:", e);
          }
        }
      }, 100);
    } else {
      isRecording.value = false;
      statusText.value = "监听已停止";
      statusType.value = "info";
    }
  };

  recognition.value.onerror = (event: any) => {
    console.error("语音识别错误:", event.error);
    switch (event.error) {
      case "no-speech":
        statusText.value = "未检测到语音";
        statusType.value = "warning";
        break;
      case "audio-capture":
        statusText.value = "无法捕获音频";
        statusType.value = "error";
        break;
      case "not-allowed":
        statusText.value = "麦克风权限被拒绝";
        statusType.value = "error";
        hasPermission.value = false;
        break;
      default:
        statusText.value = `识别错误：${event.error}`;
        statusType.value = "error";
    }
  };

  recognition.value.onresult = (event: any) => {
    let finalTranscript = "";
    let interimTranscript = "";

    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        finalTranscript = transcript + " ";
      } else {
        interimTranscript = transcript;
      }
    }

    const fullTranscript = finalTranscript || interimTranscript;
    recognitionResult.value = fullTranscript.trim();

    // 检查是否包含唤醒词
    checkWakeWord(fullTranscript);
  };
};

// 检查唤醒词
const checkWakeWord = (text: string) => {
  const normalizedText = text.toLowerCase().trim();

  for (const word of wakeWords.value) {
    if (normalizedText.includes(word.toLowerCase())) {
      wakeWordDetected.value = word;
      statusText.value = `✨ 唤醒成功！检测到："${word}"`;
      statusType.value = "success";
      // ElMessage.success(`唤醒成功！检测到唤醒词："${word}"`);

      // 可以在这里执行唤醒后的操作
      handleWakeWordSuccess(word);
      break;
    }
  }
};

// 唤醒成功后的处理
const handleWakeWordSuccess = (word: string) => {
  console.log("唤醒词被触发:", word);
  // TODO: 在这里添加唤醒后的具体操作
  // 例如：播放提示音、执行特定命令等
  console.info("===================",recognitionResult)
  // callDeepSeek(word);
};

// 流式响应处理函数
const handleStreamResponse = async (stream) => {
  console.info("stream===", stream);
  const reader = stream.getReader();
  const decoder = new TextDecoder();

  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    const chunk = decoder.decode(value, { stream: true });
    // 更新 UI，例如追加到文本框
    console.log("chunk=====================", chunk);
  }
};

// 发送请求 - 使用原生 axios 直接调用 DeepSeek API，绕过项目 request 拦截器
const callDeepSeek = async (word) => {
  // 验证 API Key 是否存在
  if (!apiKey || !apiKey.trim()) {
    console.error(
      "DeepSeek API Key 未配置，请检查环境变量 VITE_APP_DEEPSEEK_API_KEY"
    );
    ElMessage.error("API Key 配置缺失，无法调用 DeepSeek");
    return;
  }

  const data = {
    model: "deepseek-chat",
    messages: [{ role: "user", content: word }],
    stream: false, // 先使用非流式模式测试
  };

  try {
    console.log(
      "开始调用 DeepSeek API, apiKey:",
      apiKey.substring(0, 10) + "..."
    );

    // 直接使用原生 axios 调用，避免被项目 request 拦截器干扰
    const response = await axios.post(apiUrl, data, {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
    });

    console.log("DeepSeek 响应:", response.data);

    if (
      response.data &&
      response.data.choices &&
      response.data.choices.length > 0
    ) {
      const content = response.data.choices[0].message?.content;
      console.log("AI 回答:", content);
      ElMessage.success("DeepSeek API 调用成功！");
    } else {
      console.warn("响应格式异常:", response.data);
      ElMessage.warning("API 返回数据格式异常");
    }
  } catch (error: any) {
    console.error("API 调用失败:", error.response?.data || error.message);
    if (error.response?.status === 401) {
      ElMessage.error("API Key 无效或已过期，请检查配置");
    } else if (error.response?.status === 429) {
      ElMessage.warning("请求过于频繁，请稍后再试");
    } else if (error.response?.status === 500) {
      ElMessage.error("服务器内部错误");
    } else {
      ElMessage.error(`调用失败：${error.message}`);
    }
  }
};

// 切换录音状态
const toggleRecording = async () => {
  if (isRecording.value) {
    // 停止监听
    stopRecognition();
  } else {
    // 启动监听
    startRecognition();
  }
};

// 启动语音识别
const startRecognition = () => {
  if (!recognition.value) {
    initRecognition();
  }

  if (!recognition.value) {
    ElMessage.error("初始化语音识别失败");
    return;
  }

  try {
    isStarting.value = true;
    recognition.value.start();
  } catch (err: any) {
    console.error("启动语音识别失败:", err);
    ElMessage.error(`启动失败：${err.message}`);
    isStarting.value = false;
  }
};

// 停止语音识别
const stopRecognition = () => {
  if (recognition.value) {
    recognition.value.stop();
    isRecording.value = false;
    isStarting.value = false;
    statusText.value = "监听已停止";
    statusType.value = "info";
    ElMessage.info("语音监听已停止");
  }
};

// 添加唤醒词
const addWakeWord = () => {
  const trimmedWord = newWakeWord.value.trim();
  if (!trimmedWord) {
    ElMessage.warning("请输入唤醒词");
    return;
  }

  if (wakeWords.value.includes(trimmedWord)) {
    ElMessage.warning("该唤醒词已存在");
    return;
  }

  wakeWords.value.push(trimmedWord);
  newWakeWord.value = "";
  ElMessage.success(`已添加唤醒词："${trimmedWord}"`);
};

// 删除唤醒词
const removeWakeWord = (index: number) => {
  const removed = wakeWords.value.splice(index, 1)[0];
  ElMessage.info(`已删除唤醒词："${removed}"`);
};

// 测试唤醒功能
const testWakeWord = () => {
  if (wakeWords.value.length === 0) {
    ElMessage.warning("请先添加唤醒词");
    return;
  }

  ElMessage.info(`当前唤醒词：${wakeWords.value.join(", ")}`);
  ElMessage.info("请对着麦克风说出唤醒词进行测试");
};

// 生命周期钩子
onMounted(async () => {
  if (checkBrowserSupport()) {
    await requestPermission();
    initRecognition();
  }
  // callDeepSeek();
});

onUnmounted(() => {
  if (recognition.value) {
    recognition.value.stop();
    recognition.value.abort();
  }
});
</script>

<style scoped lang="scss">
.voice-container {
  max-width: 800px;
  margin: 20px auto;
  padding: 20px;

  h3 {
    margin-bottom: 20px;
    color: #409eff;
  }

  h4 {
    margin: 15px 0 10px;
    color: #303133;
    font-size: 16px;
  }

  h5 {
    margin: 10px 0;
    color: #606266;
    font-size: 14px;
  }

  .settings-section {
    margin-bottom: 25px;
    padding: 15px;
    background: #f5f7fa;
    border-radius: 4px;

    .wake-word-input {
      margin-bottom: 15px;
    }

    .wake-word-list {
      min-height: 50px;
      padding: 10px;
      background: #fff;
      border-radius: 4px;

      .empty-tip {
        color: #909399;
        font-size: 13px;
        text-align: center;
        padding: 10px;
      }
    }
  }

  .control-section {
    margin-bottom: 25px;
    text-align: center;

    .el-button {
      margin: 0 10px;
    }
  }

  .status-section {
    margin-bottom: 25px;
    padding: 15px;
    background: #f0f9eb;
    border-radius: 4px;

    .status {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px;
      border-radius: 4px;
      margin-bottom: 15px;
      font-weight: 500;

      &.success {
        background: #f0f9eb;
        color: #67c23a;
      }

      &.error {
        background: #fef0f0;
        color: #f56c6c;
      }

      &.warning {
        background: #fdf6ec;
        color: #e6a23c;
      }

      &.info {
        background: #f4f4f5;
        color: #909399;
      }
    }

    .result {
      padding: 15px;
      background: #fff;
      border-radius: 4px;
      margin-bottom: 15px;

      p {
        margin: 5px 0;
        color: #606266;
        font-size: 14px;
      }
    }

    .wake-success {
      padding: 20px;
      background: #f0f9eb;
      border: 1px solid #e1f3d8;
      border-radius: 4px;
    }
  }

  .tips {
    margin-top: 20px;
  }
}
</style>
