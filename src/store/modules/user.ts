import AuthAPI, { LoginData, LoginDataDX } from "@/api/auth";
import { resetRouter } from "@/router";
import { UserInfo } from "@/api/user";
import { store } from "@/store";
import { useStorage } from "@vueuse/core";
export const useUserStore = defineStore("user", () => {
  const user = ref<UserInfo>({
    roles: [],
    perms: [],
    id: "",
    userType: "",
  });
  const ChangeRoutes = useStorage("routerNavigations", Array);
  const userInfo = useStorage("userInfo", Object);
  /**
   * 登录
   *
   * @param {LoginData}
   * @returns
   */
  const loginInfo = {
    navigations: [
      {
        id: "5c78fbe7e17f32434238659",
        name: "exampleVxe",
        path: "/gov/exampleVxe",
        type: "FOLDER",
        hidden: false,
        alwaysShow: false,
        redirect: null,
        component: "Layout",
        sortNum: 1,
        children: [
          {
            id: "098976656567",
            name: "vxeTree",
            path: "/gov/exampleVxe/vxeTree",
            parentId: "5c78fbe7e17f32434238659",
            type: "PAGE",
            hidden: false,
            children: [],
            alwaysShow: false,
            redirect: null,
            component: "exampleVxe/vxeTree/index",
            sortNum: 1,
            parentName: null,
            meta: {
              title: "大数据树形",
              icon: null,
              hidden: 0,
              keepAlive: 0,
              alwaysShow: 0,
            },
          }
        ],
        parentId: "eedb1c6240d9dbb3e7e193d7b5ccf62b",
        parentName: null,
        meta: {
          title: "vxe组件示例",
          icon: null,
          hidden: 0,
          keepAlive: 0,
          alwaysShow: 0,
        },
      },
      {
        id: "5c78fbe7e17f32432344238659",
        name: "exampleEl",
        path: "/gov/exampleEl",
        type: "FOLDER",
        hidden: false,
        alwaysShow: false,
        redirect: null,
        component: "Layout",
        sortNum: 1,
        children: [
          {
            id: "098976656567",
            name: "elTree",
            path: "/gov/elTree",
            parentId: "5c78fbe7e17f32432344238659",
            type: "PAGE",
            hidden: false,
            children: [],
            alwaysShow: false,
            redirect: null,
            component: "exampleEl/elTree/index",
            sortNum: 1,
            parentName: null,
            meta: {
              title: "el树形",
              icon: null,
              hidden: 0,
              keepAlive: 0,
              alwaysShow: 0,
            },
          }
        ],
        parentId: "eedb1c6240d9dbb3e7e193d7b5ccf62b",
        parentName: null,
        meta: {
          title: "el组件示例",
          icon: null,
          hidden: 0,
          keepAlive: 0,
          alwaysShow: 0,
        },
      },
      {
        id: "5c78fbe7e17f324sdd34238659",
        name: "webwork",
        path: "/gov/webWork",
        type: "FOLDER",
        hidden: false,
        alwaysShow: false,
        redirect: null,
        component: "Layout",
        sortNum: 1,
        children: [
          {
            id: "098976656567",
            name: "vxeTree",
            path: "/gov/webWork",
            parentId: "5c78fbe7e17f324sdd34238659",
            type: "PAGE",
            hidden: false,
            alwaysShow: false,
            redirect: null,
            component: "webWork/index",
            sortNum: 1,
            parentName: null,
            meta: {
              title: "webWork",
              icon: null,
              hidden: 0,
              keepAlive: 0,
              alwaysShow: 0,
            },
          }
        ],
        parentId: "eedb1c6240d9dbb3e7e193d7b5ccf62b",
        parentName: null,
        meta: {
          title: "Web Work多线程示例",
          icon: null,
          hidden: 0,
          keepAlive: 0,
          alwaysShow: 0,
        },
      },
      {
        id: "5c78fbe7e17f3ddv24sdd34238659",
        name: "voiceWakeUp",
        path: "/gov/voiceWakeUp",
        type: "FOLDER",
        hidden: false,
        alwaysShow: false,
        redirect: null,
        component: "Layout",
        sortNum: 1,
        children: [
          {
            id: "09897665dcdv6567",
            name: "语音唤醒",
            path: "/gov/voiceWakeUp",
            parentId: "5c78fbe7e17f3ddv24sdd34238659",
            type: "PAGE",
            hidden: false,
            alwaysShow: false,
            redirect: null,
            component: "voiceWakeUp/index",
            sortNum: 1,
            parentName: null,
            meta: {
              title: "语音唤醒",
              icon: null,
              hidden: 0,
              keepAlive: 0,
              alwaysShow: 0,
            },
          }
        ],
        parentId: "eedb1c6240d9dbb3e7e193d7b5ccf62b",
        parentName: null,
        meta: {
          title: "voiceWakeUp1",
          icon: null,
          hidden: 0,
          keepAlive: 0,
          alwaysShow: 0,
        },
      },
      {
        id: "5c78fbe7e17f3ddv24sdd3dfd4238659",
        name: "pinyin",
        path: "/gov/pinyin",
        type: "FOLDER",
        hidden: false,
        alwaysShow: false,
        redirect: null,
        component: "Layout",
        sortNum: 1,
        children: [
          {
            id: "09897665dcddsfddv6567",
            name: "中文转拼音",
            path: "/gov/pinyin",
            parentId: "5c78fbe7e17f3ddv24sdd3dfd4238659",
            type: "PAGE",
            hidden: false,
            alwaysShow: false,
            redirect: null,
            component: "pinyin/index",
            sortNum: 1,
            parentName: null,
            meta: {
              title: "中文转拼音",
              icon: null,
              hidden: 0,
              keepAlive: 0,
              alwaysShow: 0,
            },
          }
        ],
        parentId: "eedb1c6240d9dbb3e7e193d7b5ccf62b",
        parentName: null,
        meta: {
          title: "pinyin",
          icon: null,
          hidden: 0,
          keepAlive: 0,
          alwaysShow: 0,
        },
      },
      {
        id: "5c78fbe7e17f3ddv24sdd3dfd4dd238659",
        name: "3D",
        path: "/gov/3D",
        type: "FOLDER",
        hidden: false,
        alwaysShow: false,
        redirect: null,
        component: "Layout",
        sortNum: 1,
        children: [
          {
            id: "09897665dcddsfddv6dfs567",
            name: "threeJs加载模型",
            path: "/gov/3D/three3D",
            parentId: "5c78fbe7e17f3ddv24sdd3dfd4dd238659",
            type: "PAGE",
            hidden: false,
            alwaysShow: false,
            redirect: null,
            component: "3D/three3D/index",
            sortNum: 1,
            parentName: null,
            meta: {
              title: "3D模型-threejs",
              icon: null,
              hidden: 0,
              keepAlive: 0,
              alwaysShow: 0,
            },
          },{
            id: "09897665dcddsfddvsc6dfs567",
            name: "Cesium加载模型",
            path: "/gov/3D/cesium",
            parentId: "5c78fbe7e17f3ddv24sdd3dfd4dd238659",
            type: "PAGE",
            hidden: false,
            alwaysShow: false,
            redirect: null,
            component: "3D/cesium/index",
            sortNum: 1,
            parentName: null,
            meta: {
              title: "3D模型-Cesium",
              icon: null,
              hidden: 0,
              keepAlive: 0,
              alwaysShow: 0,
            },
          }
        ],
        parentId: "eedb1c6240d9dbb3e7e193d7b5ccf62b",
        parentName: null,
        meta: {
          title: "3D",
          icon: null,
          hidden: 0,
          keepAlive: 0,
          alwaysShow: 0,
        },
      },
      {
        id: "5c78fbe7e17f69ab4868ed0b75ef8659",
        name: "系统管理",
        path: "/gov/system",
        type: "FOLDER",
        hidden: false,
        alwaysShow: false,
        redirect: null,
        component: "Layout",
        sortNum: 90,
        children: [
          {
            id: "d28256063948825237328ac233e512b9",
            name: "用户管理",
            path: "/gov/system/user",
            type: "PAGE",
            hidden: false,
            alwaysShow: false,
            redirect: null,
            component: "system/user/index",
            sortNum: 1,
            children: [],
            parentId: "5c78fbe7e17f69ab4868ed0b75ef8659",
            parentName: null,
            meta: {
              title: "用户管理",
              icon: null,
              hidden: 0,
              keepAlive: 1,
              alwaysShow: 0,
            },
          },
          {
            id: "334ee0353068048a91f1b4015facd1a1",
            name: "角色管理",
            path: "/gov/system/role",
            type: "PAGE",
            hidden: false,
            alwaysShow: false,
            redirect: null,
            component: "system/role/index",
            sortNum: 2,
            children: [],
            parentId: "5c78fbe7e17f69ab4868ed0b75ef8659",
            parentName: null,
            meta: {
              title: "角色管理",
              icon: null,
              hidden: 0,
              keepAlive: 1,
              alwaysShow: 0,
            },
          },
          {
            id: "334ee0353068048a91f1b5415facd1a1",
            name: "权限组管理",
            path: "/gov/system/permissionGroup",
            type: "PAGE",
            hidden: false,
            alwaysShow: false,
            redirect: null,
            component: "system/permissionGroup/index",
            sortNum: 2,
            children: [],
            parentId: "5c78fbe7e17f69ab4868ed0b75ef8659",
            parentName: null,
            meta: {
              title: "权限组管理",
              icon: null,
              hidden: 0,
              keepAlive: 1,
              alwaysShow: 0,
            },
          },
          {
            id: "6ad1ddc22d81410506bdb73fc2b707b6",
            name: "菜单管理",
            path: "/gov/system/menu",
            type: "PAGE",
            hidden: false,
            alwaysShow: false,
            redirect: null,
            component: "system/menu/index",
            sortNum: 3,
            children: [],
            parentId: "5c78fbe7e17f69ab4868ed0b75ef8659",
            parentName: null,
            meta: {
              title: "菜单管理",
              icon: null,
              hidden: 0,
              keepAlive: 1,
              alwaysShow: 0,
            },
          },
        ],
        parentId: "eedb1c6240d9dbb3e7e193d7b5ccf62b",
        parentName: null,
        meta: {
          title: "系统管理",
          icon: null,
          hidden: 0,
          keepAlive: 0,
          alwaysShow: 0,
        },
      },
    ],
    user: {
      lname: "admin",
      officeId: "",
      pwd: null,
      salt: 'J%VE"8Qk]KYrzV5Y',
      nickname: "系统管理员",
      sex: "1",
      birthday: "2022.01",
      userType: "GOV",
      politicsStatus: "系统管理员",
      lengthOfTenure: "2022.01",
      isKindStatus: "0",
      isYearAssess: "0",
      situationThat: "",
      email: null,
      mobile: null,
      avatar: null,
      status: "ACTIVE",
      pwdflag: 0,
      sortNum: 9999,
      postAndRank: "系统管理员",
      id: "2d56b8aa8733b5b1b1bcac5028fe0557",
      createTime: "2022-01-04 13:02:09",
      modifiedTime: "2025-11-21 15:08:43",
    },
    token:
      "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyVG9rZW5UeXBlIjoiYWRtaW5fdXNlciIsImV4cCI6MTc5NjcwMDcyOSwidXNlcklkIjoiMmQ1NmI4YWE4NzMzYjViMWIxYmNhYzUwMjhmZTA1NTciLCJ1c2VybmFtZSI6ImFkbWluIn0.6KE02QnZUz345X_5gnmXrpjVZefvyx0RQAWLH6ZvV4Y",
  };
  //TODO无后台预览环境使用此登录逻辑
  function login(loginData: LoginData) {
    return new Promise<void>((resolve, reject) => {
      let res = loginInfo;
      console.info("res===========", res);
      ChangeRoutes.value = res.navigations;
      localStorage.setItem("token", "Bearer " + res.token);
      userInfo.value = res;
      console.info("userInfo==========", userInfo.value);
      user.value = res.user;
      resolve();
    });
  }

  // TODO正式后台后使用以下登录逻辑
  // function login(loginData: LoginData) {
  //   return new Promise<void>((resolve, reject) => {
  //     AuthAPI.login(loginData)
  //       .then((res) => {
  //         ChangeRoutes.value = res.navigations;
  //         localStorage.setItem("token", "Bearer " + res.token);
  //         userInfo.value = res;
  //         user.value = res.user;
  //         resolve();
  //       })
  //       .catch((error) => {
  //         reject(error);
  //       });
  //   });
  // }
  // 获取信息(用户昵称、头像、角色集合、权限集合)
  function getUserInfo() {
    return new Promise<UserInfo>((resolve, reject) => {
      const data = {
        userId: 2,
        nickname: userInfo.value.user.nickname,
        username: userInfo.value.user.nickname,
        roles: [userInfo.value.userType],
        perms: [
          "sys:menu:delete",
          "sys:dept:edit",
          "sys:dict_type:add",
          "sys:dict:edit",
          "sys:dict:delete",
          "sys:dict_type:edit",
          "sys:menu:add",
          "sys:user:add",
          "sys:role:edit",
          "sys:dept:delete",
          "sys:user:edit",
          "sys:user:delete",
          "sys:user:password:reset",
          "sys:dept:add",
          "sys:role:delete",
          "sys:dict_type:delete",
          "sys:menu:edit",
          "sys:dict:add",
          "sys:role:add",
          "sys:user:query",
          "sys:user:export",
        ],
      };
      resolve(Object.assign(user.value, { ...data }));
    });
  }
  // user logout
  function logout() {
    return new Promise<void>((resolve, reject) => {
      AuthAPI.logout()
        .then(() => {
          location.reload(); // 清空路由
          resolve();
        })
        .catch((error) => {
          reject(error);
        });
    });
  }

  // remove token
  function resetToken() {
    return new Promise<void>((resolve) => {
      localStorage.setItem("token", "");
      localStorage.setItem("userInfo", "");
      resetRouter();
      resolve();
    });
  }

  return {
    user,
    ChangeRoutes,
    getUserInfo,
    login,
    logout,
    resetToken,
  };
});

/**
 * 用于在组件外部（如在Pinia Store 中）使用 Pinia 提供的 store 实例。
 * 官方文档解释了如何在组件外部使用 Pinia Store：
 * https://pinia.vuejs.org/core-concepts/outside-component-usage.html#using-a-store-outside-of-a-component
 */
export function useUserStoreHook() {
  return useUserStore(store);
}
