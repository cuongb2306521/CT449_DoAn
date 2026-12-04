const { ObjectId } = require("mongodb");

class NXBService {
  constructor(client) {
    this.nxb = client.db().collection("nhaxuatban");
  }

  extractBookData(payload) {
    const nxb = {
      MaNXB: payload.MaNXB,
      TenNXB: payload.TenNXBh,
      Diachi: payload.Diachi,
    };

    Object.keys(nxb).forEach((key) => {
      if (nxb[key] === undefined) {
        delete nxb[key];
      }
    });

    return nxb;
  }

  async findById(maNXB) {
    if (!maNXB) return null;
    return await this.nxb.findOne({ MaNXB: maNXB });
    }

}

module.exports = NXBService;

