// Add a request interceptor
import axios from "axios";
import store from "@/store";
import router from "@/router";
import ACCESS_ENUM from "@/access/accessEnum";

axios.defaults.withCredentials = true;

// 登录态失效时正在跳转的标志，避免并发请求重复触发跳转
let redirecting = false;

/**
 * 业务码 40100 表示登录态失效（token 过期或未登录）：
 * 清除本地登录状态并跳转到登录页，登录成功后按 redirect 参数回到原页面
 */
const handleUnauthorized = (code: unknown) => {
  if (code !== 40100 || redirecting) {
    return;
  }
  // 清除本地 token 与登录用户，避免后续请求继续携带失效 token
  store.commit("user/setToken", "");
  store.commit("user/updateUser", {
    userName: "未登录",
    userRole: ACCESS_ENUM.NOT_LOGIN,
  });
  const current = router.currentRoute.value;
  // 已在登录页（如登录接口本身返回 40100）时不再跳转，避免死循环
  if (current.path === "/user/login") {
    return;
  }
  redirecting = true;
  router
    .replace(`/user/login?redirect=${encodeURIComponent(current.fullPath)}`)
    .finally(() => {
      redirecting = false;
    });
};

axios.interceptors.request.use(
  function (config) {
    // 携带登录 token 到请求头 uc-token，后端据此识别登录用户
    const token = store.state.user?.token;
    if (token) {
      config.headers["uc-token"] = token;
    }
    return config;
  },
  function (error) {
    // Do something with request error
    return Promise.reject(error);
  }
);

// Add a response interceptor
axios.interceptors.response.use(
  function (response) {
    console.log("响应", response);
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data
    // HTTP 2xx 时业务码仍可能为 40100，同样需要跳转登录页
    handleUnauthorized(response?.data?.code);
    return response;
  },
  function (error) {
    // 请求被主动取消时保持抛出，不伪装成业务失败
    if (axios.isCancel(error)) {
      return Promise.reject(error);
    }
    // 接口请求失败时不再抛出未捕获异常（避免控制台整屏报红），
    // 而是统一转成业务失败响应，由各页面根据 res.code 判断并弹出提示
    const resData = error?.response?.data;
    // HTTP 非 2xx 时响应体中也可能携带 40100，同样需要跳转登录页
    handleUnauthorized(resData?.code);
    const data =
      resData && typeof resData === "object" && "code" in resData
        ? resData
        : { code: -1, message: "网络异常" };
    return {
      data,
      status: 200,
      statusText: "OK",
      headers: {},
      config: error?.config ?? {},
    };
  }
);
