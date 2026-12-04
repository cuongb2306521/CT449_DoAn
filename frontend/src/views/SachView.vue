<template>
  <main class="container py-4">
    <div class="mb-3">
      <router-link to="/sach" class="btn btn-sm btn-outline-secondary rounded-pill px-3">
        <i class="fas fa-arrow-left me-1"></i> Quay lại danh sách sách
      </router-link>
    </div>

    <div v-if="loading" class="text-center py-5 text-muted">
      Đang tải thông tin sách...
    </div>

    <div v-else-if="errorMessage" class="alert alert-danger">
      {{ errorMessage }}
    </div>

    <BookCard
      v-else-if="book"
      :book="book"
      :tenNXB="tenNXB"
      @edit-sach="$emit('edit-sach', $event)"
      @delete-sach="$emit('delete-sach', $event)"
    />
  </main>
</template>

<script>
import sachService from "@/services/sach.service";
import BookCard from "@/components/sachView.vue";

export default {
  name: "SachDetail",
  components: {
    BookCard,
  },
  emits: ["edit-sach", "delete-sach"],
  props: {
    id: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      book: null,
      loading: true,
      tenNXB: "",
      errorMessage: "",
    };
  },
  async mounted() {
    await this.fetchBook();
  },
  watch: {
    id() {
      this.fetchBook();
    },
  },
  methods: {
    async fetchBook() {
      this.loading = true;
      this.errorMessage = "";
      this.book = null;
      this.tenNXB = "";

      try {
        const bookData = await sachService.get(this.id);
        this.book = bookData;
        await this.getTenNXB(bookData?.MaNXB);
      } catch (error) {
        console.error(error);
        this.errorMessage = "Không tìm thấy thông tin quyển sách này.";
      } finally {
        this.loading = false;
      }
    },
    async getTenNXB(maNXB) {
      if (!maNXB) {
        this.tenNXB = "";
        return "";
      }

      try {
        const nxb = await sachService.findByMaNXB(maNXB);
        this.tenNXB = nxb?.TenNXB || maNXB;
      } catch (error) {
        console.error(error);
        this.tenNXB = maNXB;
      }

      return this.tenNXB;
    },
  },
};
</script>