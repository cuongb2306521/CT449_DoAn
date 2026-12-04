<template>
  <main class="container-fluid py-3 product-page">
    <!-- Promo Banner -->
    <div class="d-flex align-items-center justify-content-between mb-3">
      <h3 class="mb-0">Danh Sách Tác Phẩm</h3>
      <div v-if="checkRank()">
    <router-link to="/sachAdd" class="btn btn-sm btn-outline-secondary rounded-pill px-3">
        <i class="fas fa-arrow-right me-1"></i> Thêm Sách Mới
    </router-link>
    </div>
    </div>

    <div class="row g-3 product-layout">
      <!-- Left Sidebar -->

      <!-- Main Content Right Column -->
      <section class="col-12 product-grid">
        <!-- Product Carousel / Banner -->

        <!-- Book List -->
        <div class="row g-3 g-md-4">
          <div
            v-for="book in sach"
            :key="book._id || book.MaSach"
            class="col-12 col-sm-6 col-md-4 col-lg-3"
          >
            <BookCard
              :book="book"
              :user="user"
              @edit-sach="$emit('edit-sach', $event)"
              @delete-sach="$emit('delete-sach', $event)"
            />
          </div>
        </div>

      </section>
    </div>
  </main>
</template>

<script>
import BookCard from "@/components/sachList.vue";
import sachService from "@/services/sach.service";
import { getCurrentUser } from "@/services/auth.state";
import tintuc1 from "@/assets/img/tintuc/tintuc1.jpg";
import tintuc2 from "@/assets/img/tintuc/tintuc2.png";
import tintuc3 from "@/assets/img/tintuc/tintuc3.jpg";
import tintuc4 from "@/assets/img/tintuc/tintuc4.png";
import tintuc5 from "@/assets/img/tintuc/tintuc5.webp";
import tintuc6 from "@/assets/img/tintuc/tintuc6.webp";

export default {
  name: "SachView",
  components: {
    BookCard,
  },
  props: {
    user: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      sach: [],
      currentPromoIndex: 0,
    };
  },
  async mounted() {
  await this.fetchBooks();
},
watch: {
  "$route.query.query"() {
    this.fetchBooks();
  },
},
  methods: {
    async fetchBooks() {
    try {
        const query = (this.$route.query?.query || "").trim();
        const params = query ? { query } : {};
        this.sach = await sachService.getAll(params);
    } catch (error) {
        console.error(error);
    }
    },
    prevBanner() {
      this.currentPromoIndex =
        (this.currentPromoIndex - 1 + this.promoBanners.length) % this.promoBanners.length;
    },
    nextBanner() {
      this.currentPromoIndex = (this.currentPromoIndex + 1) % this.promoBanners.length;
    },
    checkRank() {
    const user = typeof getCurrentUser === "function" ? getCurrentUser() : null;
    return String(user?.ChucVu ?? "").trim().toLowerCase() === "admin";
    },
  },
};
</script>

