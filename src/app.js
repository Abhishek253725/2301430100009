
const express = require("express");
const notificationRoutes = require("./routes/notificationRoutes");
const loggerMiddleware = require("./middleware/loggerMiddleware");

const app = express();
app.use(express.json());
app.use(loggerMiddleware);

app.use("/api", notificationRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
