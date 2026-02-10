const logicService = require("../services/logicService");
const aiService = require("../services/aiService");

const EMAIL = "rancy1025.be23@chitkara.edu.in";

exports.bfhlHandler = async (req, res, next) => {
  try {
    const result = await logicService.process(req.body);

    res.status(200).json({
      is_success: true,
      official_email: EMAIL,
      data: result
    });
  } catch (err) {
    next(err);
  }
};

exports.healthHandler = (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: EMAIL
  });
};
