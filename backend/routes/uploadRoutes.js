// const express = require("express");
// const multer = require("multer");
// const fs = require("fs");
// const { v4: uuidv4 } = require("uuid");
// const { promisify } = require("util");

// const pipeline = promisify(require("stream").pipeline);

// const router = express.Router();

// const upload = multer();

// router.post("/resume", upload.single("file"), (req, res) => {
//   const { file } = req;
//   if (file.detectedFileExtension != ".pdf") {
//     res.status(400).json({
//       message: "Invalid format",
//     });
//   } else {
//     const filename = `${uuidv4()}${file.detectedFileExtension}`;

//     pipeline(
//       file.stream,
//       fs.createWriteStream(`${__dirname}/../public/resume/${filename}`)
//     )
//       .then(() => {
//         res.send({
//           message: "File uploaded successfully",
//           url: `/host/resume/${filename}`,
//         });
//       })
//       .catch((err) => {
//         res.status(400).json({
//           message: "Error while uploading",
//         });
//       });
//   }
// });

// router.post("/profile", upload.single("file"), (req, res) => {
//   const { file } = req;
//   if (
//     file.detectedFileExtension != ".jpg" &&
//     file.detectedFileExtension != ".png"
//   ) {
//     res.status(400).json({
//       message: "Invalid format",
//     });
//   } else {
//     const filename = `${uuidv4()}${file.detectedFileExtension}`;

//     pipeline(
//       file.stream,
//       fs.createWriteStream(`${__dirname}/../public/profile/${filename}`)
//     )
//       .then(() => {
//         res.send({
//           message: "Profile image uploaded successfully",
//           url: `/host/profile/${filename}`,
//         });
//       })
//       .catch((err) => {
//         res.status(400).json({
//           message: "Error while uploading",
//         });
//       });
//   }
// });

// module.exports = router;



const express = require("express");
const multer = require("multer");
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");
const { promisify } = require("util");
const jwtAuth = require("../lib/jwtAuth");
const JobApplicant = require("../db/JobApplicant");
const Recruiter = require("../db/Recruiter");

const pipeline = promisify(require("stream").pipeline);

const router = express.Router();

// Configure Multer to use disk storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    if (file.fieldname === 'file' && req.path === '/resume') {
      cb(null, `${__dirname}/../public/resume/`);
    } else if (file.fieldname === 'file' && req.path === '/profile') {
      cb(null, `${__dirname}/../public/profile/`);
    } else if (file.fieldname === 'file' && req.path === '/logo') {
      cb(null, `${__dirname}/../public/logo/`);
    } else {
      cb(new Error('Invalid upload path'));
    }
  },
  filename: function (req, file, cb) {
    const extension = file.originalname.split('.').pop().toLowerCase();
    const filename = `${uuidv4()}.${extension}`;
    cb(null, filename);
  }
});

const upload = multer({ storage: storage });

/**
 * POST /upload/resume
 * Handles resume file uploads (PDF only)
 */
router.post("/resume", jwtAuth, upload.single("file"), (req, res) => {
  const { file } = req;

  // Check if the file exists
  if (!file) {
    return res.status(400).json({
      message: "No file uploaded. Please ensure the 'file' field is present and contains data.",
    });
  }

  // Check MIME type for PDF
  if (file.mimetype !== "application/pdf") {
    return res.status(400).json({
      message: "Invalid format. Resume must be a PDF file.",
    });
  }

  // Update user's resume in database
  const user = req.user;
  if (user.type === "applicant") {
    JobApplicant.findOneAndUpdate(
      { userId: user._id },
      { resume: `/host/resume/${file.filename}` },
      { new: true }
    )
      .then(() => {
        res.send({
          message: "Resume uploaded successfully",
          url: `/host/resume/${file.filename}`,
        });
      })
      .catch((err) => {
        console.error("Database update error:", err);
        res.status(500).json({
          message: "Resume uploaded but failed to update profile.",
        });
      });
  } else {
    res.send({
      message: "Resume uploaded successfully",
      url: `/host/resume/${file.filename}`,
    });
  }
});

/**
 * POST /upload/profile
 * Handles profile image uploads (JPG/PNG only)
 */
router.post("/profile", jwtAuth, upload.single("file"), (req, res) => {
  const { file } = req;

  // Check if the file exists
  if (!file) {
    return res.status(400).json({
      message: "No file uploaded. Please ensure the 'file' field is present and contains data.",
    });
  }

  // Check MIME type for JPG or PNG
  if (file.mimetype !== "image/jpeg" && file.mimetype !== "image/png") {
    return res.status(400).json({
      message: "Invalid format. Profile image must be JPG or PNG.",
    });
  }

  res.send({
    message: "Profile image uploaded successfully",
    url: `/host/profile/${file.filename}`,
  });
});

/**
 * POST /upload/logo
 * Handles company logo uploads (JPG/PNG only)
 */
router.post("/logo", jwtAuth, upload.single("file"), (req, res) => {
  const { file } = req;

  // Check if the file exists
  if (!file) {
    return res.status(400).json({
      message: "No file uploaded. Please ensure the 'file' field is present and contains data.",
    });
  }

  // Check MIME type for JPG or PNG
  if (file.mimetype !== "image/jpeg" && file.mimetype !== "image/png") {
    return res.status(400).json({
      message: "Invalid format. Company logo must be JPG or PNG.",
    });
  }

  res.send({
    message: "Company logo uploaded successfully",
    url: `/host/logo/${file.filename}`,
  });
});

module.exports = router;
