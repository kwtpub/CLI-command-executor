"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.App = void 0;
const ffmpeg_executor_1 = require("./commands/ffmpeg.executor");
const console_logger_1 = require("./out/console/console-logger");
class App {
    async run() {
        new ffmpeg_executor_1.FfmpegExecutor(console_logger_1.ConsoleLogger.getInstance()).execute();
    }
}
exports.App = App;
const app = new App();
app.run();
//# sourceMappingURL=app.js.map