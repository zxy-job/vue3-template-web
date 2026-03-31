import request from "@/utils/request";

const ROLE_BASE_URL = "group";

class RoleAPI {
  /** 获取角色分页数据 */
  static getPage(queryParams?: RolePageQuery) {
    return request<any, PageResponse<Groupp[]>>({
      url: `${ROLE_BASE_URL}`,
      method: "get",
      params: queryParams,
    });
  }

  /** 获取角色下拉数据源 */
  static getOptions() {
    return request<any, OptionType[]>({
      url: `${ROLE_BASE_URL}/options`,
      method: "get",
    });
  }

  static getGroups() {
    return request<any, Groupp[]>({
      url: `${ROLE_BASE_URL}/options`,
      method: "get",
    });
  }

  /**
   * 获取角色的菜单ID集合
   *
   * @param roleId 角色ID
   * @returns 角色的菜单ID集合
   */
  static getRoleMenuIds(roleId: string) {
    return request<any, string[]>({
      url: `${ROLE_BASE_URL}/navigation/${roleId}`,
      method: "get",
    });
  }

  /**
   * 分配菜单权限
   *
   * @param roleId 角色ID
   * @param data 菜单ID集合
   */
  static updateRoleMenus(roleId: string, data: string[]) {
    return request({
      url: `${ROLE_BASE_URL}/updateGroupNavis`,
      method: "post",
      data: { groupId: roleId, navis: data },
    });
  }

  /**
   * 获取角色表单数据
   *
   * @param id 角色ID
   * @returns 角色表单数据
   */
  static getFormData(id: number) {
    return request<any, Groupp>({
      url: `${ROLE_BASE_URL}/${id}/form`,
      method: "get",
    });
  }

  /** 添加角色 */
  static add(data: Groupp) {
    return request({
      url: `${ROLE_BASE_URL}`,
      method: "post",
      data: data,
    });
  }

  /**
   * 更新角色
   *
   * @param id 角色ID
   * @param data 角色表单数据
   */
  static update(data: Groupp) {
    return request({
      url: `${ROLE_BASE_URL}`,
      method: "post",
      data: data,
    });
  }

  /**
   * 批量删除角色，多个以英文逗号(,)分割
   *
   * @param ids 角色ID字符串，多个以英文逗号(,)分割
   */
  static deleteByIds(ids: string) {
    return request({
      url: `${ROLE_BASE_URL}/${ids}`,
      method: "delete",
    });
  }
}

export default RoleAPI;

/** 角色分页查询参数 */
export interface RolePageQuery {
  // 页长
  length?: number;
  // 页数
  start?: number;
  // 角色名
  name?: string;
}

/** 角色分页对象 */
export interface Groupp {
  /** 角色ID */
  id?: string;
  /** 角色名称 */
  name?: string;
  /** 标识 */
  identify?: string;
  /** 备注 */
  remark?: string;
  /** 创建时间 */
  createTime?: string;
  /** 修改时间 */
  modifiedTime?: string;
}
