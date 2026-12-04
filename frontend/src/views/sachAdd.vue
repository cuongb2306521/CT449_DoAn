<template>
  <div class="container mt-3">
    <h3 class="mb-3">Thêm Tác Phẩm</h3>

    <Form
      :key="formKey"
      :initial-values="sachLocal"
      :validation-schema="sachFormSchema"
      @submit="submitSach"
    >

      <div class="form-group mb-3">
        <label for="TenSach" class="form-label">Tên sách</label>
        <Field
          id="TenSach"
          name="TenSach"
          type="text"
          class="form-control"
        />
        <ErrorMessage name="TenSach" class="error-feedback text-danger small" />
      </div>

      <div class="form-group mb-3">
        <label for="DonGia" class="form-label">Đơn giá (VNĐ)</label>
        <Field
          id="DonGia"
          name="DonGia"
          type="number"
          min="0"
          step="1000"
          class="form-control"
        />
        <ErrorMessage name="DonGia" class="error-feedback text-danger small" />
      </div>

      <div class="form-group mb-3">
        <label for="SoQuyen" class="form-label">Số quyển</label>
        <Field
          id="SoQuyen"
          name="SoQuyen"
          type="number"
          min="0"
          step="1"
          class="form-control"
        />
        <ErrorMessage name="SoQuyen" class="error-feedback text-danger small" />
      </div>

      <div class="form-group mb-3">
        <label for="NamXuatBan" class="form-label">Năm xuất bản</label>
        <Field
          id="NamXuatBan"
          name="NamXuatBan"
          type="number"
          min="1900"
          :max="currentYear"
          class="form-control"
        />
        <ErrorMessage name="NamXuatBan" class="error-feedback text-danger small" />
      </div>

      <div class="form-group mb-3">
        <label for="MaNXB" class="form-label">Mã nhà xuất bản</label>
        <Field
          id="MaNXB"
          name="MaNXB"
          type="text"
          class="form-control"
        />
        <ErrorMessage name="MaNXB" class="error-feedback text-danger small" />
      </div>

      <div class="form-group mb-3">
        <label for="NguonGoc_TacGia" class="form-label">Nguồn gốc / Tác giả</label>
        <Field
          id="NguonGoc_TacGia"
          name="NguonGoc_TacGia"
          type="text"
          class="form-control"
        />
        <ErrorMessage
          name="NguonGoc_TacGia"
          class="error-feedback text-danger small"
        />
      </div>

      <div class="form-group mt-4 d-flex gap-2">
        <button type="submit" class="btn btn-primary">
          <i class="fas fa-save me-1"></i> Lưu
        </button>

        <button
          v-if="sachLocal._id"
          type="button"
          class="btn btn-danger"
          @click="deleteSach"
        >
          <i class="fas fa-trash me-1"></i> Xóa
        </button>

        <button
          type="button"
          class="btn btn-secondary"
          @click="$router.back()"
        >
          Hủy
        </button>
      </div>
    </Form>
  </div>
</template>

<script>
import * as yup from "yup";
import { Form, Field, ErrorMessage } from "vee-validate";
import SachService from "@/services/sach.service";

export default {
  name: "sachAdd",
  components: {
    Form,
    Field,
    ErrorMessage,
  },
  props: {
    sach: {
      type: Object,
      required: false,
      default: null,
    },
  },
  emits: ["submit:sach", "delete:sach"],
  data() {
    const currentYear = new Date().getFullYear();

    const sachFormSchema = yup.object().shape({
      TenSach: yup
        .string()
        .required("Tên sách phải có giá trị.")
        .min(2, "Tên sách phải ít nhất 2 ký tự.")
        .max(150, "Tên sách tối đa 150 ký tự."),
      DonGia: yup
        .number()
        .typeError("Đơn giá phải là số.")
        .required("Đơn giá không được để trống.")
        .min(0, "Đơn giá không được âm."),
      SoQuyen: yup
        .number()
        .typeError("Số quyển phải là số.")
        .integer("Số quyển phải là số nguyên.")
        .required("Số quyển không được để trống.")
        .min(0, "Số quyển không được âm."),
      NamXuatBan: yup
        .number()
        .typeError("Năm xuất bản phải là số.")
        .integer("Năm xuất bản phải là số nguyên.")
        .required("Năm xuất bản không được để trống.")
        .min(1900, "Năm xuất bản không hợp lệ.")
        .max(currentYear, `Năm xuất bản không được lớn hơn ${currentYear}.`),
      MaNXB: yup
        .string()
        .required("Mã nhà xuất bản không được để trống.")
        .max(20, "Mã nhà xuất bản tối đa 20 ký tự."),
      NguonGoc_TacGia: yup
        .string()
        .required("Tác giả / nguồn gốc không được để trống.")
        .max(100, "Tác giả / nguồn gốc tối đa 100 ký tự."),
    });

    return {
      currentYear,
      sachLocal: this.normalizeSach(this.sach),
      formKey: 0,
      sachFormSchema,
    };
  },
  watch: {
    sach: {
      deep: true,
      handler(newVal) {
        this.sachLocal = this.normalizeSach(newVal);
        this.formKey += 1;
      },
    },
  },
  methods: {
    normalizeSach(sach) {
      return {
        _id: sach?._id?.$oid || sach?._id || "",
        MaSach: sach?.MaSach || "",
        TenSach: sach?.TenSach || "",
        DonGia: Number(sach?.DonGia ?? 0),
        SoQuyen: Number(sach?.SoQuyen ?? 0),
        NamXuatBan: Number(sach?.NamXuatBan ?? new Date().getFullYear()),
        MaNXB: sach?.MaNXB || "",
        NguonGoc_TacGia: sach?.NguonGoc_TacGia || "",
      };
    },
    async submitSach(values) {
    const payload = {
        ...this.sachLocal,
        ...values,
        DonGia: Number(values.DonGia),
        SoQuyen: Number(values.SoQuyen),
        NamXuatBan: Number(values.NamXuatBan),
    };

  if (!payload._id) {
    delete payload._id;
  }

  try {
    console.log("Creating Book:", payload);
    const created = await SachService.create(payload);
    this.$emit("submit:sach", created?.data || created);
    alert("Thêm sách thành công!");
    this.$router.push({ name: "sach" }); // adjust to your book list route name
  } catch (error) {
    console.error("Error creating book:", error);
    alert(error?.response?.data?.message || "Không thể thêm sách mới.");
  }
},
  },
};
</script>

<style scoped>
.error-feedback {
  display: block;
  margin-top: 0.25rem;
}
</style>