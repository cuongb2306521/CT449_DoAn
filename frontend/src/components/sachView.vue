<script>
export default {
  name: "BookCard",
  props: {
    book: {
      type: Object,
      required: true,
    },
    tenNXB: {
      type: [String, Object],
      default: null,
    },
  },
  computed: {
    publisherName() {
      if (!this.tenNXB) return "Chưa cập nhật";
      if (typeof this.tenNXB === "string") return this.tenNXB;
      return this.tenNXB.TenNXB || "Chưa cập nhật";
    },
  },
  methods: {
    getBookImage(book) {
      if (!book) return "";
      if (book.HinhAnh) return book.HinhAnh;
      if (!book.MaSach) return "";
      return new URL(`../assets/img/sanpham/${book.MaSach}.png`, import.meta.url).href;
    },
    formatPrice(price) {
      return Number(price || 0).toLocaleString("vi-VN");
    },
  },
};
</script>

<template>
  <div v-if="book" class="card border-0 shadow-sm overflow-hidden">
    <div class="row g-0">
      <div class="col-md-4 bg-light d-flex align-items-center justify-content-center p-4">
        <img
          :src="getBookImage(book)"
          :alt="book.TenSach || 'Ảnh sách'"
          class="img-fluid rounded shadow-sm"
          style="max-height: 360px; object-fit: contain;"
        />
      </div>

      <div class="col-md-8">
        <div class="card-body p-4 d-flex flex-column h-100">
          <div class="d-flex flex-wrap align-items-center gap-2 mb-2">
            <span class="badge bg-dark">{{ book.MaSach }}</span>
            <span
              class="badge rounded-pill"
              :class="
                Number(book.SoQuyen) > 0
                  ? 'bg-success-subtle text-success border border-success-subtle'
                  : 'bg-danger-subtle text-danger border border-danger-subtle'
              "
            >
              {{ Number(book.SoQuyen) > 0 ? `Còn ${book.SoQuyen} quyển` : "Hết hàng" }}
            </span>
          </div>

          <h3 class="fw-bold text-dark mb-3">{{ book.TenSach }}</h3>

          <div class="fs-4 fw-bold text-danger mb-4">
            {{ formatPrice(book.DonGia) }}đ
          </div>

          <ul class="list-group list-group-flush mb-4">
            <li class="list-group-item px-0 d-flex justify-content-between gap-3">
              <span class="text-muted">Tác giả / Nguồn gốc:</span>
              <span class="fw-semibold text-end">{{ book.NguonGoc_TacGia || "Chưa cập nhật" }}</span>
            </li>
            <li class="list-group-item px-0 d-flex justify-content-between gap-3">
              <span class="text-muted">Năm xuất bản:</span>
              <span class="fw-semibold text-end">{{ book.NamXuatBan || "Chưa cập nhật" }}</span>
            </li>
            <li class="list-group-item px-0 d-flex justify-content-between gap-3">
              <span class="text-muted">Nhà xuất bản:</span>
              <span class="fw-semibold text-end">{{ publisherName }}</span>
            </li>
          </ul>

          <div class="mt-auto d-flex flex-wrap gap-2">
            <router-link
            :to="`/sach/muon/${book.MaSach}`"
            class="btn btn-sm btn-dark rounded-pill view-btn"
          >
            <i class="fa fa-hand-holding-hand me-1 align-item-center"></i> Mượn
          </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>