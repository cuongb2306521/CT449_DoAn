const { ObjectId } = require("mongodb");
const bcrypt = require("bcryptjs");

class NhanVienService {
  constructor(client) {
    this.nhanVien = client.db().collection("nhanvien");
  }

  extractNhanVienData(payload = {}) {
    const employee = {
      MSNV: payload.MSNV ?? payload.MaDocGia,
      HoTenNV: payload.HoTenNV,
      Password: payload.Password,
      ChucVu: payload.ChucVu,
      DiaChi: payload.DiaChi,
      SoDienThoai: payload.SoDienThoai,
    };

    Object.keys(employee).forEach((key) => {
      if (employee[key] === undefined) {
        delete employee[key];
      }
    });

    return employee;
  }

  sanitizeEmployee(doc) {
    if (!doc) return null;
    const { Password, ...safeEmployee } = doc;
    return safeEmployee;
  }

  async register(payload, id) {
    const data = this.extractNhanVienData(payload);
    
    if (!data.HoTenNV || !data.Password) {
      throw new Error("Thiếu MSNV, HoTenNV hoặc Password");
    }

    const normalizedMSNV = String(id).trim();
    const existing = await this.nhanVien.findOne({ MSNV: normalizedMSNV });
    if (existing) {
      const err = new Error("MSNV đã tồn tại");
      err.statusCode = 409;
      throw err;
    }

    const passwordHash = await bcrypt.hash(String(data.Password), 10);

    const docToInsert = {
      ...data,
      MSNV: normalizedMSNV,
      HoTenNV: String(data.HoTenNV).trim(),
      Password: passwordHash,
      ChucVu: data.ChucVu ? String(data.ChucVu).trim() : "Nhân viên",
      DiaChi: data.DiaChi ? String(data.DiaChi).trim() : "",
      SoDienThoai: data.SoDienThoai ? String(data.SoDienThoai).trim() : "",
    };

    const result = await this.nhanVien.insertOne(docToInsert);
    const created = await this.nhanVien.findOne({ _id: result.insertedId });
    return this.sanitizeEmployee(created);
  }

  async getNextMSNV() {
    // Fetch documents that have an MSNV and pick the highest numeric value
    const docs = await this.nhanVien
        .find({ MSNV: { $exists: true, $ne: null } }, { projection: { MSNV: 1 } })
        .toArray();
    let maxNum = 0;
    let padLength = 0;

    for (const doc of docs) {
        const raw = String(doc.MSNV ?? "").trim();
        const match = raw.match(/(\d+)$/); // extracts trailing digits, e.g. "03" -> 3, "NV005" -> 5
        if (match) {
        const num = parseInt(match[1], 10);
        if (num > maxNum) {
            maxNum = num;
            // Preserve leading-zero width if used (e.g. "03" -> width 2, "003" -> width 3)
            padLength = match[1].startsWith("0") ? match[1].length : 0;
        }
        }
    }

    const nextNum = maxNum + 1;

    // If you use a prefix like "NV", return `NV${formattedNum}`; otherwise return formattedNum
    return nextNum;
    }

   async ifNumberExist(phone) {
    const normalizedPhone = String(phone || "").trim();
    if (!normalizedPhone) return false;

    const existing = await this.nhanVien.findOne({ SoDienThoai: normalizedPhone });
    return Boolean(existing);
    }

  async login(SoDienThoai, Password) {
    if (!SoDienThoai || !Password) return null;

    const employee = await this.nhanVien.findOne({
      SoDienThoai: String(SoDienThoai).trim(),
    });

    if (!employee || !employee.Password) return null;

    const isMatch = await bcrypt.compare(String(Password), employee.Password);
    if (!isMatch) return null;
    console.log("Fetching isMatch:", isMatch)
    return this.sanitizeEmployee(employee);
  }

  async findById(id) {
    if (!ObjectId.isValid(id)) return null;
    const doc = await this.nhanVien.findOne({ _id: new ObjectId(id) });
    return this.sanitizeEmployee(doc);
  }
}

module.exports = NhanVienService;