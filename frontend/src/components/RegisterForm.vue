<template>
  <Form @submit="submitRegister" :validation-schema="registerFormSchema">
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
      <label for="HoTenNV">Họ và tên nhân viên</label>
      <Field
        id="HoTenNV"
        name="HoTenNV"
        type="text"
        class="form-control"
        v-model="nhanVienLocal.HoTenNV"
      />
      <ErrorMessage name="HoTenNV" class="error-feedback text-danger small" />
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

    <div class="form-group mb-3">
      <label for="ChucVu">Chức vụ</label>
      <Field
        id="ChucVu"
        name="ChucVu"
        type="text"
        class="form-control"
        v-model="nhanVienLocal.ChucVu"
      />
      <ErrorMessage name="ChucVu" class="error-feedback text-danger small" />
    </div>

    <div class="form-group mb-3">
      <label for="DiaChi">Địa chỉ</label>
      <Field
        id="DiaChi"
        name="DiaChi"
        type="text"
        class="form-control"
        v-model="nhanVienLocal.DiaChi"
      />
      <ErrorMessage name="DiaChi" class="error-feedback text-danger small" />
    </div>

    

    <div class="form-group d-flex gap-2">
      <button type="submit" class="btn btn-primary m-1">Đăng ký</button>
      <button type="button" class="btn btn-danger m-1" @click="cancel">
        Thoát
      </button>
      <button type="button" class="btn btn-success m-1" @click="login">
        Đăng Nhập
      </button>
    </div>
  </Form>
</template>

<script>
import * as yup from "yup";
import { Form, Field, ErrorMessage } from "vee-validate";
import AuthService from "@/services/auth.service";
export default {
  name: "NhanVienRegisterForm",
  components: {
    Form,
    Field,
    ErrorMessage,
  },
  emits: ["submit:register"],
  data() {
    const registerFormSchema = yup.object().shape({
      HoTenNV: yup
        .string()
        .required("Họ tên nhân viên phải có giá trị.")
        .min(2, "Họ tên phải ít nhất 2 ký tự.")
        .max(50, "Họ tên tối đa 50 ký tự."),
      Password: yup
        .string()
        .required("Mật khẩu phải có giá trị.")
        .min(6, "Mật khẩu phải ít nhất 6 ký tự.")
        .max(100, "Mật khẩu tối đa 100 ký tự."),
      ChucVu: yup.string().max(50, "Chức vụ tối đa 50 ký tự."),
      DiaChi: yup.string().max(100, "Địa chỉ tối đa 100 ký tự."),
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
        "Số điện thoại đã tồn tại.",
        async (value) => {
            if (!value || !/^(09|03|07|08|05)[0-9]{8}$/.test(value)) {
            return true; // let the format test handle invalid/incomplete numbers first
            }
            const res = await AuthService.ifNumberExist(value);
            const exists = typeof res === "boolean" ? res : Boolean(res?.exists);
            console.log("Form:", exists);
            return !exists; // false -> shows "Số điện thoại đã tồn tại."
        }
        )
    });

    return {
      nhanVienLocal: {
        HoTenNV: "",
        Password: "",
        ChucVu: "Nhân viên",
        DiaChi: "",
        SoDienThoai: "",
      },
      registerFormSchema,
    };
  },
  methods: {
    submitRegister(values) {
      console.log("Form valid, submitting:", values, this.nhanVienLocal);
    this.$emit("submit:register", {
      ...this.nhanVienLocal,
      ...values,
    });
    },
    cancel() {
      const reply = window.confirm("Bạn có muốn thoát mà không lưu thay đổi?");
      if (reply) {
        this.$router.push("/login");
      }
    },
    login() {
      const reply = window.confirm("Bạn có muốn thoát mà không lưu thay đổi?");
      if (reply) {
        this.$router.push("/login");
      }
    },
    
  },
};
</script>

<style scoped>
@import "@/assets/form.css";
</style>