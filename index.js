require("dotenv").config();
const express = require("express");
const dbConnect = require("./config/dbConnect");
const app = express();
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const { notFound, errorHandler } = require("./middlewares/errorHandler");
const morgan = require("morgan");
const cors = require("cors");
const uploadRouter = require("./routes/upload/uploadRouter");
const authRouter = require("./routes/user/authRouter");
const studentRouter = require("./routes/student/studentRouter");
const koreaFileRouter = require("./routes/student/koreaFileRouter");
const PORT = process.env.PORT || 4000;
dbConnect();
app.use(morgan("dev"));
app.use(
  cors({ exposedHeaders: ["Authorization"], origin: "http://localhost:5173" })
);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cookieParser());

app.use("/api/user", authRouter);
app.use("/api/upload", uploadRouter);
app.use("/api/student", studentRouter);
app.use("/api/korea-file", koreaFileRouter);

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running at PORT ${PORT}`);
});
