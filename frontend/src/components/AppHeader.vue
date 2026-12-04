<template>
  <header class="custom-navbar">
    <div class="container-fluid px-4">
      <div class="row align-items-center">
        <!-- Search Bar -->
        <div class="col-md-4 col-12 mb-2 mb-md-0">
          <form @submit.prevent="handleSearch" class="d-flex align-items-center" style="max-width: 200px;">
            <i class="fa-solid fa-magnifying-glass text-white me-2 mr-4"></i>
            <input
              v-model="searchQuery"
              type="text"
              class="form-control search-input form-control-sm"
              placeholder="Search"
            />
          </form>
        </div>

        <!-- Logo -->
        <div class="col-md-4 col-12 text-center mb-2 mb-md-0">
          <router-link to="/sach">
            <img src="@/assets/img/logo-fix.png" alt="ERMES Logo" class="header-logo" />
          </router-link>
        </div>

        <!-- Right Navigation -->
        <div class="col-md-4 col-12 text-md-end text-center me-2">
          <router-link to="/sach" class="user-cart-link me-4 text-white text-decoration-none">
            <i class="fa-solid fa fa-book me-1"></i>
            Books
          </router-link>

          <!-- Logged-in User Dropdown -->
          <div v-if="user" class="dropdown d-inline-block me-4">
            <a
              href="#"
              class="user-cart-link text-white text-decoration-none dropdown-toggle"
              id="userDropdown"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i class="fa-regular fa-user me-1"></i> {{ displayName }}
            </a>

            <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="userDropdown">
              <li>
                <router-link class="dropdown-item" to="/profile">Personal Info</router-link>
              </li>
              <li>
                <hr class="dropdown-divider" />
              </li>
              <li>
                <button type="button" @click="handleLogout" class="dropdown-item text-danger">
                  <i class="fa-solid fa-right-from-bracket me-1"></i> Logout
                </button>
              </li>
            </ul>
          </div>

          <!-- Guest Login Link -->
          <router-link v-else to="/docgia" class="user-cart-link me-4 text-white text-decoration-none">
            <i class="fa-solid fa-user me-2"></i> readers
          </router-link>

          <!-- Account Detail Modal Trigger -->
          <button
            type="button"
            class="btn btn-dark btn-sm rounded-pill px-3 d-inline-flex align-items-center gap-1 action-pill ms-auto"
            @click="toggleAccountModal"
          >
            <i class="fas fa-id-card"></i>
            <span>Account Detail</span>
          </button>

          <!-- Account Detail Modal -->
          <div
            v-if="showAccountModal"
            class="modal-backdrop-custom"
            @click.self="closeAccountModal"
          >
            <div class="modal-card p-3 rounded bg-white text-dark shadow text-start">
              <div class="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
                <h6 class="mb-0 fw-bold">
                  <i class="fa-regular fa-user me-1"></i> Chi tiết tài khoản
                </h6>
                <button
                  type="button"
                  class="btn-close"
                  aria-label="Close"
                  @click="closeAccountModal"
                ></button>
              </div>

              <div v-if="accountInfo" class="small">
                <div class="d-flex justify-content-between py-1 border-bottom">
                  <span class="text-muted">Họ tên:</span>
                  <span class="fw-semibold">{{ displayName }}</span>
                </div>

                <div class="d-flex justify-content-between py-1 border-bottom">
                  <span class="text-muted">Điện thoại:</span>
                  <span>{{ displayPhone }}</span>
                </div>

                <div class="d-flex justify-content-between py-1 border-bottom">
                  <span class="text-muted">Địa chỉ:</span>
                  <span class="text-end ms-3">{{  displayAddress }}</span>
                </div>

                <div v-if="accountInfo.ChucVu" class="d-flex justify-content-between py-1">
                  <span class="text-muted">Vai trò:</span>
                  <span class="badge bg-secondary">{{ accountInfo.ChucVu }}</span>
                </div>
              </div>

              <p v-else class="text-muted small mb-3">
                Bạn chưa đăng nhập tài khoản.
              </p>

              <div class="d-flex justify-content-end gap-2 mt-3 pt-2 border-top">
                <router-link
                  v-if="accountInfo"
                  to="/login"
                  class="btn btn-primary btn-sm"
                  @click="accountClear"
                >
                  Logout
                </router-link>
                <router-link
                  v-else
                  to="/login"
                  class="btn btn-primary btn-sm"
                  @click="closeAccountModal"
                >
                  Đăng nhập
                </router-link>
                <button
                  type="button"
                  class="btn btn-secondary btn-sm"
                  @click="closeAccountModal"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script>
import { getCurrentUser } from "@/services/auth.state";
import { clearCurrentUser } from "@/services/auth.state";
export default {
  name: "AppHeader",
  props: {
    user: {
      type: Object,
      default: null,
    },
    docgia: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      showAccountModal: false,
      searchQuery: this.$route?.query?.query || "",
    };
  },
  computed: {
    accountInfo() {
      return getCurrentUser();
    },
    accountClear() {
      return clearCurrentUser();
      
    },
    displayName() {
      const info = this.accountInfo;
      if (!info) return "Khách";
      return info.HoTenNV || "Tài khoản";
    },
    displayPhone() {
      const info = this.accountInfo;
      if (!info) return "Null";
      return info.SoDienThoai || "So Dien Thoai";
    },
    displayAddress() {
      const info = this.accountInfo;
      if (!info) return "Null";
      return info.DiaChi || "Dia Chi";
    },
  },
  watch: {
    "$route.query.query"(newVal) {
      this.searchQuery = newVal || "";
    },
  },
  methods: {
    toggleAccountModal() {
      this.showAccountModal = !this.showAccountModal;
    },
    closeAccountModal() {
      this.showAccountModal = false;
    },
    handleSearch() {
      this.$router.push({
        path: "/sach",
        query: this.searchQuery ? { query: this.searchQuery } : {},
      });
    },
    handleLogout() {
      this.$emit("logout");
    },
  },
};
</script>

<style>
.custom-navbar {
  background-color: #000000;
  color: #ffffff;
  padding-top: 15px;
  padding-bottom: 15px;
}

.header-sticky {
  position: fixed !important;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1030;
  background-color: #000000;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
}

.modal-backdrop-custom {
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1060;
  padding: 1rem;
}

.modal-card {
  width: 100%;
  max-width: 440px;
  max-height: 80vh;
  overflow-y: auto;
}
</style>