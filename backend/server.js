// const express = require("express");
// const bodyParser = require("body-parser");
// const mongoose = require("mongoose");
// const passportConfig = require("./lib/passportConfig");
// const cors = require("cors");
// const fs = require("fs");

// // MongoDB
// // mongoose
// //   .connect("mongodb://localhost:27017/jobPortal", {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true,
// //     useCreateIndex: true,
// //     useFindAndModify: false,
// //   })
// //   .then((res) => console.log("Connected to DB"))
// //   .catch((err) => console.log(err));
// const dbURI = process.env.MONGO_URI || "mongodb+srv://abhisalunkhe0709_db_user:osTbbe6QUMeZN6B6@cluster0.uihjl49.mongodb.net/jobPortal";

// mongoose
//   .connect(dbURI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//     useCreateIndex: true,
//     useFindAndModify: false,
//   })
//   .then((res) => console.log("Connected to DB"))
//   .catch((err) => console.log("DB Connection Error: ", err));

// // initialising directories
// if (!fs.existsSync("./public")) {
//   fs.mkdirSync("./public");
// }
// if (!fs.existsSync("./public/resume")) {
//   fs.mkdirSync("./public/resume");
// }
// if (!fs.existsSync("./public/profile")) {
//   fs.mkdirSync("./public/profile");
// }
// if (!fs.existsSync("./public/logo")) {
//   fs.mkdirSync("./public/logo");
// }

// const app = express();
// const port = 4444;

// app.use(bodyParser.json()); // support json encoded bodies
// app.use(bodyParser.urlencoded({ extended: true })); // support encoded bodies

// // Setting up middlewares
// app.use(cors());
// app.use(express.json());
// app.use(passportConfig.initialize());

// // Routing
// app.use("/auth", require("./routes/authRoutes"));
// app.use("/api", require("./routes/apiRoutes"));
// app.use("/upload", require("./routes/uploadRoutes"));
// app.use("/host", require("./routes/downloadRoutes"));

// app.listen(port, () => {
//   console.log(`Server started on port ${port}!`);
// });



const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");
const passportConfig = require("./lib/passportConfig"); // This is your passport.js file
const cors = require("cors");
const fs = require("fs");

const dbURI = process.env.MONGO_URI || "mongodb+srv://abhisalunkhe0709_db_user:osTbbe6QUMeZN6B6@cluster0.uihjl49.mongodb.net/jobPortal";

mongoose
  .connect(dbURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    useCreateIndex: true,
    useFindAndModify: false,
  })
  .then(() => console.log("Connected to DB"))
  .catch((err) => console.log("DB Error: ", err));

// Initialise directories
const dirs = ["./public", "./public/resume", "./public/profile", "./public/logo"];
dirs.forEach(dir => { if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true }); });

const app = express();
// Use process.env.PORT for Render compatibility
const port = process.env.PORT || 4444;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// --- UPDATED CORS CONFIGURATION ---
app.use(cors({
  origin: "https://mern-frontend-weld.vercel.app", // Your Vercel URL
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"] // Essential for JWT
}));

app.use(express.json());
app.use(passportConfig.initialize());

// Routing
app.use("/auth", require("./routes/authRoutes"));
app.use("/api", require("./routes/apiRoutes"));
app.use("/upload", require("./routes/uploadRoutes"));
app.use("/host", require("./routes/downloadRoutes"));

app.listen(port, "0.0.0.0", () => {
  console.log(`Server started on port ${port}!`);
});