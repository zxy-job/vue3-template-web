<template>
  <div class="grid-container">
    <div class="grid-item">
      <BarChart :option="barChartData" :theme="settingsStore.theme" />
    </div>
    <div class="grid-item">
      <PieChart
        :option="pieChartData"
        :theme="settingsStore.theme"
        :show-legend="true"
        legend-position="right"
      />
    </div>
    <div class="grid-item">3</div>
    <div class="grid-item">4</div>
    <div class="grid-item">5</div>
    <div class="grid-item">6</div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
import { useSettingsStore, usePermissionStore, useAppStore } from "@/store";
const settingsStore = useSettingsStore();
import BarChart from "@/views/components/echarts/barChart.vue";
// import PieChart from "@/views/components/echarts/pieChart.vue";
const router = useRouter();
const barChartData = ref<Object>({
  xAxisData: ["周一1", "周二", "周三"],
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
});
const pieChartData = ref<Object>({
  title: "数据分布",
  data: [
    { value: 1048, name: "搜索引擎1" },
    { value: 735, name: "直接访问" },
    { value: 580, name: "邮件营销" },
    { value: 484, name: "联盟广告" },
    { value: 300, name: "视频广告" },
  ],
  colors: ["#5470C6", "#91CC75", "#FAC858", "#EE6666", "#73C0DE"],
});
// const userInfo: any = localStorage.getItem("userInfo")!
//   ? JSON.parse(localStorage.getItem("userInfo")!)
//   : "";
// onMounted(() => {
//   console.log(userInfo);
//   if (userInfo.company.status == null && userInfo.user.userType == "COM") {
//     ElMessageBox.confirm(
//       "请前往信息管理完善企业认证，如已认证请忽略。",
//       "提示",
//       {
//         confirmButtonText: "前往登录",
//         cancelButtonText: "取消",
//         lockScroll: false,
//         type: "warning",
//       }
//     ).then(() => {
//       router.push({ path: "/com/info/main" });
//     });
//   }
// });
</script>
<style lang="scss" scoped>
.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 创建3列等宽 */
  grid-template-rows: repeat(2, 1fr); /* 创建2行等高 */
  height: calc(100vh - 86px);
  gap: 15px; /* 格子间距 */
  padding: 20px;
}

.grid-item {
  background-color: #fff;
  box-shadow: 4px 4px 8px 1px rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  padding: 10px;
}
</style>
