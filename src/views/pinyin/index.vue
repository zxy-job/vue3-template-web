<template>
  <div>
    <el-input
      v-model="chineseText"
      placeholder="输入中文"
      clearable
      @change="handleChangle"
    />
    <el-input v-model="enText"></el-input>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { pinyin } from 'pinyin-pro';

const chineseText = ref('');
 const enText = ref('');

const handleChangle = () => {
    const pinyinResult = pinyin(chineseText.value, {
        mode: 'surname',
        toneType: 'none', // 带声调：'symbol' | 数字：'num' | 无声调：'none'
        type: 'array',     // 输出为字符串格式
        separator: ' '
    });
    enText.value = pinyinResult
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
};
</script>
