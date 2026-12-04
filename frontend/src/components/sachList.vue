<script>

export default {
  name: "BookCard",
  props: {
    book: {
      type: Object,
      required: true,
    },
    user: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      isHovered: false,
    };
  },
  methods: {
    getBookImage(book) {
      if (book.HinhAnh) return book.HinhAnh;
      const suffix = this.isHovered ? "" : "";
      return new URL(`../assets/img/sanpham/${book.MaSach}${suffix}.png`, import.meta.url).href;
    },
    formatPrice(price) {
      return Number(price || 0).toLocaleString("vi-VN");
    },
  },
};
</script>

<template>
  <article
    class="card book-card h-100 rounded-4 overflow-hidden bg-white"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <!-- Cover Frame -->
    <div class="book-cover-wrap position-relative d-flex align-items-center justify-content-center p-3">
      <img
        :src="getBookImage(book)"
        :alt="getBookImage(book)"
        class="book-cover-img rounded-2"
      />

      <!-- Top-Left Book Code (Always visible) -->
      <span class="book-badge book-badge--code position-absolute top-0 start-0 m-2">
        {{ book.MaSach }}
      </span>

      <!-- Top-Right Stock Status (Shows on hover) -->
      <span
        class="book-badge book-hover-stock position-absolute top-0 end-0 m-2"
        :class="[
          book.SoQuyen > 0 ? 'book-badge--stock' : 'book-badge--out',
          { 'is-visible': isHovered }
        ]"
      >
        {{ book.SoQuyen > 0 ? `Còn ${book.SoQuyen} quyển` : "Hết hàng" }}
      </span>

      <!-- Hover Author Details -->
      <div
        class="book-hover-overlay d-flex flex-column justify-content-end p-3 text-white"
        :class="{ 'is-visible': isHovered }"
      >
        <span class="overlay-label text-uppercase mb-1">Tác giả / Nguồn gốc</span>
        <span class="overlay-author fw-medium">
          {{ book.NguonGoc_TacGia || "Chưa cập nhật" }}
        </span>
      </div>
    </div>

    <!-- Card Body -->
    <div class="card-body d-flex flex-column p-3 pt-3">
      <h6 class="book-title fw-bold text-dark mb-2" :title="book.TenSach">
        {{ book.TenSach }}
      </h6>

      <!-- Metadata Pills -->
      <div class="d-flex flex-wrap gap-1 mb-3">
        <span v-if="book.NamXuatBan" class="meta-pill">
          Năm {{ book.NamXuatBan }}
        </span>
        <span v-if="book.MaNXB" class="meta-pill">
          {{ book.MaNXB }}
        </span>
      </div>

      <!-- Footer: Price & Actions -->
      <div class="mt-auto pt-2 border-top d-flex align-items-center justify-content-between gap-2">
        <div class="text-nowrap">
          <div class="price-label text-muted">Đơn giá</div>
          <div class="price-value fw-bold">
            {{ formatPrice(book.DonGia) }}đ
          </div>
        </div>

        <div class="d-flex align-items-center gap-1">
          <template v-if="user && user.role === 'Admin'">
            <button
              type="button"
              class="btn btn-sm btn-light border text-primary action-icon-btn"
              title="Chỉnh sửa"
              @click.stop="$emit('edit-sach', book)"
            >
              <i class="fas fa-edit"></i>
            </button>
            <button
              type="button"
              class="btn btn-sm btn-light border text-danger action-icon-btn"
              title="Xoá"
              @click.stop="$emit('delete-sach', book)"
            >
              <i class="fas fa-trash"></i>
            </button>
          </template>

          <router-link
            :to="`/sach/${book._id || book.MaSach}`"
            class="btn btn-sm btn-dark rounded-pill px-3 view-btn"
          >
            <i class="fas fa-eye me-1"></i> Xem
          </router-link>
        </div>
      </div>
    </div>
  </article>
</template>


<style scoped>
.book-card {
  border: 1px solid #e5e7eb;
  box-shadow: 0 2px 10px rgba(15, 23, 42, 0.04);
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.book-hover-stock {
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity 0.2s ease, transform 0.2s ease;
  pointer-events: none;
}

.book-hover-stock.is-visible {
  opacity: 1;
  transform: translateY(0);
}

.book-card:hover {
  transform: translateY(-4px);
  border-color: #cbd5e1;
  box-shadow: 0 12px 24px rgba(15, 23, 42, 0.09);
}

.book-cover-wrap {
  height: 245px;
  background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
  border-bottom: 1px solid #f1f5f9;
}

.book-cover-img {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  box-shadow: 0 6px 16px rgba(15, 23, 42, 0.12);
  transition: transform 0.25s ease;
}

.book-card:hover .book-cover-img {
  transform: scale(1.03);
}

.book-badge {
  z-index: 3;
  font-size: 0.72rem;
  font-weight: 600;
  padding: 0.3rem 0.55rem;
  border-radius: 999px;
  line-height: 1;
}

.book-badge--code {
  background-color: rgba(15, 23, 42, 0.82);
  color: #ffffff;
  backdrop-filter: blur(4px);
}

.book-badge--stock {
  background-color: #dcfce7;
  color: #166534;
  border: 1px solid #bbf7d0;
}

.book-badge--out {
  background-color: #fee2e2;
  color: #991b1b;
  border: 1px solid #fecaca;
}

.book-hover-overlay {
  position: absolute;
  inset: 0;
  z-index: 2;
  background: linear-gradient(
    to top,
    rgba(15, 23, 42, 0.92) 0%,
    rgba(15, 23, 42, 0.55) 55%,
    rgba(15, 23, 42, 0.1) 100%
  );
  opacity: 0;
  transition: opacity 0.22s ease;
  pointer-events: none;
}

.book-hover-overlay.is-visible {
  opacity: 1;
}

.overlay-label {
  font-size: 0.68rem;
  letter-spacing: 0.06em;
  color: rgba(255, 255, 255, 0.7);
}

.overlay-author {
  font-size: 0.85rem;
  line-height: 1.35;
}

.book-title {
  font-size: 0.98rem;
  line-height: 1.35;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 2.7em;
}

.meta-pill {
  font-size: 0.73rem;
  color: #475569;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 999px;
  padding: 0.2rem 0.55rem;
}

.price-label {
  font-size: 0.7rem;
  line-height: 1.2;
}

.price-value {
  font-size: 0.98rem;
  color: #dc2626;
  line-height: 1.25;
}

.action-icon-btn {
  width: 30px;
  height: 30px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
}

.view-btn {
  font-size: 0.8rem;
  font-weight: 500;
}
</style>