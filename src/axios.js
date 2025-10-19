import axios from"axios";
import router from "./router";
import Element from "element-ui"

// 创建一个自定义的axios实例，用于统一配置请求参数
const request = axios.create({
    timeout: 5000,
    headers: {
        'Content-Type': "application/json;charset=utf-8"
    }
})

request.interceptors.request.use(config => {
    config.headers['Authorization'] = localStorage.getItem("token");
    return config;
});


request.interceptors.response.use(
    response => {
        let res = response.data
        console.log("拦截器-res:",res)
        if (res && res.code === 200) {
            return response
        } else {
            Element.Message.error(res && res.msg ? res.msg : '系统异常')
            return Promise.reject(res)
        }
    },
    error => {
        // 增强鲁棒性：先确认 error.response 是否存在
        const resp = error && error.response
        if (resp && resp.data) {
            // 覆盖错误消息为后端返回的 msg（如果有）
            error.message = resp.data.msg || error.message
        }
        if (resp && resp.status === 401) {// 未授权状态
            router.push("/login")
        }
        // 使用正确的 error.message 字段并增加容错
        Element.Message.error(error.message || '请求异常', {duration: 3000})
        return Promise.reject(error)

    }
)
export default request
