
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

      <span
        class="badge rounded-pill px-3 py-2 flex-shrink-0"
        :class="genderBadgeClass"
      >
        {{ docgia.Phai || "Chưa rõ" }}
      </span>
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
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3">
  <div class="d-flex align-items-center gap-2">
    <router-link
      :to="`/docgia/${docgia.MaDocGia}/edit`"
      class="btn btn-outline-dark btn-sm rounded-pill px-3 d-inline-flex align-items-center gap-1 action-pill"
    >
      <i class="fas fa-pen"></i>
      <span>Sửa</span>
    </router-link>

  </div>

  <button
    type="button"
    class="btn btn-dark btn-sm rounded-pill px-3 d-inline-flex align-items-center gap-1 action-pill ms-auto"
    :disabled="!docgia?.MaDocGia"
    @click="openReturnDateModal(docgia?.MaDocGia)"
  >
    <i class="fas fa-book-reader"></i>
    <span>Đang mượn...</span>
  </button>
</div>
    </div>

    <!-- Borrow List / Modal -->
    <div
      v-if="showReturnDatePicker"
      class="modal-backdrop-custom"
      @click.self="closeReturnDateModal"
        >
      <div class="modal-card p-3 rounded bg-white shadow">
        <div class="d-flex justify-content-between align-items-center mb-2">
          <h6 class="mb-0">{{ docgia?.HoLot }} {{ docgia?.Ten }}</h6>
          <button
            type="button"
            class="btn-close"
            aria-label="Close"
            @click="closeReturnDateModal"
          ></button>
        </div>

        <div v-if="loadingBorrows" class="text-muted small py-2">
          Đang tải danh sách mượn...
        </div>

        <ul v-else-if="borrowList.length" class="list-group list-group-flush mb-3">
  <li
    v-for="item in borrowList"
    :key="item._id || `${item.MaSach}-${item.NgayMuon}`"
    class="list-group-item px-0 small d-flex justify-content-between align-items-center"
  >
    <div>
      <div class="d-flex align-items-center gap-2">
        <strong>Sách: {{ bookTitles[item.MaSach] || item.MaSach }}</strong>
        <button
          v-if="checkLogin()"
          type="button"
          class="btn btn-outline-danger btn-sm py-0 px-2 ml-1"
          :disabled="deletingId === item._id"
          title="Xóa phiếu mượn"
          @click="deleteMuon(item._id)"
        >
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
      <div class="text-muted">Mã sách: {{ item.MaSach }}</div>
      <div class="text-muted">Trạng thái: {{ item.TrangThai || "—" }}</div>
    </div>

    <span class="text-muted">
      {{ item.NgayMuon ? new Date(item.NgayMuon).toLocaleDateString("vi-VN") : "" }}
    </span>
  </li>
</ul>

        <p v-else class="text-muted small mb-3">
          Độc giả hiện không có phiếu mượn nào.
        </p>

        <div class="d-flex justify-content-end gap-2">
          <button
            type="button"
            class="btn btn-secondary btn-sm"
            @click="closeReturnDateModal"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import DocgiaService from "@/services/docgia.service"; // adjust path if named differently
import SachService from "@/services/sach.service"
import { getCurrentUser } from "@/services/auth.state";
export default {
  name: "Docgia",
  props: {
    docgia: {
      type: Object,
      default: null,
    },
  },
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
      bookTitles: {},
      borrowList: [],
      loadingBorrows: false,
    };
  },
  methods: {
    checkLogin() {
  const user = typeof getCurrentUser === "function" ? getCurrentUser() : null;
  return Boolean(user);
},

    async deleteMuon(id) {
        if (!id) return;
        if (this.checkRank()) this.$router.push("/login");
        this.deletingId = id;
        try {
            await DocgiaService.deleteMuon(id);
            this.borrowList = this.borrowList.filter((item) => item._id !== id);
        } catch (error) {
            console.error("Failed to delete borrow record:", error);
        } finally {
            this.deletingId = null;
        }
    },
    async openReturnDateModal(maDocGia) {
    if (!maDocGia) return;
    this.pendingBorrow.maDocGia = maDocGia;
    if (this.showReturnDatePicker == true) this.showReturnDatePicker = false;
    else this.showReturnDatePicker = true;
    await this.loadBorrows(maDocGia);
    },

    closeReturnDateModal() {
      this.showReturnDatePicker = false;
      this.pendingBorrow = { sachId: null, maDocGia: null };
      this.borrowList = [];
    },

    async loadBorrows(maDocGia) {
    this.loadingBorrows = true;
    try {
      const records = await DocgiaService.getAllBorrow(maDocGia);
      this.borrowList = Array.isArray(records) ? records : [];

      const uniqueCodes = [...new Set(this.borrowList.map((r) => r.MaSach).filter(Boolean))];
      const nextTitles = { ...this.bookTitles };

      await Promise.all(
        uniqueCodes.map(async (maSach) => {
          if (nextTitles[maSach]) return;
          try {
            const book = await SachService.getBookName(maSach);
            nextTitles[maSach] = book?.TenSach || book?.data?.TenSach || maSach;
          } catch (error) {
            console.error("Failed to fetch book title:", error);
            nextTitles[maSach] = maSach;
          }
        })
      );

      this.bookTitles = nextTitles;
    } catch (error) {
      console.error("Failed to fetch borrow records:", error);
      this.borrowList = [];
    } finally {
      this.loadingBorrows = false;
    }
  },
  },
  
  computed: {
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
};
</script>

<style scoped>
.action-pill {
  font-weight: 500;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.action-pill:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.12);
}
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
</style>
