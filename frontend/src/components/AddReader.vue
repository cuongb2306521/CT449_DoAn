<template>
  <Form @submit="submitDocGia" :validation-schema="docGiaFormSchema">
    <div class="form-group mb-3">
      <label for="HoLot">Họ lót</label>
      <Field
        id="HoLot"
        name="HoLot"
        type="text"
        class="form-control"
        v-model="docGiaLocal.HoLot"
      />
      <ErrorMessage name="HoLot" class="error-feedback text-danger small" />
    </div>

    <div class="form-group mb-3">
      <label for="Ten">Tên</label>
      <Field
        id="Ten"
        name="Ten"
        type="text"
        class="form-control"
        v-model="docGiaLocal.Ten"
      />
      <ErrorMessage name="Ten" class="error-feedback text-danger small" />
    </div>

    <div class="form-group mb-3">
      <label for="NgaySinh">Ngày sinh</label>
      <Field
        id="NgaySinh"
        name="NgaySinh"
        type="date"
        class="form-control"
        v-model="docGiaLocal.NgaySinh"
      />
      <ErrorMessage name="NgaySinh" class="error-feedback text-danger small" />
    </div>

    <div class="form-group mb-3">
      <label for="Phai">Phái</label>
      <Field
        id="Phai"
        name="Phai"
        as="select"
        class="form-control"
        v-model="docGiaLocal.Phai"
      >
        <option value="Nam">Nam</option>
        <option value="Nữ">Nữ</option>
      </Field>
      <ErrorMessage name="Phai" class="error-feedback text-danger small" />
    </div>

    <div class="form-group mb-3">
      <label for="DienThoai">Điện thoại</label>
      <Field
        id="DienThoai"
        name="DienThoai"
        type="tel"
        class="form-control"
        v-model="docGiaLocal.DienThoai"
      />
      <ErrorMessage name="DienThoai" class="error-feedback text-danger small" />
    </div>

    <div class="form-group mb-3">
      <label for="DiaChi">Địa chỉ</label>
      <Field
        id="DiaChi"
        name="DiaChi"
        type="text"
        class="form-control"
        v-model="docGiaLocal.DiaChi"
      />
      <ErrorMessage name="DiaChi" class="error-feedback text-danger small" />
    </div>

    <div class="form-group d-flex gap-2">
      <button type="submit" class="btn btn-primary m-1">Tạo</button>
      <button type="button" class="btn btn-danger m-1" @click="cancel">
        Thoát
      </button>
    </div>
  </Form>
</template>

<script>
import * as yup from "yup";
import { Form, Field, ErrorMessage } from "vee-validate";

export default {
  name: "DocGiaForm",
  components: {
    Form,
    Field,
    ErrorMessage,
  },
  emits: ["submit:docgia"],
  data() {
    const docGiaFormSchema = yup.object().shape({
      HoLot: yup
        .string()
        .required("Họ lót phải có giá trị.")
        .max(50, "Họ lót tối đa 50 ký tự."),
      Ten: yup
        .string()
        .required("Tên phải có giá trị.")
        .max(20, "Tên tối đa 20 ký tự."),
      NgaySinh: yup.string().required("Ngày sinh phải có giá trị."),
      Phai: yup.string().oneOf(["Nam", "Nữ"], "Phái không hợp lệ."),
      DiaChi: yup.string().max(100, "Địa chỉ tối đa 100 ký tự."),
      DienThoai: yup
        .string()
        .required("Số điện thoại phải có giá trị.")
        .matches(/^(09|03|07|08|05)[0-9]{8}$/, "Số điện thoại không hợp lệ."),
    });

    return {
      docGiaLocal: {
        HoLot: "",
        Ten: "",
        NgaySinh: "",
        Phai: "Nam",
        DiaChi: "",
        DienThoai: "",
      },
      docGiaFormSchema,
    };
  },
  methods: {
    submitDocGia(values) {
      this.$emit("submit:docgia", {
        ...this.docGiaLocal,
        ...values,
      });
    },
    cancel() {
      const reply = window.confirm("Bạn có muốn thoát mà không lưu thay đổi?");
      if (reply) {
        this.$router.back();
      }
    },
  },
};
</script>

<style scoped>
@import "@/assets/form.css";
</style>