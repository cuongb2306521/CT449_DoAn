<template>
  <div class="page">
    <h4>Đăng Nhập</h4>
    <LoginForm :login="loginForm" @submit:login="loginAccount" />
    <p v-if="message" class="mt-3">{{ message }}</p>
  </div>
</template>

<script>
import LoginForm from "@/components/LoginForm.vue";
import AuthService from "@/services/auth.service";
import { setCurrentUser } from "@/services/auth.state";

export default {
  name: "Login",
  components: {
    LoginForm,
  },
  data() {
    return {
      loginForm: {
        SoDienThoai: "",
        Password: "",
      },
      message: "",
    };
  },
  methods: {
    async loginAccount(data) {
        this.message = "";
        try {
        const response = await AuthService.login(data);
        const user = response?.data ?? response;

        if (user) {
            setCurrentUser(user);
        }
        console.log("Login:", JSON.stringify(user));

        this.message = "Đăng nhập thành công!";
        setTimeout(() => {
            this.$router.push("/sach");
        }, 500);
        } catch (error) {
        console.error("Login error:", error);
        this.message =
            error.response?.data?.message ||
            error.message ||
            "Có lỗi xảy ra.";
        }
    },
  },
};
</script>

<style scoped>
.page {
  max-width: 400px;
  margin: auto;
}
</style>