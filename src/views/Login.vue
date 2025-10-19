<template>

  <el-row type="flex" class="row-bg" justify="center">

    <el-col :xl="{span:10,offset:1}" :lg="{span:10,offset:1}" style="float:left;position:relative;left: 10%">
      <h2>欢迎使用管理系统</h2>
      <el-image :src="require('@/assets/logo.png')" style="width: 480px;height: 350px"></el-image>
      <h3> 管理至简</h3>
    </el-col>

    <el-col :xl="{span:1,offset:1}" :lg="{span:1,offset:1}">
      <!-- 使用内联 style 将分割线拉满视窗高度 -->
      <el-divider direction="vertical" style="height:100vh"></el-divider>
    </el-col>
    <el-col :xl="{span:10,offset:1}" :lg="{span:10,offset:1}" style="float:left;position:relative;right: 5%">
      <el-form :model="loginFrom" :rules="rules" ref="loginFrom" label-width="100px" class="demo-loginFrom">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="loginFrom.username" style="width: 390px;float: left;"></el-input>
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="loginFrom.password" style="width: 390px;float: left;"></el-input>
        </el-form-item>
        <el-form-item label="验证码" prop="code">
          <el-input v-model="loginFrom.code" style="width: 260px;float: left;"></el-input>
          <el-image :src="codeImg" class="codeImg"></el-image>
        </el-form-item>

        <el-form-item style="float: left;position: relative;left: 10%;margin-top: 30px">
          <el-button type="primary" @click="submitForm('loginFrom')">登录</el-button>
          <el-button @click="resetForm('loginFrom')">重置</el-button>
        </el-form-item>
      </el-form>

    </el-col>


  </el-row>

</template>

<script>
export default {
  name: "Login",
  data() {
    return {
      loginFrom: {
        username: '',
        password: '',
        code: '',
        token: ''
      },
      rules: {
        username: [
          {required: true, message: '请输入用户名', trigger: 'blur'},
        ],
        password: [
          {required: true, message: '请输入密码', trigger: 'change'}
        ],
        code: [
          {required: true, message: '请输入验证码', trigger: 'blur'},
          {min: 5, max: 5, message: '验证码为5位', trigger: 'blur'}
        ]
      },
      codeImg: ''
    };
  },
  methods: {
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.$axios.post('/login', this.loginFrom).then(({headers, data}) => {
          console.log('headers：', headers);
          const jwt = data.headers['authorization'] || data.headers['Authorization']
          console.log("用户点击登陆时，提交的随机码：", jwt)
          this.$store.commit('SET_TOKEN', jwt)
          this.$router.push("/index")
        }
      )
      .
        catch(error => {
          console.log('登录请求失败：', error);
        })
      }
    else
      {
        console.log('error submit!!');
        return false;
      }
    }
)
;
},
resetForm(formName)
{
  this.$refs[formName].resetFields();
}
,
getCapthca()
{
  this.$axios.get('/captcha').then(res => {
    if (res.data && res.data.data) {
      this.loginFrom.token = res.data.data.token || ''
      console.log("mock(模拟服务器生成的随机码：)", this.loginFrom.token)
      this.codeImg = res.data.data.captchaImg
    }
  })
      .catch(error => {
        console.log('获取验证码失败：', error)
      })
}
// 获取验证码图片
},
created()
{
  this.getCapthca()
}
}
</script>


<style scoped>
.el-row {
  align-items: center;
  min-height: 100vh;
  height: 100%;
  display: flex;
  text-align: center;
}

/* 分割线采用内联样式控制高度 */
.codeImg {
  float: left;
  margin-left: 10px;
  border-radius: 5px;
}
</style>
