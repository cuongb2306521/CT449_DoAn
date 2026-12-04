import createApiClient from "./api.service";

class DocgiaService {
  constructor(baseUrl = "/api") {
    this.api = createApiClient(baseUrl);
  }
  async getAll() {
    return (await this.api.get("/docgia")).data;
  }

  async get(id) {
    return (await this.api.get(`/docgia/${encodeURIComponent(id)}`)).data;
  }


  async getAllBorrow(id) {
    return (await this.api.get(`muon/${id}`)).data;
  }
  async create(data) {
    return (await this.api.post("/docgia", data)).data;
  }

  async update(id, data) {
    return (await this.api.put(`/docgia/${encodeURIComponent(id)}`, data)).data;
  }

  async delete(id) {
    return (await this.api.delete(`/docgia/${encodeURIComponent(id)}`)).data;
  }

  async deleteMuon(id) {
    return (await this.api.delete(`/muon/${encodeURIComponent(id)}`)).data;
  }

  async borrow(data) {
  return (await this.api.post("/muon", data)).data;
}

}

export default new DocgiaService();