<template>
  <el-drawer
    v-model="settingsVisible"
    size="300"
    :title="t('settings.project')"
  >
    <el-divider>{{ t("settings.theme") }}</el-divider>

    <div class="flex-center">
      <el-switch
        v-model="isDark"
        active-icon="Moon"
        inactive-icon="Sunny"
        @change="changeTheme"
      />
    </div>

    <el-divider>主题颜色设置</el-divider>

    <div class="setting-item">
      <span class="text-xs">系统主题色</span>
      <ColorPicker
        v-model="settingsStore.themeColor"
        @update:model-value="changeThemeColor"
      />
    </div>

    <!-- 菜单颜色设置组件 -->
    <!-- <MenuColorSettings /> -->

    <el-divider>{{ t("settings.interface") }}</el-divider>

    <div class="setting-item">
      <span class="text-xs">{{ t("settings.tagsView") }}</span>
      <el-switch v-model="settingsStore.tagsView" />
    </div>

    <div class="setting-item">
      <span class="text-xs">{{ t("settings.fixedHeader") }}</span>
      <el-switch v-model="settingsStore.fixedHeader" />
    </div>

    <div class="setting-item">
      <span class="text-xs">{{ t("settings.sidebarLogo") }}</span>
      <el-switch v-model="settingsStore.sidebarLogo" />
    </div>

    <div class="setting-item">
      <span class="text-xs">{{ t("settings.watermark") }}</span>
      <el-switch v-model="settingsStore.watermarkEnabled" />
    </div>

    <el-divider>{{ t("settings.navigation") }}</el-divider>

    <LayoutSelect
      v-model="settingsStore.layout"
      @update:model-value="changeLayout"
    />
  </el-drawer>
</template>

<script setup>
import { useSettingsStore, usePermissionStore, useAppStore } from "@/store";
import { LayoutEnum } from "@/enums/LayoutEnum";
import { ThemeEnum } from "@/enums/ThemeEnum";
import ColorPicker from "./components/ColorPicker.vue";
import MenuColorSettings from "./components/MenuColorSettings.vue";
import { useI18n } from "vue-i18n";
import LayoutSelect from "./components/LayoutSelect.vue";

const { t } = useI18n();

const route = useRoute();
const appStore = useAppStore();
const settingsStore = useSettingsStore();
const permissionStore = usePermissionStore();

const settingsVisible = computed({
  get() {
    return settingsStore.settingsVisible;
  },
  set() {
    settingsStore.settingsVisible = false;
  },
});

/** 切换主题颜色 */
function changeThemeColor(color) {
  settingsStore.changeThemeColor(color);
}

/** 切换主题 */
const isDark = ref(settingsStore.theme === ThemeEnum.DARK);
const changeTheme = (val) => {
  isDark.value = val;
  settingsStore.changeTheme(isDark.value ? ThemeEnum.DARK : ThemeEnum.LIGHT);
};

/** 切换布局 */
function changeLayout(layout) {
  settingsStore.changeLayout(layout);
  if (layout === LayoutEnum.MIX) {
    route.name && againActiveTop(route.name);
  }
}

/** 重新激活顶部菜单 */
function againActiveTop(newVal) {
  const parent = findOutermostParent(permissionStore.routes, newVal);
  if (appStore.activeTopMenu !== parent.path) {
    appStore.activeTopMenu(parent.path);
  }
}

/** 递归查找最外层父节点 */
function findOutermostParent(tree, findName) {
  let parentMap = {};

  function buildParentMap(node, parent) {
    parentMap[node.name] = parent;

    if (node.children) {
      for (let i = 0; i < node.children.length; i++) {
        buildParentMap(node.children[i], node);
      }
    }
  }

  for (let i = 0; i < tree.length; i++) {
    buildParentMap(tree[i], null);
  }

  let currentNode = parentMap[findName];
  while (currentNode) {
    if (!parentMap[currentNode.name]) {
      return currentNode;
    }
    currentNode = parentMap[currentNode.name];
  }

  return null;
}
</script>

<style lang="scss" scoped>
.setting-item {
  @apply py-1 flex-x-between;
}
</style>