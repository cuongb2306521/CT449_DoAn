<template>
  <div class="container py-3">
    <div class="d-flex align-items-center justify-content-between mb-3">
      <h3 class="mb-0">Danh sách Độc giả</h3>
      <span class="badge bg-secondary">{{ docgias.length }} độc giả</span>
    </div>

    <div v-if="loading" class="text-muted py-3">Đang tải danh sách độc giả...</div>

    <div v-else-if="docgias.length === 0" class="alert alert-light border">
      Không có độc giả nào.
    </div>

    <div v-else class="row g-3">
      <div
        v-for="docgia in docgias"
        :key="docgia._id || docgia.MaDocGia"
        class="col-12 col-md-6 col-lg-4"
      >
        <ReaderCard
          :docgia="docgia"
          :id="this.bookId"
          @edit-docgia="$emit('edit-docgia', $event)"
          @delete-docgia="$emit('delete-docgia', $event)"
        />
      </div>
    </div>
  </div>
</template>

<script>
import DocgiaService from "@/services/docgia.service";
import ReaderCard from "@/components/sachBorrow.vue";

export default {
  name: "DocgiaList",
  components: {
    ReaderCard,
  },
  emits: ["edit-docgia", "delete-docgia"],
  data() {
    return {
      docgias: [],
      loading: false,
    };
  },
  props: {
    id: {
      type: String,
      required: false,
    },
  },
  computed: {
  bookId() {
    return this.id || this.$route?.params?.id || "";
  },
  currentUser() {
    return getCurrentUser();
  },
},
  async mounted() {
    await this.fetchDocgias();
    console.log("Book ID:", this.bookId);
  },
  watch: {
    "$route.query.query"() {
      this.fetchDocgias();
    },
  },
  methods: {
    async fetchDocgias() {
      this.loading = true;
      try {
        const query = (this.$route?.query?.query || "").trim();
        const params = query ? { query } : {};
        this.docgias = await DocgiaService.getAll();
      } catch (error) {
        console.error(error);
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>