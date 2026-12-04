<template>
  <Form @submit="submitDocGia" :validation-schema="docGiaFormSchema">
    <div v-if="docGiaLocal.MaDocGia" class="form-group mb-3">
      <label for="MaDocGia">Mã độc giả</label>
      <input
        id="MaDocGia"
        type="text"
        class="form-control"
        :value="docGiaLocal.MaDocGia"
        disabled
      />
    </div>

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
      <button type="submit" class="btn btn-primary m-1">Lưu</button>
      <button
        v-if="docGiaLocal._id || docGiaLocal.MaDocGia"
        type="button"
        class="btn btn-outline-danger m-1"
        @click="deleteDocGia"
      >
        Xóa
      </button>
      <button type="button" class="btn btn-danger m-1" @click="cancel">
        Thoát
      </button>
    </div>
  </Form>
</template>

<script>
import * as yup from "yup";
import { Form, Field, ErrorMessage } from "vee-validate";

function toDateInputValue(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return String(value).slice(0, 10);
  }
  return date.toISOString().slice(0, 10);
}

export default {
  name: "EditReader",
  components: {
    Form,
    Field,
    ErrorMessage,
  },
  props: {
    docgia: {
      type: Object,
      default: () => ({}),
    },
  },
  emits: ["submit:docgia", "delete:docgia"],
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
      docGiaLocal: this.buildLocalReader(this.docgia),
      docGiaFormSchema,
    };
  },
  watch: {
    docgia: {
      handler(newVal) {
        this.docGiaLocal = this.buildLocalReader(newVal);
      },
      deep: true,
    },
  },
  methods: {
    buildLocalReader(source = {}) {
      const item = source || {};
      return {
        _id: item._id || "",
        MaDocGia: item.MaDocGia || "",
        HoLot: item.HoLot || "",
        Ten: item.Ten || "",
        NgaySinh: toDateInputValue(item.NgaySinh),
        Phai: item.Phai || "Nam",
        DienThoai: item.DienThoai || "",
        DiaChi: item.DiaChi || "",
      };
    },
    submitDocGia(values) {
      this.$emit("submit:docgia", {
        ...this.docGiaLocal,
        ...values,
      });
    },
    deleteDocGia() {
      this.$emit("delete:docgia", this.docGiaLocal);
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