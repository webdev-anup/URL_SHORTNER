require("dotenv").config();
const path = require("path");
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const { connectionToMongoDB } = require("./connect");
const { checkForAuthentication, restrictTo } = require("./middlewares/auth");
const URL = require("./models/url");

const urlRoute = require("./routes/url");
const userRoute = require("./routes/user");
const apiRoute = require("./routes/api");

const app = express();
const PORT = process.env.PORT || 8001;

connectionToMongoDB(process.env.MONGO_URL || "mongodb://localhost:27017/short-url").then(() => {
  console.log("Connected to MongoDB");
});

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(checkForAuthentication);

app.use("/url", restrictTo(["NORMAL", "ADMIN"]), urlRoute);
app.use("/user", userRoute);
app.use("/api", apiRoute);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));
}

app.get("/:shortId", async (req, res, next) => {
  const entry = await URL.findOneAndUpdate(
    { shortId: req.params.shortId },
    { $push: { visitHistory: { timestamp: Date.now() } } },
  );
  if (!entry) return next();
  res.redirect(entry.redirectURL);
});

if (process.env.NODE_ENV === "production") {
  app.use((req, res) =>
    res.sendFile(path.join(__dirname, "../frontend/dist/index.html")),
  );
}

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});