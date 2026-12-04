<template>
  <div v-if="reader" class="page">
    <h4 class="uppercase mb-3">Chỉnh sửa độc giả</h4>
    <EditReader
      :docgia="reader"
      @submit:docgia="updateReader"
      @delete:docgia="deleteReader"
    />
    <p v-if="message" class="mt-3">{{ message }}</p>
  </div>
  <div v-else-if="message" class="page">
    <p class="text-danger">{{ message }}</p>
  </div>
</template>

<script>
import EditReader from "@/components/EditReader.vue";
import DocgiaService from "@/services/docgia.service";

export default {
  name: "EditReaderView",
  components: {
    EditReader,
  },
  props: {
    id: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      reader: null,
      message: "",
    };
  },
  async created() {
    await this.fetchReader();
  },
  methods: {
    async fetchReader() {
      this.message = "";
      try {
        console.log("Find reader with ID:", this.id);
        this.reader = await DocgiaService.get(this.id);
      } catch (error) {
        console.error("Failed to fetch reader:", error);
        this.message =
          error.response?.data?.message || "Không tìm thấy thông tin độc giả.";
      }
    },
    async updateReader(data) {
      this.message = "";
      try {
        const targetId = this.reader?._id || this.id;
        await DocgiaService.update(targetId, data);
        this.message = "Cập nhật độc giả thành công!";
        setTimeout(() => {
          this.$router.push({ name: "docgia" });
        }, 800);
      } catch (error) {
        console.error("Update reader error:", error);
        this.message =
          error.response?.data?.message ||
          error.message ||
          "Có lỗi xảy ra khi cập nhật độc giả.";
      }
    },
    async deleteReader(data) {
      const confirmed = window.confirm("Bạn có chắc muốn xóa độc giả này?");
      if (!confirmed) return;

      this.message = "";
      try {
        const targetId = data?._id || this.reader?._id || this.id;
        console.log("Find reader with ID:", targetIds);
        await DocgiaService.delete(targetId);
        this.$router.push({ name: "docgia" });
      } catch (error) {
        console.error("Delete reader error:", error);
        this.message =
          error.response?.data?.message ||
          error.message ||
          "Có lỗi xảy ra khi xóa độc giả.";
      }
    },
  },
};
</script>

<style scoped>
.page {
  max-width: 450px;
  margin: auto;
}
</style>