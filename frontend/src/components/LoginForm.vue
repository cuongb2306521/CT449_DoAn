<template>
  <Form @submit="submitLogin" :validation-schema="LoginFormSchema">
    <div class="form-group mb-3">
      <label for="SoDienThoai">Điện thoại</label>
      <Field
        id="SoDienThoai"
        name="SoDienThoai"
        type="tel"
        class="form-control"
        v-model="nhanVienLocal.SoDienThoai"
      />
      <ErrorMessage name="SoDienThoai" class="error-feedback text-danger small" />
    </div>
    
    <div class="form-group mb-3">
      <label for="Password">Mật khẩu</label>
      <Field
        id="Password"
        name="Password"
        type="password"
        class="form-control"
        v-model="nhanVienLocal.Password"
      />
      <ErrorMessage name="Password" class="error-feedback text-danger small" />
    </div>

    <div class="form-group d-flex gap-2">
      <button type="submit" class="btn btn-success m-1">Đăng Nhập</button>
      <button type="button" class="btn btn-secondary m-1" @click="cancel">
        Thoát
      </button>
    </div>
  </Form>
</template>

<script>
import * as yup from "yup";
import { Form, Field, ErrorMessage } from "vee-validate";
import AuthService from "@/services/auth.service";

export default {
  name: "NhanVienLoginForm",
  components: {
    Form,
    Field,
    ErrorMessage,
  },
  emits: ["submit:login"],
  data() {
    const LoginFormSchema = yup.object().shape({
      Password: yup
        .string()
        .required("Mật khẩu phải có giá trị.")
        .min(6, "Mật khẩu phải ít nhất 6 ký tự.")
        .max(100, "Mật khẩu tối đa 100 ký tự."),
      SoDienThoai: yup
        .string()
        .nullable()
        .test(
            "valid-vn-phone",
            "Số điện thoại không hợp lệ.",
            (value) => !value || /^(09|03|07|08|05)[0-9]{8}$/.test(value)
        )
        .test(
        "unique-phone",
        "Số điện thoại không tồn tại.",
        async (value) => {
            if (!value || !/^(09|03|07|08|05)[0-9]{8}$/.test(value)) {
            return true; // let the format test handle invalid/incomplete numbers first
            }
            const res = await AuthService.ifNumberExist(value);
            const exists = typeof res === "boolean" ? res : Boolean(res?.exists);
            console.log("Form:", exists);
            return exists; // false -> shows "Số điện thoại đã tồn tại."
        }
        )
    });

    return {
      nhanVienLocal: {
        Password: "",
        SoDienThoai: "",
      },
      LoginFormSchema,
    };
  },
  methods: {
    submitLogin(values) {
      console.log("Form valid, submitting:", values, this.nhanVienLocal);
    this.$emit("submit:login", {
      ...this.nhanVienLocal,
      ...values,
    });
    },
    cancel() {
      const reply = window.confirm("Bạn có muốn thoát mà không lưu thay đổi?");
      if (reply) {
        this.$router.push("/");
      }
    },
    
  },
};
</script>

<style scoped>
@import "@/assets/form.css";
</style>