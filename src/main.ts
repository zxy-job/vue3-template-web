import { createApp } from "vue";
import App from "./App.vue";
import setupPlugins from "@/plugins";

// 本地SVG图标
import "virtual:svg-icons-register";

// 样式
import "element-plus/theme-chalk/dark/css-vars.css";
import "@/styles/index.scss";
import "uno.css";
import "animate.css";
// import { InstallCodemirro } from "codemirror-editor-vue3";
import VxeUIBase from "vxe-pc-ui";
import "vxe-pc-ui/es/style.css";

import VxeUITable from "vxe-table";
import "vxe-table/es/style.css";

const app = createApp(App);
// 注册插件
app.use(setupPlugins);
// app.use(InstallCodemirro);
app.use(VxeUIBase).use(VxeUITable);
app.mount("#app");
