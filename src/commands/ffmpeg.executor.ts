import { ChildProcessWithoutNullStreams, spawn } from "child_process";
import { CommantExecutor } from "../core/executor/commant.executor";
import { IStreamLogger } from "../core/handlers/stream-loggre.interface";
import { ICommandExecFfmpeg, IFfmpegInput } from "./ffmpeg.types";
import { FileService } from "../core/files/file.service";
import { PromptService } from "../core/prompt/prompt.service";
import { ffmpegBuilder } from "./ffmpeg.builder";
import { StreamHadler } from "../core/handlers/stream.handler";

export class FfmpegExecutor extends CommantExecutor<IFfmpegInput> {
    private fileService: FileService = new FileService();
    private promptService: PromptService = new PromptService();
    constructor(logger: IStreamLogger) {
        super(logger);
    }

    protected async prompt(): Promise<IFfmpegInput> {
        const width = await this.promptService.input<number>('Ширина', 'number');
        const height = await this.promptService.input<number>('Высота', 'number');
        const path = await this.promptService.input<string>('Путь до файла', 'input')
        const name = await this.promptService.input<string>('Имя', 'input')
        return {width, height, path, name};
    }
    protected build({width, height, path, name}: IFfmpegInput): ICommandExecFfmpeg {
        const output = this.fileService.getFilePath(path, name, 'mp4');
        const args = (new ffmpegBuilder())
        .input(path)
        .setVideoSize(width, height)
        .output(output)
        return {command: 'ffmpeg', args, output};
    }
    protected spawn({output, command, args}: ICommandExecFfmpeg): ChildProcessWithoutNullStreams {
        this.fileService.deleteFileIsExists(output);
        return spawn(command, args)
    }
    protected processStream(stream: ChildProcessWithoutNullStreams, logger: IStreamLogger): void {
        const handler = new StreamHadler(logger);
        handler.processOutput(stream);
    }

}