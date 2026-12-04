const DocgiaService = require("../services/docgia");
const MuonService = require("../services/muon");
const MongoDB = require("../utils/mongodb.util");
const ApiError = require("../api-error");

exports.findAll = async (req, res, next) => {
  try {
    if (!MongoDB.client) {
      return next(new ApiError(500, "MongoDB client is not connected"));
    }
    console.log("Fetching query");
    const docgiaService = new DocgiaService(MongoDB.client);
    const searchTerm = (req.query.query || req.query.name || "").trim();
    const documents = searchTerm
      ? await docgiaService.findByName(searchTerm)
      : await docgiaService.find({});

    console.log("Fetching query:", documents, "| Count:", documents.length);
    return res.send(documents);
  } catch (error) {
    console.error("Error in docgia.findAll:", error);
    return next(
      new ApiError(500, "An error occurred while retrieving docgia")
    );
  }
};

exports.find = async (req, res, next) => {
  try {
    if (!MongoDB.client) {
      return next(new ApiError(500, "MongoDB client is not connected"));
    }

    console.log("Find reader with ID:", req.params.id);

    const docgiaService = new DocgiaService(MongoDB.client);
    const document = await docgiaService.findByMaDocGia(req.params.id);

    if (!document) {
      return next(new ApiError(404, "Reader not found"));
    }

    console.log("Found reader:", document);
    return res.send(document);
  } catch (error) {
    console.error("Error in docgia.find:", error);
    return next(
      new ApiError(500, "An error occurred while retrieving docgia")
    );
  }
};

exports.update = async (req, res, next) => {
  try {
    if (!MongoDB.client) {
      return next(new ApiError(500, "MongoDB client is not connected"));
    }

    console.log("Find reader with ID:", req.params.id, req.body);

    const docgiaService = new DocgiaService(MongoDB.client);
    const document = await docgiaService.update(req.params.id, req.body);

    if (!document) {
      return next(new ApiError(404, "Reader not found"));
    }

    console.log("Found reader:", document);
    return res.send(document);
  } catch (error) {
    console.error("Error in docgia.find:", error);
    return next(
      new ApiError(500, "An error occurred while retrieving docgia")
    );
  }
};

exports.delete = async (req, res, next) => {
  try {
    if (!MongoDB.client) {
      return next(new ApiError(500, "MongoDB client is not connected"));
    }

    const { id } = req.params;
    console.log(`Delete reader with ID: ${id}`);

    const docgiaService = new DocgiaService(MongoDB.client);
    const reader = await docgiaService.findById(id);

    if (!reader) {
      return next(new ApiError(404, "Reader not found"));
    }

    const maDocGia = reader.MaDocGia || id;
    console.log("Deleted reader:", maDocGia);
    const muonService = new MuonService(MongoDB.client);
    const borrowDeleteResult = await muonService.deleteAllByMaDocGia(maDocGia);

    const deletedReader = await docgiaService.delete(id);

    
    return res.send({
      message: "Reader and related borrow records deleted successfully",
      deletedReader,
      deletedBorrowCount: borrowDeleteResult?.deletedCount ?? borrowDeleteResult,
    });
  } catch (error) {
    console.error("Error in docgia.delete:", error);
    return next(
      new ApiError(500, `An error occurred while deleting docgia with id=${req.params.id}`)
    );
  }
};

exports.create = async (req, res, next) => {
    try {
    if (!MongoDB.client) {
      return next(new ApiError(500, "MongoDB client is not connected"));
    }
    console.log("Fetching query:", req.body);
    const docgiaService = new DocgiaService(MongoDB.client);
    const document = await docgiaService.create(req.body);
    
    return res.status(201).send({
      message: "Đăng ký thành công",
      data: document,
    });
  } catch (error) {
    console.error("Error:", error);
    const statusCode = error.statusCode || 400;
    return next(
      new ApiError(statusCode, error.message || "An error occurred while registering employee")
    );
  }
};

// docgia.controller.js
exports.borrow = async (req, res, next) => {
  try {
    console.log("Fetching:", req.body);
    const muonService = new MuonService(MongoDB.client);
    const document = await muonService.create(req.body);
    return res.status(201).json({
      message: "Tạo phiếu mượn thành công.",
      data: {document},
    });
  } catch (error) {
    return next(error);
  }
};

exports.deleteMuon = async (req, res, next) => {
  try {
    console.log("Fetching:", req.params.id);
    const muonService = new MuonService(MongoDB.client);
    const document = await muonService.delete(req.params.id);
    return res.status(201).json({
      message: "Delete mượn thành công.",
      data: {document},
    });
  } catch (error) {
    return next(error);
  }
};

exports.findByDocGia = async (req, res, next) => {
  try {
    if (!MongoDB.client) {
      return next(new ApiError(500, "MongoDB client is not connected"));
    }

    const { id } = req.params; // e.g., /api/muon/docgia/DG001
    const muonService = new MuonService(MongoDB.client);
    const documents = await muonService.findByMaDocGia(id);

    console.log("Fetching MaDocGia:", id, "| Count:", documents.length);
    return res.send(documents);
  } catch (error) {
    console.error("Error in muon.findByDocGia:", error);
    return next(
      new ApiError(
        error.statusCode || 500,
        error.message || "An error occurred while retrieving borrow records by reader ID"
      )
    );
  }
};