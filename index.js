const express = require("express");
const cors = require("cors");
const errorHandler = require("./middlewares/errorHandler");
require("dotenv").config();

const bfhlRoutes = require("./routes/bfhlRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", bfhlRoutes);


app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    is_success: false,
    message: err.message || "Internal Server Error"
  });
});
app.use(errorHandler);
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
