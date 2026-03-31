<template>
  <div ref="chartContainer" class="echarts-container"></div>
</template>

<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from "vue";
import * as echarts from "echarts";
// 导入并注册柱形图模块（ECharts 5.x 按需引入时需要）
import { BarChart } from 'echarts/charts';
// import { 
//   TitleComponent, 
//   TooltipComponent, 
//   LegendComponent, 
//   GridComponent
// } from 'echarts/components';

// // 注册必需的组件
// echarts.use([BarChart, TitleComponent, TooltipComponent, LegendComponent, GridComponent]);

// 定义组件属性
const props = defineProps({
  option: {
    type: Object,
    default: () => ({
      xAxisData: ["周一", "周二", "周三"],
      series: [
        {
          name: "Data A",
          type: "bar",
          data: [150000, 200032, 200001],
        },
        {
          name: "Data B",
          type: "bar",
          data: [120000, 130020, 100010],
        },
        {
          name: "Data C",
          type: "bar",
          data: [103200, 100320, 103010],
        },
        {
          name: "Data D",
          type: "bar",
          data: [3106212, 3102118, 3102643],
        },
      ],
    }),
  },
  theme: {
    type: String,
    default: "light",
  },
});

const chartInstance = shallowRef(null);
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
      text: props.option.title || '',
      left: "center",
    },
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "shadow" },
    },
    legend: {
      show: true,
      bottom: "bottom",
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '10%',
      containLabel: true
    },
    xAxis: {
      type: "category",
      data: props.option.xAxisData || [],
      name: "日期",
      axisLabel: {
        rotate: 0,
        interval: 'auto'
      }
    },
    yAxis: { 
      type: "value", 
      name: "销售额 (万)",
      axisLabel: {
        formatter: '{value}'
      }
    },
    series: props.option.series || [],
  };

  // 应用配置
  chartInstance.value.setOption(defaultOption);

  // 响应式调整
  const resizeObserver = new ResizeObserver(() => {
    chartInstance.value.resize();
  });
  resizeObserver.observe(chartContainer.value);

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
  (newVal) => {
    if (!chartInstance.value || !newVal) return;
    
    // 验证 series 数据
    if (!newVal.series || !Array.isArray(newVal.series)) {
      console.error('Invalid series data:', newVal.series);
      return;
    }
    
    // 确保每个 series 都有 type 属性
    const validSeries = newVal.series.map(series => {
      if (!series.type) {
        console.warn('Series missing type, defaulting to "bar":', series);
        return { ...series, type: 'bar' };
      }
      return series;
    });
    
    chartInstance.value.setOption({
      title: {
        text: newVal.title || '',
      },
      xAxis: { 
        data: newVal.xAxisData || [],
        type: "category" 
      },
      series: validSeries,
    });
  },
  { deep: true }
); 

// 初始化
onMounted(initChart);
</script>

<style scoped>
.echarts-container {
  width: 100%;
  height: 100%;
}
</style>