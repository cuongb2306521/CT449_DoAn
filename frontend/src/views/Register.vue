<template>
  <div class="page">
    <h4>Đăng Ký</h4>
    <RegisterForm :register="register" @submit:register="createAccount" />
    <p v-if="message" class="mt-3">{{ message }}</p>
  </div>
</template>

<script>
import RegisterForm from "@/components/RegisterForm.vue";
import AuthService from "@/services/auth.service"; // or NhanVienService / api service

export default {
  name: "Register",
  components: {
    RegisterForm,
  },
  data() {
    return {
      register: {
        HoTenNV: "",
        Password: "",
        ChucVu: "Nhân viên",
        DiaChi: "",
        SoDienThoai: "",
      },
      message: "",
    };
  },
  methods: {
    async createAccount(data) {
      this.message = "";
      try {
        await AuthService.register(data);
        this.message = "Đăng ký tài khoản thành công!";
        setTimeout(() => {
          this.$router.push({ name: "login" }); // adjust route name to match router/index.js
        }, 800);
      } catch (error) {
        console.error("Registration error:", error);
        this.message =
          error.response?.data?.message ||
          error.message ||
          "Có lỗi xảy ra khi đăng ký.";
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
