import createApiClient from "./api.service";

class SachService {
  constructor(baseUrl = "/api") {
    this.api = createApiClient(baseUrl);
  }
  // Sends GET /api/sach?search=...
    async getAll(params = {}) {
  return (await this.api.get("/sach", { params })).data;
}
  async get(id) {
    return (await this.api.get(`/sach/${id}`)).data;
  }
  async create(data) {
    return (await this.api.post("/sach", data)).data;
  }

  async findByMaNXB(maNXB) {
    return (await this.api.get(`nxb/${maNXB}`)).data;
  }
  async getBookName(id) {
    return (await this.api.get(`sach/name/${id}`)).data;
  }

}

export default new SachService();