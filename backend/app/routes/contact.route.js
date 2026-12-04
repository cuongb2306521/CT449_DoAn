const express = require("express");
const docgia = require("../controllers/docgia.controller");
const sach = require("../controllers/sach.controller");
const nhanvien = require("../controllers/auth.controller");

const router = express.Router();

router.route("/nxb/:id")
  .get(sach.findNXB);

router.route("/phone/:id")
  .get(nhanvien.checkPhone);

router.route("/docgia")
  .get(docgia.findAll)
  .post(docgia.create);

router.route("/docgia/:id")
  .get(docgia.find)
  .put(docgia.update)
  .delete(docgia.delete);

router.route("/login")
  .post(nhanvien.login);

router.route("/register")
  .post(nhanvien.register);

router.route("/sach")
  .get(sach.findAll)
  .post(sach.create);
  
router.route("/muon")
  .post(docgia.borrow);

router.route("/muon/:id")
  .get(docgia.findByDocGia)
  .delete(docgia.deleteMuon);

router.route("/sach/name/:id")
  .get(sach.findName)

router.route("/sach/:id")
  .get(sach.findById)
  .put(sach.update)
  .delete(sach.delete);

module.exports = router;