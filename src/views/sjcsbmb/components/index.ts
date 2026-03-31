import request from "@/utils/request";
class RoleAPI {
  /** 获取角色分页数据 */
  static getPage(queryParams?: PageQuery) {
    return request<any, PageResult<PageQuery[]>>({
      url: `/register/topcarSign/list`,
      method: "get",
      params: queryParams,
    });
  }
  /** 获取BOM列表 */
  static getBomList(val: any) {
    return request({
      url: `/bomTree/getBomList`,
      method: "get",
      params: val,
    });
  }
  static getExcelExport(queryParams?: PageQuery) {
    return request<any, PageResult<PageQuery[]>>({
      url: `/sh/jb/excelExport`,
      method: "get",
      params: queryParams,
    });
  }
  /** 新增保存 */
  static saveOrUpdate(data?: RuleForm) {
    return request({
      url: `register/topcarSign/saveOrUpdate`,
      method: "post",
      data: data,
    });
  }

  /** 详情接口 */
  static getdetail(id: any) {
    return request({
      url: `register/topcarSign/details`,
      method: "get",
      params: id,
    });
  }
  /** 发布/批量发布 */
  static changeStatus(ids: any) {
    return request({
      url: `/sh/jb/status`,
      method: "post",
      data: ids,
    });
  }

  static changeType(ids: any) {
    return request({
      url: `/sh/jb/type`,
      method: "post",
      data: ids,
    });
  }
  /** 发布/批量推送 */
  static pushStatus(ids: any) {
    return request({
      url: `sh/jb/pushStatus`,
      method: "post",
      data: ids,
    });
  }
  static deleteBatch(ids: any) {
    return request({
      url: `/register/topcarSign/deleteBatch`,
      method: "post",
      data: ids,
    });
  }
  static exportWord(ids: any) {
    return request({
      url: `/register/topcarSign/exportWord`,
      method: "post",
      data: ids,
    });
  }
  static deleteInBulk(ids: any) {
    return request({
      url: `/sh/jb/deleteBatch`,
      method: "post",
      data: ids,
    });
  }
}

export default RoleAPI;

/** 角色分页查询参数 */
export interface PageQuery {
  pageNum: number;
  pageSize: number;
  /** 搜索关键字 */
  keywords?: string;
  /** 开始时间 */
  startTime?: string;

  /** 结束时间 */
  endTime?: string;
  /** 角色编码 */
  code?: string;
  /** 角色ID */
  id?: number;
  /** 角色名称 */
  name?: string;
  /** 排序 */
  sort?: number;
  /** 角色状态 */
  status?: number;
  /** 创建时间 */
  createTime?: Date;
  /** 修改时间 */
  updateTime?: Date;
  industry?: number;
  category?: string;
  theme?: string;
  level?: string;
  digest?: string;
  title?: string;
  txt?: string;
  dateTimeRange?: string;
}
export interface RuleForm {
  id?: string;
  industry?: number;
  category?: string;
  theme?: string;
  level?: string;
  digest?: string;
  title?: string;
  status?: number;
  txt?: string;
  policyFiles?: any
}

