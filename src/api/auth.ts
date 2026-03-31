import request from "@/utils/request";
class AuthAPI {
  /** 登录 接口*/
  static login(data: LoginData) {
    const formData = new FormData();
    formData.append("loginName", data.username);
    formData.append("password", data.md5password);
    formData.append("captcha", data.captchaCode);
    formData.append("type", data.type);
    return request<any, LoginResult>({
      url: `/pms/login`,
      method: "post",
      data: formData,
    });
  }
  /** 短信登录 接口*/
  static login2(data: LoginDataDX) {
    const formData = new FormData();
    formData.append("loginName", data.loginName);
    formData.append("captcha", data.captcha);
    formData.append("smsCode", data.smsCode);
    formData.append("type", data.type);
    return request<any, LoginResult>({
      url: `/pms/login`,
      method: "post",
      data: formData,
    });
  }
  /** 注销 接口*/
  static logout() {
    return request({
      url: `/pms/logout`,
      method: "post",
    });
  }

  /** 获取验证码 接口*/
  static getCaptcha() {
    return request({
      url: `/captcha`,
      method: "get",
      headers: {
        responseType: "blob",
      },
    });
  }
  /** 获取短信验证码 接口*/
  static getSmsCodea(data: any) {
    return request({
      url: `/pms/smsCode`,
      method: "post",
      data: data
    });
  }
  /** 注册 接口*/
  static getregister(data: registerCom) {
    return request({
      url: `/pms/register`,
      method: "post",
      data: data,
    });
  }
  /** 修改当前登录用户密码 */
  static updatePassword(val: any) {
    return request({
      url: `/manager/updatePwd/${val.id}`,
      method: "post",
      params: val,
    });
  }
}

export default AuthAPI;

/** 登录请求参数 */
export interface LoginData {
  /** 用户名 */
  username: string;
  /** 密码 */
  password: string;
  /** md5密码 */
  md5password: string;
  /** 验证密码 */
  captchaCode: string;
  type: string;
}
/** 登录请求参数 */
export interface LoginDataDX {
  loginName: string;
  captcha: string;
  smsCode: string;
  type: string;
}
/** 注册请求参数 */
export interface registerCom {
  loginName?: number;
  password?: string;
  confirmpassword?: string;
  smsCode?: string;
  captcha?: string;
  type?: string;

}
/** 登录响应 */
export interface LoginResult {
  /**
 * 访问token
 */
  token?: any;
  /**
   * 用户名
   */
  username?: string;
  /**
   * 用户信息
   */
  user?: any;
  /**
   * 路由
   */
  navigations?: any[];
}

/** 验证码响应 */
export interface CaptchaResult {
  /** 验证码缓存key */
  captchaKey: string;
  /** 验证码图片Base64字符串 */
  captchaBase64: string;
}
