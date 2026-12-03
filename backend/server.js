require("dotenv").config();
const express = require("express");
const connectDB = require("./config/mongodb");
const app = express();
const cors = require("cors");
const authMiddleware = require("./middleware/auth.middleware");

connectDB();

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.get("/api/health", function (req, res) {
  return res.json({
    status: "OK",
  });
});

app.use("/api/auth", require("./routes/user.route"));
app.use(
  "/api/application",
  authMiddleware,
  require("./routes/application.route"),
);

const PORT = process.env.PORT || 5000;

app.listen(PORT, function () {
  console.log(`Server is running on port ${PORT}`);
});
