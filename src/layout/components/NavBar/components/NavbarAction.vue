<template>
  <div class="flex">
    <template v-if="!isMobile">
      <!--全屏 -->
      <!-- <div class="nav-action-item" @click="toggle">
        <svg-icon :icon-class="isFullscreen ? 'fullscreen-exit' : 'fullscreen'" />
      </div> -->

      <!-- 布局大小 -->
      <!-- <el-tooltip :content="$t('sizeSelect.tooltip')" effect="dark" placement="bottom">
        <size-select class="nav-action-item" />
      </el-tooltip> -->

      <!-- 语言选择 -->
      <!-- <lang-select class="nav-action-item" /> -->

      <!-- 消息通知 -->
      <el-dropdown class="message nav-action-item" trigger="click">
        <el-badge :value="unreadCount" :max="99" type="danger">
          <div class="flex-center h100% p10px">
            <i-ep-bell />
          </div>
        </el-badge>
        <template #dropdown>
          <div class="px-5 py-2">
            <el-tabs v-model="activeTab">
              <el-tab-pane
                v-for="(label, key) in MessageTypeLabels"
                :label="label"
                :name="key"
                :key="key"
              >
                <div
                  class="w-[380px] py-2"
                  v-for="message in getFilteredMessages(key)"
                  :key="message.id"
                >
                  <el-link type="primary">
                    <el-text class="w-350px" size="default" truncated>
                      {{ message.title }}
                    </el-text>
                  </el-link>
                </div>
              </el-tab-pane>
            </el-tabs>
            <el-divider />
            <div class="flex-x-between">
              <el-link type="primary" :underline="false">
                <span class="text-xs">查看更多</span>
                <el-icon class="text-xs">
                  <ArrowRight />
                </el-icon>
              </el-link>
              <el-link type="primary" :underline="false" @click="markAllAsRead">
                <span class="text-xs">全部已读</span>
              </el-link>
            </div>
          </div>
        </template>
      </el-dropdown>

      <!-- 设置图标 -->
      <div class="nav-action-item" @click="openSettings">
        <div class="flex-center h100% p10px">
          <i-ep-setting />
          设置00
        </div>
      </div>
    </template>
    <!-- 用户头像 -->
    <el-dropdown class="nav-action-item" trigger="click">
      <div class="flex-center h100% p10px">
        <!-- <img
          :src="userStore.user.avatar"
          class="rounded-full mr-10px w24px w24px"
        /> -->
        <!-- <img
          src="../../../../assets/images/aaaaa.png"
          class="rounded-full mr-10px w24px w24px"
        /> -->
        <el-icon class="mr-2px" style="font-size: 20px"><Avatar /></el-icon>
        <span>{{ userStore.user.nickname }}</span>
      </div>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item divided @click="openDialog">
            {{ "修改密码" }}
          </el-dropdown-item>
          <el-dropdown-item divided @click="logout">
            {{ "退出登录" }}
          </el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
    <el-dialog
      v-model="dialog"
      title="修改密码"
      width="405"
      :close-on-click-modal="false"
    >
      <el-form
        ref="ruleFormRef"
        :model="ruleForm"
        :rules="rules"
        label-width="auto"
        status-icon
      >
        <el-form-item label="原密码：" prop="yuan">
          <el-input
            v-model="ruleForm.yuan"
            placeholder="请输入原密码"
            type="password"
            show-password
          />
        </el-form-item>
        <el-form-item label="新密码：" prop="passwordA">
          <el-input
            v-model="ruleForm.passwordA"
            placeholder="请输入新密码"
            type="password"
            show-password
          />
        </el-form-item>
        <el-form-item label="新密码：" prop="passwordB">
          <el-input
            v-model="ruleForm.passwordB"
            placeholder="请再次输入新密码"
            type="password"
            show-password
          />
        </el-form-item>
        <el-form-item>
          <div class="btncss">
            <el-button @click="dialog = false">取消</el-button>
            <el-button @click="update(ruleFormRef)" type="primary">
              修改
            </el-button>
          </div>
        </el-form-item>
      </el-form>
    </el-dialog>

    <!-- 设置抽屉 -->
    <Settings />
  </div>
</template>
<script setup>
const ruleForm = ref({
  yuan: undefined,
  passwordA: undefined,
  passwordB: undefined,
});

import {
  useAppStore,
  useTagsViewStore,
  useUserStore,
  useSettingsStore,
} from "@/store";
import { DeviceEnum } from "@/enums/DeviceEnum";
import { MessageTypeEnum, MessageTypeLabels } from "@/enums/MessageTypeEnum";
import { isPassWord } from "@/utils/utils";
import AuthAPI from "@/api/auth";
import Settings from "@/layout/components/Settings/index.vue";
const appStore = useAppStore();
const tagsViewStore = useTagsViewStore();
const userStore = useUserStore();
const dialog = ref(false);
const router = useRouter();
const route = useRoute();
const isMobile = computed(() => appStore.device === DeviceEnum.MOBILE);

// 消息相关状态
const activeTab = ref(MessageTypeEnum.MESSAGE);
const unreadCount = ref(5); // 示例未读消息数

// 示例消息数据
const messages = ref([
  {
    id: 1,
    type: MessageTypeEnum.MESSAGE,
    title: "您有一条新消息",
    read: false,
  },
  { id: 2, type: MessageTypeEnum.NOTICE, title: "系统维护通知", read: false },
  { id: 3, type: MessageTypeEnum.TODO, title: "待办事项提醒", read: true },
  { id: 4, type: MessageTypeEnum.MESSAGE, title: "会议邀请", read: false },
  { id: 5, type: MessageTypeEnum.NOTICE, title: "安全更新提醒", read: false },
]);

// 根据类型过滤消息
const getFilteredMessages = (type) => {
  return messages.value.filter((message) => message.type === type);
};

// 全部标记为已读
const markAllAsRead = () => {
  messages.value.forEach((message) => {
    message.read = true;
  });
  unreadCount.value = 0;
};

// 打开设置抽屉
const openSettings = () => {
  const settingsStore = useSettingsStore();
  settingsStore.settingsVisible = true;
};

// 输入校验规则
const rules = reactive({
  yuan: [
    {
      required: true,
      message: "原密码不能为空",
      trigger: "blur",
    },
  ],
  passwordA: [
    {
      required: true,
      message: "新密码不能为空",
      trigger: "blur",
    },
    {
      trigger: "blur",
      message: "请至少输入8位以上，包含大小写字母、数字和特殊字符",
      validator: (rule, value, callback) => {
        if (!isPassWord(value)) {
          return callback("请至少输入8位以上，包含大小写字母、数字和特殊字符");
        }
        return callback();
      },
    },
  ],
  passwordB: [
    {
      required: true,
      message: "请再次输入新密码",
      trigger: "blur",
    },
    {
      validator: (rule, value, callback) => {
        if (value === "") {
          callback(new Error("请再次输入新密码"));
        } else if (value !== ruleForm.value.passwordA) {
          callback(new Error("两次输入的新密码不一致"));
        } else {
          callback();
        }
      },
      trigger: "blur",
    },
    {
      trigger: "blur",
      message: "请至少输入8位以上，包含大小写字母、数字和特殊字符",
      validator: (rule, value, callback) => {
        if (!isPassWord(value)) {
          return callback("请至少输入8位以上，包含大小写字母、数字和特殊字符");
        }
        return callback();
      },
    },
  ],
});

/* 注销 */
function logout() {
  ElMessageBox.confirm("确定注销并退出系统吗？", "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
    lockScroll: false,
  }).then(() => {
    // AuthAPI.logout().then(() => {
    userStore.resetToken().then(() => {
      tagsViewStore.delAllViews();
      router.push(`/login?redirect=${route.fullPath}`);
    });
    // });
  });
}

const ruleFormRef = ref();
import md5 from "js-md5";
const userInfo = localStorage.getItem("userInfo")
  ? JSON.parse(localStorage.getItem("userInfo"))
  : "";

const openDialog = () => {
  if (ruleFormRef.value) {
    ruleFormRef.value.resetFields();
  }
  ruleForm.value = {};
  dialog.value = true;
};

/* 修改密码 */
const update = async (formEl) => {
  if (!formEl) return;
  if (userInfo == "") return;
  await formEl.validate((valid, fields) => {
    if (valid) {
      const paswd = md5(ruleForm.value.yuan);
      const newPsd = md5(ruleForm.value.passwordA);
      let data = {
        id: userInfo.user.id,
        oldPwd: paswd,
        newPwd: newPsd,
      };
      AuthAPI.updatePassword(data).then(() => {
        dialog.value = false;
        ElMessage.success("修改成功");
        userStore.resetToken().then(() => {
          tagsViewStore.delAllViews();
        });
      });
    } else {
      ElMessage.error("请填写正确信息");
    }
  });
};
</script>
<style lang="scss" scoped>
.nav-action-item {
  display: inline-block;
  min-width: 40px;
  height: 50px;
  line-height: 50px;
  color: var(--el-text-color);
  text-align: center;
  cursor: pointer;

  &:hover {
    background: rgb(0 0 0 / 10%);
  }
}

:deep(.message .el-badge__content.is-fixed.is-dot) {
  top: 5px;
  right: 10px;
}

:deep(.el-divider--horizontal) {
  margin: 10px 0;
}

.dark .nav-action-item:hover {
  background: rgb(255 255 255 / 20%);
}

.layout-top .nav-action-item,
.layout-mix .nav-action-item {
  color: #fff;
}
.btncss {
  width: 100%;
  display: flex;
  justify-content: center !important;

  button {
    margin: 0 10px;
  }
}
</style>
