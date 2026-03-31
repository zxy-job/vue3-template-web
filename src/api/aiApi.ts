import request from "@/utils/request";

const Ai_BASE_URL = "https://api.deepseek.com/v1";
const Ai_BASE_URL1 = "https://api.deepseek.com/v1/chat/completions";

class aiAPI {
  /**
   * 获取用户分页列表
   *
   * @param queryParams 查询参数
   */
  static getResult(data: string, apiKey: string) {
    console.info("data========", data);
    return request<any>({
      //   headers: { Authorization: `Bearer ${apiKey}` },
      headers: {
        Authorization: "Bearer sk-3b43c9dd6ba34b7eaec9c135864220e6",
        "Content-Type": "application/json",
      },
      url: `${Ai_BASE_URL1}`,
      method: "post",
      data,
    });
  }
}
export default aiAPI;
