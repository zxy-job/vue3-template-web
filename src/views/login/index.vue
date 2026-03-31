<template>
  <div class="login-container">
    <!-- 登录表单 -->
    <el-card class="login-card">
      <div class="text-center">
        {{ title }}
      </div>
      <div style="width: 65%; margin: 0 auto">
        <el-form
          ref="loginFormRef"
          :model="loginData"
          :rules="loginRules"
          class="login-form"
        >
          <!-- 用户名 -->
          <el-form-item prop="username">
            <div class="input-wrapper">
              <i-ep-user class="mx-2" />
              <el-input
                ref="username"
                v-model="loginData.username"
                placeholder="请输入账号"
                name="username"
                size="large"
                class="h-[48px]"
              />
            </div>
          </el-form-item>

          <!-- 密码 -->
          <el-form-item prop="password">
            <div class="input-wrapper">
              <i-ep-lock class="mx-2" />
              <el-input
                v-model="loginData.password"
                placeholder="请输入密码"
                type="password"
                name="password"
                @keyup="checkCapslock"
                size="large"
                class="h-[48px] pr-2"
                show-password
              />
            </div>
          </el-form-item>

          <!-- 验证码 -->
          <el-form-item prop="captchaCode">
            <div class="input-wrapper">
              <svg-icon icon-class="captcha" class="mx-2" />
              <el-input
                v-model="loginData.captchaCode"
                auto-complete="off"
                size="large"
                class="flex-1"
                placeholder="请输入验证码"
                @keyup.enter="handleLoginSubmit"
              />

              <el-image
                @click="getCaptcha"
                :src="captchaBase64"
                class="captcha-image"
              >
                <template #error>
                  <el-icon><icon-picture /></el-icon>
                </template>
              </el-image>
            </div>
          </el-form-item>
          <!-- 登录按钮 -->
          <el-button
            :loading="loading"
            type="primary"
            size="large"
            class="w-full"
            @click.prevent="handleLoginSubmit"
          >
            {{ "立即登录" }}
          </el-button>
        </el-form>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
// 外部库和依赖
import { LocationQuery, useRoute } from "vue-router";
//md5
import md5 from "js-md5";
// 内部依赖
import { useUserStore } from "@/store";
import AuthAPI, { LoginData, registerCom } from "@/api/auth";
import router from "@/router";
// 类型定义
import type { FormInstance } from "element-plus";

// 导入 login.scss 文件
import "@/styles/login.scss";

// 使用导入的依赖和库
const userStore = useUserStore();
// 国际化 Internationalization
const { t } = useI18n();

// 按钮 loading 状态
const loading = ref(false);
// 是否大写锁定
const isCapslock = ref(false);
// 验证码图片Base64字符串
const captchaBase64 = ref();
// 登录表单ref
const loginFormRef = ref<FormInstance>();
let title = ref("用户登录");
const route = useRoute();
const loginData = ref<LoginData>({
  username: "",
  password: "",
  md5password: "",
  captchaCode: "",
  type: "account",
} as LoginData);
const registerCom = ref<registerCom>({
  loginName: undefined,
  password: "",
  confirmpassword: "",
  captcha: "",
  smsCode: "",
  type: "register",
});
const loginRules = computed(() => {
  return {
    username: [
      {
        required: true,
        trigger: "blur",
        message: "请输入账号",
      },
    ],
    password: [
      {
        required: true,
        trigger: "blur",
        message: t,
      },
      {
        min: 6,
        message: "请输入密码",
        trigger: "blur",
      },
    ],
    captchaCode: [
      {
        required: true,
        trigger: "blur",
        message: "请输入验证码",
      },
    ],
  };
});
/** 获取验证码 */
function getCaptcha() {
  captchaBase64.value = "";
  AuthAPI.getCaptcha().then((res: any) => {
    captchaBase64.value = res.request.responseURL;
  });
}
/** 登录表单提交 */
function handleLoginSubmit() {
  loginFormRef.value?.validate((valid: boolean) => {
    if (valid) {
      loading.value = true;
      loginData.value.md5password = md5(loginData.value.password);
      userStore
        .login(loginData.value)
        .then(() => {
          const { path, queryParams } = parseRedirect();
          router.push({ path: path, query: queryParams });
        })
        .catch(() => {
          getCaptcha();
        })
        .finally(() => {
          loading.value = false;
        });
    } else {
      ElMessage.error("请填写信息");
    }
  });
}
/** 解析 redirect 字符串 为 path 和  queryParams */
function parseRedirect(): {
  path: string;
  queryParams: Record<string, string>;
} {
  const query: LocationQuery = route.query;
  const redirect = (query.redirect as string) ?? "/";

  const url = new URL(redirect, window.location.origin);
  const path = url.pathname;
  const queryParams: Record<string, string> = {};

  url.searchParams.forEach((value, key) => {
    queryParams[key] = value;
  });

  return { path, queryParams };
}

/** 检查输入大小写 */
function checkCapslock(event: KeyboardEvent) {
  // 防止浏览器密码自动填充时报错
  if (event instanceof KeyboardEvent) {
    isCapslock.value = event.getModifierState("CapsLock");
  }
}

onMounted(() => {
  getCaptcha();
});
</script>

<style lang="scss" scoped>
.text-center {
  color: #fff;
  font-size: 30px;
  margin-bottom: 15px;
}

.login-two {
  cursor: pointer;
  display: flex;
  color: #fff;
  font-size: 20px;
  width: 50%;
  margin: 0 auto;
  margin-bottom: 50px;
  text-align: center;

  .yh {
    width: 50%;
  }

  .dx {
    width: 50%;
  }

  .line {
    width: 100%;
    background: #ff6600;
    height: 2px;
    margin-top: 10px;
  }

  .line2 {
    width: 100%;
    background: #fff;
    height: 2px;
    margin-top: 10px;
  }

  .active {
    color: #ff6600;
  }
}

.tips {
  .text {
    color: #fff;

    span {
      color: #ff6600;
      cursor: pointer;
    }
  }
}

.text-sm {
  color: #fff;
  width: 80%;
  margin: 0 auto;
  margin-top: 50px;
  display: flex;
  justify-content: space-around;

  .sp1 {
    color: #ff6600;
    cursor: pointer;
  }

  .sp3 {
    color: #ff6600;
    cursor: pointer;
  }
}

.captcha-image2 {
  color: red;
  font-size: 14px;
  line-height: 50px;
  text-align: center;
}
</style>
