<template>
  <div class="page">
    <h4 class="uppercase mb-3">Tạo độc giả mới</h4>
    <RegisterForm :docgia="register" @submit:docgia="createAccount" />
    <p v-if="message" class="mt-3">{{ message }}</p>
  </div>
</template>

<script>
import RegisterForm from "@/components/AddReader.vue";
import DocgiaService from "@/services/docgia.service";

export default {
  name: "Register",
  components: {
    RegisterForm,
  },
  data() {
    return {
      register: {
        HoLot: "",
        Ten: "",
        NgaySinh: "",
        Phai: "Nam",
        DiaChi: "",
        DienThoai: "",
      },
      message: "",
    };
  },
  methods: {
    async createAccount(data) {
      this.message = "";
      try {
        console.log("Creating reader:", data);
        await DocgiaService.create(data);
        this.message = "Tạo độc giả mới thành công!";
        setTimeout(() => {
          this.$router.back();
        }, 800);
      } catch (error) {
        console.error("Create reader error:", error);
        this.message =
          error.response?.data?.message ||
          error.message ||
          "Có lỗi xảy ra khi tạo độc giả.";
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