<template>
  <div ref="chartContainer" class="echarts-container"></div>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from "vue";
import * as echarts from "echarts";

// 定义组件属性
const props = defineProps({
  option: {
    type: Object,
    default: () => ({
      title: "数据分布",
      data: [
        { value: 1048, name: "搜索引擎" },
        { value: 735, name: "直接访问" },
        { value: 580, name: "邮件营销" },
        { value: 484, name: "联盟广告" },
        { value: 300, name: "视频广告" },
      ],
      colors: ["#5470C6", "#91CC75", "#FAC858", "#EE6666", "#73C0DE"],
    }),
  },
  theme: {
    type: String,
    default: "light",
  },
  showLegend: {
    type: Boolean,
    default: true,
  },
  legendPosition: {
    type: String,
    default: "bottom",
  },
});

const chartInstance = ref(null);
const chartContainer = ref(null);

// 初始化图表
const initChart = () => {
  if (!chartContainer.value) return;

  // 销毁已有实例
  if (chartInstance.value) {
    chartInstance.value.dispose();
  }

  // 创建新实例
  chartInstance.value = echarts.init(chartContainer.value, props.theme);

  // 设置默认配置
  const defaultOption = {
    title: {
      text: props.option.title,
      left: "center",
    },
    tooltip: {
      trigger: "item",
      formatter: "{a}<br />{b}: {c} ({d}%)",
    },
    legend: {
      show: props.showLegend,
      orient: "horizontal",
      pos: props.legendPosition,
      bottom: "bottom",
      data: props.option.data.map((item) => item.name),
    },
    series: [
      {
        name: props.option.title,
        type: "pie",
        radius: ["40%", "70%"],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: "#fff",
          borderWidth: 2,
        },
        label: {
          show: false,
          position: "center",
        },
        emphasis: {
          label: {
            show: true,
            fontSize: "18",
            fontWeight: "bold",
          },
        },
        labelLine: {
          show: false,
        },
        data: props.option.data,
        color: props.option.colors,
      },
    ],
  };

  // 应用配置
  chartInstance.value.setOption(defaultOption);

  // 响应式调整
  const resizeObserver = new ResizeObserver(() => {
    chartInstance.value.resize();
  });
  resizeObserver.observe(chartContainer.value);

  // 添加事件监听
  chartInstance.value.on("click", (params) => {
    emit("chart-click", params);
  });

  // 添加销毁监听
  onBeforeUnmount(() => {
    resizeObserver.disconnect();
    if (chartInstance.value) {
      chartInstance.value.dispose();
    }
  });
};

// 监听配置变化
watch(
  () => props.option,
  () => {
    if (chartInstance.value) {
      chartInstance.value.setOption({
        series: [{ data: props.option.data }],
      });
    }
  },
  { deep: true }
);

// 监听主题变化
watch(() => props.theme, initChart);

// 初始化
onMounted(initChart);
</script>

<style scoped>
.echarts-container {
  width: 100%;
  height: 400px;
}
</style>
