
const fs = require("fs");
const path = require("path");

module.exports = (req, res, next) => {
  const logDir = path.join(__dirname, "../../logs");
  const logFile = path.join(logDir, "app.log");

  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
  }

  const log = `${new Date().toISOString()} ${req.method} ${req.url}\n`;
  fs.appendFileSync(logFile, log);

  next();
};
