require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const authRoute = require("./router/auth-router");
const contactRoute = require("./router/contact-router");
const servicesRoute = require("./router/service-router");
const adminRoute = require("./router/admin-router");
const connectDb = require("../server/utils/db");
const errorMiddleware = require("./middlewares/error-middleware");

const corsOptions = {
  origin: "http://localhost:5173",
  methods: "GET, POST, PUT, DELETE, PATCH, HEAD",
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());
app.use("/api/auth", authRoute);
app.use("/api/form", contactRoute);
app.use("/api/data", servicesRoute);
app.use("/api/admin", adminRoute);
app.use(errorMiddleware);

const PORT = 8080;

connectDb().then(() => {
  app.listen(PORT, () => {
    console.log(`server is running at: ${PORT}`);
  });
});
