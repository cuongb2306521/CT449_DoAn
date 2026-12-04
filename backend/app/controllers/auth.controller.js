const NhanVienService = require("../services/nhanVien");
const MongoDB = require("../utils/mongodb.util");
const ApiError = require("../api-error");

exports.register = async (req, res, next) => {
    try {
    if (!MongoDB.client) {
      return next(new ApiError(500, "MongoDB client is not connected"));
    }

    const nhanVienService = new NhanVienService(MongoDB.client);
    const id = await nhanVienService.getNextMSNV();
    const document = await nhanVienService.register(req.body, id);
    return res.status(201).send({
      message: "Đăng ký nhân viên thành công",
      data: document,
    });
  } catch (error) {
    console.error("Error in nhanVien.register:", error);
    const statusCode = error.statusCode || 400;
    return next(
      new ApiError(statusCode, error.message || "An error occurred while registering employee")
    );
  }
};

exports.login = async (req, res, next) => {
  try {
    if (!MongoDB.client) {
      return next(new ApiError(500, "MongoDB client is not connected"));
    }

    const { SoDienThoai, Password} = req.body || {};

    if (!SoDienThoai || !Password) {
      return next(new ApiError(400, "Thiếu số điện thoại hoặc mật khẩu"));
    }

    const nhanVienService = new NhanVienService(MongoDB.client);
    console.log("Fetching employee:", SoDienThoai, Password);
    const employee = await nhanVienService.login(SoDienThoai, Password);
    
    return res.status(200).send({
      message: "Đăng nhập nhân viên thành công",
      data: employee,
    });
  } catch (error) {
    console.error("Error in nhanVien.login:", error);
    const statusCode = error.statusCode || 401;
    return next(
      new ApiError(statusCode, error.message || "An error occurred while logging in employee")
    );
  }
};

exports.checkPhone = async (req, res, next) => {
  try {
    if (!MongoDB.client) {
      return next(new ApiError(500, "MongoDB client is not connected"));
    }
    const nhanVienService = new NhanVienService(MongoDB.client);
    console.log("Fetching phone:", req.params.id);
    const exists = await nhanVienService.ifNumberExist(req.params.id);
    return res.status(200).send({
      exists: Boolean(exists),
    });
  } catch (error) {
    console.error("Error in auth.checkPhone:", error);
    const statusCode = error.statusCode || 500;
    return next(
      new ApiError(statusCode, error.message || "An error occurred while checking phone number")
    );
  }
};