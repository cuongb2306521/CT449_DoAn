
<template>
  <div v-if="docgia" class="card docgia-card border-0 rounded-4 overflow-hidden">
    <!-- Header -->
    <div class="docgia-header d-flex align-items-center justify-content-between px-4 py-3">
      <div class="d-flex align-items-center gap-3 min-w-0">
        <div
            class="docgia-avatar rounded-circle d-flex align-items-center justify-content-center fw-bold flex-shrink-0 mr-3"
            :style="avatarStyle"
            >
            {{ initials }}
        </div>
        <div class="min-w-0">
          <h5 class="mb-0 fw-bold text-dark text-truncate">
            {{ fullName }}
          </h5>
          <div class="small text-muted">
            Mã độc giả: <span class="fw-semibold text-dark">{{ docgia.MaDocGia || "—" }}</span>
          </div>
        </div>
      </div>

      <button
    type="button"
    class="btn btn-dark rounded-pill py-1 px-2 d-inline-flex align-items-center gap-1 view-btn"
    :disabled="!docgia?.MaDocGia"
    @click="openReturnDateModal(id, docgia?.MaDocGia)"
    >
    <span>Chọn</span>
    </button>

    <!-- Return Date Picker Modal / Box -->
    </div>

    <!-- Body -->
    <div class="card-body px-4 py-3">
      <div class="row g-3">
        <div class="col-12 col-sm-6">
          <div class="info-box p-3 rounded-3 h-100">
            <div class="info-label text-muted small mb-1">
              <i class="fas fa-cake-candles me-1 text-secondary"></i> Ngày sinh
            </div>
            <div class="info-value fw-semibold text-dark">
              {{ formattedNgaySinh }}
            </div>
          </div>
        </div>

        <div class="col-12 col-sm-6">
          <div class="info-box p-3 rounded-3 h-100">
            <div class="info-label text-muted small mb-1">
              <i class="fas fa-phone me-1 text-secondary"></i> Điện thoại
            </div>
            <div class="info-value fw-semibold text-dark">
              <a
                v-if="docgia.DienThoai"
                :href="`tel:${docgia.DienThoai}`"
                class="text-decoration-none text-dark"
              >
                {{ docgia.DienThoai }}
              </a>
              <span v-else class="text-muted fw-normal">Chưa cập nhật</span>
            </div>
          </div>
        </div>

        <div class="col-12 mt-3">
          <div class="info-box p-3 rounded-3">
            <div class="info-label text-muted small mb-1">
              <i class="fas fa-location-dot me-1 text-secondary"></i> Địa chỉ
            </div>
            <div class="info-value fw-medium text-dark">
              {{ docgia.DiaChi || "Chưa cập nhật" }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="showReturnDatePicker" class="modal-backdrop-custom">
        <div class="modal-card p-3 rounded bg-white shadow">
            <h6 class="mb-2">Chọn ngày trả sách</h6>

            <label for="ngayTraInput" class="form-label small">Ngày trả dự kiến</label>
            <input
            id="ngayTraInput"
            type="date"
            class="form-control mb-3"
            v-model="selectedReturnDate"
            :min="minReturnDate"
            />

            <div class="d-flex justify-content-end gap-2">
            <button
                type="button"
                class="btn btn-secondary btn-sm"
                @click="closeReturnDateModal"
            >
                Hủy
            </button>
            <button
                type="button"
                class="btn btn-dark btn-sm"
                :disabled="!selectedReturnDate"
                @click="confirmBorrow"
            >
                Xác nhận mượn
            </button>
            </div>
        </div>
    </div>
  </div>
</template>

<script>
import DocgiaService from "@/services/docgia.service";
import { getCurrentUser } from "@/services/auth.state";

export default {
    data() {
        const today = new Date().toISOString().split("T")[0];
        return {
        showReturnDatePicker: false,
        selectedReturnDate: today,
        minReturnDate: today,
        pendingBorrow: {
            sachId: null,
            maDocGia: null,
        },
        };
    },
  name: "Docgia",
  props: {
    docgia: {
      type: Object,
      default: null,
    },
    id: {
      type: [String, Object],
      default: '1',
    },
  },
  computed: {
    currentUser() {
        return getCurrentUser();
    },
    avatarStyle() {
    const palette = [
      { bg: "#dbeafe", text: "#1d4ed8" }, // Blue
      { bg: "#fce7f3", text: "#be185d" }, // Pink
      { bg: "#dcfce7", text: "#15803d" }, // Green
      { bg: "#fef3c7", text: "#b45309" }, // Amber
      { bg: "#ede9fe", text: "#6d28d9" }, // Purple
      { bg: "#cffafe", text: "#0e7490" }, // Cyan
      { bg: "#ffedd5", text: "#c2410c" }, // Orange
      { bg: "#e0e7ff", text: "#4338ca" }, // Indigo
    ];

    const seed = (this.initials || "A").normalize("NFD");
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = seed.charCodeAt(i) + ((hash << 5) - hash);
    }

    const color = palette[Math.abs(hash) % palette.length];
    return {
      backgroundColor: color.bg,
      color: color.text,
    };
  },
    fullName() {
      const hoLot = (this.docgia?.HoLot || "").trim();
      const ten = (this.docgia?.Ten || "").trim();
      const combined = `${hoLot} ${ten}`.trim();
      return combined || "Chưa có tên";
    },
    initials() {
      const ten = (this.docgia?.Ten || "").trim();
      if (ten) return ten.charAt(0).toUpperCase();
      const hoLot = (this.docgia?.HoLot || "").trim();
      return hoLot ? hoLot.charAt(0).toUpperCase() : "ĐG";
    },
    genderBadgeClass() {
      const phai = (this.docgia?.Phai || "").trim().toLowerCase();
      if (phai === "nữ" || phai === "nu") {
        return "bg-danger-subtle text-danger border border-danger-subtle";
      }
      if (phai === "nam") {
        return "bg-primary-subtle text-primary border border-primary-subtle";
      }
      return "bg-secondary-subtle text-secondary border border-secondary-subtle";
    },
    formattedNgaySinh() {
      const raw = this.docgia?.NgaySinh;
      if (!raw) return "Chưa cập nhật";

      // Hỗ trợ cả Date object, chuỗi ISO hoặc object từ MongoDB Extended JSON ({ $date: ... })
      const value = typeof raw === "object" && raw.$date ? raw.$date : raw;
      const date = new Date(value);

      if (Number.isNaN(date.getTime())) {
        return String(raw);
      }

      return date.toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
    },
  },

  methods: {
    openReturnDateModal(sachId, maDocGia) {
      const user = getCurrentUser();
      if (!user) {
        this.message = "Vui lòng đăng nhập nhân viên trước khi mượn sách.";
        this.$router.push({ name: "login" });;
      }
      if (!sachId || !maDocGia) {
        this.message = "Thiếu thông tin sách hoặc độc giả.";
        return;
      }

      this.pendingBorrow = { sachId, maDocGia };
      if (!this.selectedReturnDate || this.selectedReturnDate < this.minReturnDate) {
        this.selectedReturnDate = this.minReturnDate;
      }
      this.showReturnDatePicker = true;
    },

    closeReturnDateModal() {
      this.showReturnDatePicker = false;
      this.pendingBorrow = { sachId: null, maDocGia: null };
    },

    async confirmBorrow() {
      const user = getCurrentUser();
      if (!user || !this.selectedReturnDate) return;

      const payload = {
        sachId: this.pendingBorrow.sachId,
        maDocGia: this.pendingBorrow.maDocGia,
        MSNV: user.MSNV,
        NgayTra: this.selectedReturnDate,
      };
      console.log("Submitting:", payload);

      this.closeReturnDateModal();
      await this.borrow(payload);
    },

    async borrow(payload) {
        this.message = "";
        const response = await DocgiaService.borrow(payload);
        this.message = "Thành công!";
        this.$router.push({ name: "sach" });
    },
  },
};

</script>

<style scoped>
.docgia-card {
  border: 1px solid #e5e7eb !important;
  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.05);
  background-color: #ffffff;
}

.docgia-header {
  background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
  border-bottom: 1px solid #e2e8f0;
}

.docgia-avatar {
  width: 46px;
  height: 46px;
  background-color: #111827;
  color: #ffffff;
  font-size: 1rem;
  letter-spacing: 0.02em;
}

.info-box {
  background-color: #f8fafc;
  border: 1px solid #edf2f7;
}

.info-label {
  font-size: 0.78rem;
}

.info-value {
  font-size: 0.95rem;
  word-break: break-word;
}
.view-btn {
  font-size: 0.75rem;
  line-height: 1.1;
}

.view-btn i {
  font-size: 0.7rem;
}
</style>
