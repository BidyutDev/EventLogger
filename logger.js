const fs = require("fs");
const os = require("os");

const EventEmitter = require("events");

class Logger extends EventEmitter {
  log(message) {
    this.emit("message", { message });
  }
}

const logger = new Logger();
const logFile = "./eventLog.txt";

const logToFile = (event) => {
  const logMessage = `${new Date().toLocaleDateString()}, ${new Date().toLocaleTimeString()} - ${event.message} \n`;
  fs.appendFileSync(logFile, logMessage);
};

logger.on("message", logToFile);

setInterval(() => {
  const memUsage = (
    ((os.totalmem() - os.freemem()) / os.totalmem()) *
    100
  ).toFixed(2);
  logger.log(`Current memory usage: ${memUsage} %`);
}, 3000);

logger.log("Application started")
logger.log("Application event occured")
