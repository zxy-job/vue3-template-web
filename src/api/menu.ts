import request from "@/utils/request";
// 菜单基础URL
const MENU_BASE_URL = "/navigation";

class MenuAPI {
  /**
   * 获取当前用户的路由列表
   * <p/>
   * 无需传入角色，后端解析token获取角色自行判断是否拥有路由的权限
   *
   * @returns 路由列表
   */
  static getRoutes() {
    return request<any, RouteVO[]>({
      url: `${MENU_BASE_URL}/routes`,
      method: "get",
    });
  }

  /**
   * 获取菜单树形列表
   *
   * @param queryParams 查询参数
   * @returns 菜单树形列表
   */
  static getList(queryParams: MenuQuery) {
    return request<any, MenuVO[]>({
      url: `${MENU_BASE_URL}`,
      method: "get",
      params: queryParams,
    });
  }

  /**
   * 获取菜单下拉数据源
   *
   * @returns 菜单下拉数据源
   */
  static getOptions(onlyFolder: boolean) {
    return request<any, OptionType[]>({
      url: `${MENU_BASE_URL}/options?onlyFolder=${onlyFolder}`,
      method: "get",
    });
  }

  /**
   * 获取菜单表单数据
   *
   * @param id 菜单ID
   */
  static getFormData(id: string) {
    return request<any, MenuForm>({
      url: `${MENU_BASE_URL}/${id}`,
      method: "get",
    });
  }

  /**
   * 添加菜单
   *
   * @param data 菜单表单数据
   * @returns 请求结果
   */
  static add(data: MenuForm) {
    return request({
      url: `${MENU_BASE_URL}`,
      method: "post",
      data: data,
    });
  }

  /**
   * 修改菜单
   *
   * @param id 菜单ID
   * @param data 菜单表单数据
   * @returns 请求结果
   */
  static update(data: MenuForm) {
    return request({
      url: `${MENU_BASE_URL}`,
      method: "post",
      data: data,
    });
  }

  /**
   * 删除菜单
   *
   * @param id 菜单ID
   * @returns 请求结果
   */
  static deleteById(id: string) {
    return request({
      url: `${MENU_BASE_URL}/remove`,
      method: "post",
      data: { id: id },
    });
  }
}

export default MenuAPI;

import { MenuTypeEnum } from "@/enums/MenuTypeEnum";

/** 菜单查询参数 */
export interface MenuQuery {
  /** 搜索关键字 */
  keywords?: string;
}

/** 菜单视图对象 */
export interface MenuVO {
  /** 菜单ID */
  id?: string;
  /** 菜单名称 */
  name?: string;
  /** 子菜单 */
  children?: MenuVO[];
  /** 组件路径 */
  component?: string;
  /** 父菜单ID */
  parentId?: string;
  /** 路由相对路径 */
  path?: string;
  /** 菜单排序(数字越小排名越靠前) */
  sortNum?: number;
  /** 菜单 */
  type?: MenuTypeEnum;
}

/** 菜单表单对象 */
export interface MenuForm {
  /** 菜单ID */
  id?: string;
  /** 菜单名称 */
  name?: string;
  /** 子菜单 */
  children?: MenuVO[];
  /** 组件路径 */
  component?: string;
  /** 父菜单ID */
  parentId?: string;
  /** 路由相对路径 */
  path?: string;
  /** 菜单排序(数字越小排名越靠前) */
  sortNum?: number;
  /** 菜单 */
  type?: MenuTypeEnum;
  alwaysShow: number;
  keepAlive: number;
  hidden: number;
  redirect: string;
}

interface KeyValue {
  key: string;
  value: string;
}

/** RouteVO，路由对象 */
export interface RouteVO {
  /** 子路由列表 */
  children: RouteVO[];
  /** 组件路径 */
  component?: string;
  /** 路由属性 */
  meta?: Meta;
  /** 路由名称 */
  name?: string;
  /** 路由路径 */
  path?: string;
  /** 跳转链接 */
  redirect?: string;
}

/** Meta，路由属性 */
export interface Meta {
  /** 【目录】只有一个子路由是否始终显示 */
  alwaysShow?: boolean;
  /** 是否隐藏(true-是 false-否) */
  hidden?: boolean;
  /** ICON */
  icon?: string;
  /** 【菜单】是否开启页面缓存 */
  keepAlive?: boolean;
  /** 路由title */
  title?: string;
}
