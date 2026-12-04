const { ObjectId } = require("mongodb");

class DocgiaService {
  constructor(client) {
    this.docgia = client.db().collection("docgia");
  }

  extractReaderData(payload) {
    const reader = {
      MaDocGia: payload.MaDocGia,
      HoLot: payload.HoLot,
      Ten: payload.Ten,
      NgaySinh: payload.NgaySinh ? new Date(payload.NgaySinh) : undefined,
      Phai: payload.Phai,
      DiaChi: payload.DiaChi,
      DienThoai: payload.DienThoai,
    };

    Object.keys(reader).forEach((key) => {
      if (reader[key] === undefined) {
        delete reader[key];
      }
    });

    return reader;
  }

  async create(payload) {
  const docgia = this.extractReaderData(payload);

  if (!docgia.MaDocGia) {
    docgia.MaDocGia = await this.findReaderId();
  }

  const result = await this.docgia.insertOne(docgia);
  return { _id: result.insertedId, ...docgia };
}

  async find(filter = {}) {
    return await this.docgia.find(filter).toArray();
  }

  async findById(id) {
    return await this.docgia.findOne({
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    });
  }

  async findByMaDocGia(id) {
    return await this.docgia.findOne({MaDocGia : id});
  }
  async findReaderId() {
  // Lấy tất cả MaDocGia hiện có trong collection docgia
    const readers = await this.docgia
        .find({}, { projection: { MaDocGia: 1, _id: 0 } })
        .toArray();

    // Trích xuất các số từ mã có dạng DGxxx (ví dụ "DG001" -> 1)
    const usedNumbers = new Set(
        readers
        .map((r) => {
            const match = String(r.MaDocGia || "").match(/^DG(\d+)$/i);
            return match ? parseInt(match[1], 10) : null;
        })
        .filter((num) => num !== null && num > 0)
    );

    // Tìm số nguyên dương nhỏ nhất chưa tồn tại (1 -> DG001, 2 -> DG002,...)
    let nextNum = 1;
    while (usedNumbers.has(nextNum)) {
        nextNum++;
    }

    return `DG${String(nextNum).padStart(3, "0")}`;
    }

  async update(id, payload) {
    const filter = {
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    };
    const updateData = this.extractReaderData(payload);

    return await this.docgia.findOneAndUpdate(
      filter,
      { $set: updateData },
      { returnDocument: "after" }
    );
  }

  async delete(id) {
    return await this.docgia.findOneAndDelete({
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    });
  }

  async findByName(name) {
  const regex = new RegExp(name, "i");
  return await this.docgia
    .find({
      $or: [{ Ten: regex }, { HoLot: regex }, { MaDocGia: regex }],
    })
    .toArray();
}
}

module.exports = DocgiaService;
