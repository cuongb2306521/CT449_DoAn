const { ObjectId } = require("mongodb");

class SachService {
  constructor(client) {
    this.sach = client.db().collection("sach");
  }

  extractBookData(payload) {
    const book = {
      MaSach: payload.MaSach,
      TenSach: payload.TenSach,
      DonGia: payload.DonGia !== undefined ? Number(payload.DonGia) : undefined,
      SoQuyen: payload.SoQuyen !== undefined ? Number(payload.SoQuyen) : undefined,
      NamXuatBan: payload.NamXuatBan !== undefined ? Number(payload.NamXuatBan) : undefined,
      MaNXB: payload.MaNXB,
      NguonGoc_TacGia: payload.NguonGoc_TacGia,
    };

    Object.keys(book).forEach((key) => {
      if (book[key] === undefined) {
        delete book[key];
      }
    });

    return book;
  }

  async create(payload) {
  const book = this.extractBookData(payload);
  book.MaSach = await this.getNextMaSach();
  book.MaNXB = await this.getCorrectNXB(book.MaNXB);
    console.log("Creation check:", book);
  const result = await this.sach.insertOne(book);
  return await this.sach.findOne({ _id: result.insertedId });
}

async getCorrectNXB(MaNXB) {
  const raw = String(MaNXB ?? "").trim().toUpperCase();
  if (!raw) return "";

  const match = raw.match(/^(?:NXB)?0*(\d+)$/);
  if (!match) return raw;

  const num = parseInt(match[1], 10);
  return `NXB${String(num).padStart(2, "0")}`;
}

async getNextMaSach() {
  const docs = await this.sach
    .find({ MaSach: { $exists: true, $ne: null } }, { projection: { MaSach: 1 } })
    .toArray();

  let maxNum = 0;
  let padLength = 3; // defaults to S001, S002, ...

  for (const doc of docs) {
    const raw = String(doc.MaSach ?? "").trim();
    const match = raw.match(/(\d+)$/);
    if (match) {
      const num = parseInt(match[1], 10);
      if (num > maxNum) {
        maxNum = num;
        if (match[1].length >= 2) {
          padLength = match[1].length;
        }
      }
    }
  }

  const nextNum = maxNum + 1;
  return `S${String(nextNum).padStart(padLength, "0")}`;
}

  async find(filter = {}) {
    return await this.sach.find(filter).toArray();
  }


  async findByName(term) {
  const regex = new RegExp(term, "i");
  const cursor = await this.sach.find({
    $or: [
      { TenSach: { $regex: regex } },
      { NguonGoc_TacGia: { $regex: regex } },
      { MaSach: { $regex: regex } },
    ],
  });
  return await cursor.toArray();
}

  async findById(id) {
    return await this.sach.findOne({
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    });
  }

  async findBySachId(id) {
    return await this.sach.findOne({ MaSach: id })
  }

  async update(id, payload) {
    const filter = {
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    };
    const updateData = this.extractBookData(payload);

    return await this.sach.findOneAndUpdate(
      filter,
      { $set: updateData },
      { returnDocument: "after" }
    );
  }

  async delete(id) {
    return await this.sach.findOneAndDelete({
      _id: ObjectId.isValid(id) ? new ObjectId(id) : null,
    });
  }
  
}

module.exports = SachService;