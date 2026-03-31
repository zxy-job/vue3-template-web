<template>
  <div class="menu-color-settings">
    <el-divider>菜单颜色设置</el-divider>
    
    <div class="setting-item">
      <span class="text-xs">菜单背景色</span>
      <ColorPicker
        v-model="menuBgColor"
        @update:model-value="updateMenuBgColor"
      />
    </div>
    
    <div class="setting-item">
      <span class="text-xs">菜单文字颜色</span>
      <ColorPicker
        v-model="menuTextColor"
        @update:model-value="updateMenuTextColor"
      />
    </div>
    
    <div class="setting-item">
      <span class="text-xs">菜单选中背景色</span>
      <ColorPicker
        v-model="menuActiveBgColor"
        @update:model-value="updateMenuActiveBgColor"
      />
    </div>
    
    <div class="setting-item">
      <span class="text-xs">菜单选中文字颜色</span>
      <ColorPicker
        v-model="menuActiveTextColor"
        @update:model-value="updateMenuActiveTextColor"
      />
    </div>
  </div>
</template>

<script setup>
import ColorPicker from "./ColorPicker.vue";

// 获取当前CSS变量值
const getMenuColor = (variable) => {
  const rootStyle = getComputedStyle(document.documentElement);
  return rootStyle.getPropertyValue(variable).trim() || "#ffffff";
};

// 菜单颜色状态
const menuBgColor = ref(getMenuColor("--menu-bg-color") || "#304156");
const menuTextColor = ref(getMenuColor("--menu-text-color") || "#bfcbd9");
const menuActiveBgColor = ref(getMenuColor("--menu-active-bg-color") || "#409EFF");
const menuActiveTextColor = ref(getMenuColor("--menu-active-text-color") || "#ffffff");

// 更新菜单背景色
const updateMenuBgColor = (color) => {
  document.documentElement.style.setProperty("--menu-bg-color", color);
  localStorage.setItem("menuBgColor", color);
};

// 更新菜单文字颜色
const updateMenuTextColor = (color) => {
  document.documentElement.style.setProperty("--menu-text-color", color);
  localStorage.setItem("menuTextColor", color);
};

// 更新菜单选中背景色
const updateMenuActiveBgColor = (color) => {
  document.documentElement.style.setProperty("--menu-active-bg-color", color);
  localStorage.setItem("menuActiveBgColor", color);
};

// 更新菜单选中文字颜色
const updateMenuActiveTextColor = (color) => {
  document.documentElement.style.setProperty("--menu-active-text-color", color);
  localStorage.setItem("menuActiveTextColor", color);
};

// 初始化时从localStorage恢复颜色设置
onMounted(() => {
  const savedMenuBgColor = localStorage.getItem("menuBgColor");
  const savedMenuTextColor = localStorage.getItem("menuTextColor");
  const savedMenuActiveBgColor = localStorage.getItem("menuActiveBgColor");
  const savedMenuActiveTextColor = localStorage.getItem("menuActiveTextColor");
  
  if (savedMenuBgColor) {
    menuBgColor.value = savedMenuBgColor;
    updateMenuBgColor(savedMenuBgColor);
  }
  
  if (savedMenuTextColor) {
    menuTextColor.value = savedMenuTextColor;
    updateMenuTextColor(savedMenuTextColor);
  }
  
  if (savedMenuActiveBgColor) {
    menuActiveBgColor.value = savedMenuActiveBgColor;
    updateMenuActiveBgColor(savedMenuActiveBgColor);
  }
  
  if (savedMenuActiveTextColor) {
    menuActiveTextColor.value = savedMenuActiveTextColor;
    updateMenuActiveTextColor(savedMenuActiveTextColor);
  }
});
</script>

<style lang="scss" scoped>
.menu-color-settings {
  .setting-item {
    @apply py-1 flex-x-between;
  }
}
</style>