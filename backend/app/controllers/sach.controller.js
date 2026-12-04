const SachService = require("../services/sach");
const NXBService = require("../services/nhaXuatBan");
const MongoDB = require("../utils/mongodb.util");
const ApiError = require("../api-error");

exports.findAll = async (req, res, next) => {
  try {
    if (!MongoDB.client) {
      return next(new ApiError(500, "MongoDB client is not connected"));
    }

    const sachService = new SachService(MongoDB.client);
    const searchTerm = (req.query.query || req.query.name || "").trim();
    const documents = searchTerm
      ? await sachService.findByName(searchTerm)
      : await sachService.find({});

    return res.send(documents);
  } catch (error) {
    console.error("Error in sach.findAll:", error);
    return next(
      new ApiError(500, "An error occurred while retrieving sach")
    );
  }
};

exports.findOne = async (req, res, next) => {
  try {
    console.log("Fetching sach id:", req.params.id);

    if (!MongoDB.client) {
      return next(new ApiError(500, "MongoDB client is not connected"));
    }

    const sachService = new SachService(MongoDB.client);
    const document = await sachService.findById(req.params.id);
    console.log("Found sach document:", document);

    if (!document) {
      return next(new ApiError(404, "Book not found"));
    }

    return res.send(document);
  } catch (error) {
    console.error("Error in sach.findOne:", error);
    return next(
      new ApiError(500, `Error retrieving book with id=${req.params.id}`)
    );
  }
};

exports.update = async (req, res, next) => {
    if (Object.keys(req.body).length === 0) {
        return next(new ApiError(400, "Data to update can not be empty"));
    }

    try {
        const sachService = new SachService(MongoDB.client);
        const document = await sachService.update(req.params.id, req.body);
        if (!document) {
            return next(new ApiError(404, "Contact not found"));
        }
        return res.send({ message: "Contact was updated successfully" });
    } catch (error) {
        return next(
            new ApiError(500, `Error updating contact with id=${req.params.id}`)
        );
    }
};

exports.delete = async (req, res, next) => {
    try {
        const sachService = new SachService(MongoDB.client);
        const document = await sachService.delete(req.params.id);
        if (!document) {
            return next(new ApiError(404, "Contact not found"));
        }
        return res.send({ message: "Contact was deleted successfully" });
    } catch (error) {
        return next(
            new ApiError(
                500,
                `Could not delete contact with id=${req.params.id}`
            )
        );
    }
};

exports.findNXB = async (req, res, next) => {
  try {
    console.log("Fetching NXB:", req.params.id);

    if (!MongoDB.client) {
      return next(new ApiError(500, "MongoDB client is not connected"));
    }

    const nxb = new NXBService(MongoDB.client);
    const document = await nxb.findById(req.params.id);
    
    if (!document) {
      return next(new ApiError(404, "Book not found"));
    }
    console.log("Found nxb:", document);
    return res.send(document);
    

  } catch (error) {
    console.error("Error in sach.findOne:", error);
    return next(
      new ApiError(500, `Error retrieving book with id=${req.params.id}`)
    );
  }
};

exports.create = async (req, res, next) => {
    try {
    if (!MongoDB.client) {
      return next(new ApiError(500, "MongoDB client is not connected"));
    }
    console.log("Fetching query:", req.body);
    const sachService = new SachService(MongoDB.client);
    const document = await sachService.create(req.body);
    
    return res.status(201).send({
      message: "Đăng ký thành công",
      data: document,
    });
  } catch (error) {
    console.error("Error:", error);
    const statusCode = error.statusCode || 400;
    return next(
      new ApiError(statusCode, error.message || "An error occurred while registering new book")
    );
  }
};

exports.findById = async (req, res, next) => {
  try {
    console.log("Fetching Name:", req.params.id);

    if (!MongoDB.client) {
      return next(new ApiError(500, "MongoDB client is not connected"));
    }

    const sach = new SachService(MongoDB.client);
    const document = await sach.findById(req.params.id);
    
    if (!document) {
      return next(new ApiError(404, "Book not found"));
    }
    console.log("Found Name:", document);
    return res.send(document);
    

  } catch (error) {
    console.error("Error in sach.findOne:", error);
    return next(
      new ApiError(500, `Error retrieving book with id=${req.params.id}`)
    );
  }
}
  exports.findName = async (req, res, next) => {
  try {
    console.log("Fetching Name:", req.params.id);

    if (!MongoDB.client) {
      return next(new ApiError(500, "MongoDB client is not connected"));
    }

    const sach = new SachService(MongoDB.client);
    const document = await sach.findBySachId(req.params.id);
    
    if (!document) {
      return next(new ApiError(404, "Book not found"));
    }
    console.log("Found Name:", document);
    return res.send(document);
    

  } catch (error) {
    console.error("Error in sach.findOne:", error);
    return next(
      new ApiError(500, `Error retrieving book with id=${req.params.id}`)
    );
  }
};