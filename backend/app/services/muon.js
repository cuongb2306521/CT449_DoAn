const { ObjectId } = require("mongodb");

class MuonService {
  constructor(client) {
    this.muon = client.db().collection("theodoimuonsach");
  }

  extractBorrowData(payload) {
  const maSach = payload.MaSach ?? payload.sachId;
  const maDocGia = payload.MaDocGia ?? payload.maDocGia;

  const muon = {
    MaDocGia: maDocGia,
    MaSach: ObjectId.isValid(maSach) && String(new ObjectId(maSach)) === String(maSach)
      ? new ObjectId(maSach)
      : maSach,
    MSNV: payload.MSNV,
    NgayMuon: payload.NgayMuon ? new Date(payload.NgayMuon) : new Date(),
    NgayTra: payload.NgayTra ? new Date(payload.NgayTra) : null,
    TrangThai: payload.TrangThai || "Đang mượn",
  };

  Object.keys(muon).forEach((key) => {
    if (muon[key] === undefined) {
      delete muon[key];
    }
  });

  return muon;
}

  async create(payload) {
    const muon = this.extractBorrowData(payload);
    console.log("Insert:", muon);
    const result = await this.muon.insertOne(muon);
    return await this.muon.findOne({ _id: result.insertedId });
  }

  async delete(id) {
    return await this.muon.findOneAndDelete({
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    });
  }

    async findByMaDocGia(maDocGia) {
    if (!maDocGia) return [];
    return await this.muon
        .find({ MaDocGia: String(maDocGia).trim() })
        .sort({ NgayMuon: -1 })
        .toArray();
    }

    async deleteAllByMaDocGia(maDocGia) {
  if (!maDocGia) {
    throw new Error("MaDocGia is required");
  }

  const filter = { MaDocGia: String(maDocGia).trim() };
  return await this.muon.deleteMany(filter);
}
}

module.exports = MuonService;