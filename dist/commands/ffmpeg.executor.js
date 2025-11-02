"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FfmpegExecutor = void 0;
const child_process_1 = require("child_process");
const commant_executor_1 = require("../core/executor/commant.executor");
const file_service_1 = require("../core/files/file.service");
const prompt_service_1 = require("../core/prompt/prompt.service");
const ffmpeg_builder_1 = require("./ffmpeg.builder");
const stream_handler_1 = require("../core/handlers/stream.handler");
class FfmpegExecutor extends commant_executor_1.CommantExecutor {
    fileService = new file_service_1.FileService();
    promptService = new prompt_service_1.PromptService();
    constructor(logger) {
        super(logger);
    }
    async prompt() {
        const width = await this.promptService.input('Ширина', 'number');
        const height = await this.promptService.input('Высота', 'number');
        const path = await this.promptService.input('Путь до файла', 'input');
        const name = await this.promptService.input('Имя', 'input');
        return { width, height, path, name };
    }
    build({ width, height, path, name }) {
        const output = this.fileService.getFilePath(path, name, 'mp4');
        const args = (new ffmpeg_builder_1.ffmpegBuilder())
            .input(path)
            .setVideoSize(width, height)
            .output(output);
        return { command: 'ffmpeg', args, output };
    }
    spawn({ output, command, args }) {
        this.fileService.deleteFileIsExists(output);
        return (0, child_process_1.spawn)(command, args);
    }
    processStream(stream, logger) {
        const handler = new stream_handler_1.StreamHadler(logger);
        handler.processOutput(stream);
    }
}
exports.FfmpegExecutor = FfmpegExecutor;
//# sourceMappingURL=ffmpeg.executor.js.map