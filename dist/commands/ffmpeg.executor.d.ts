import { ChildProcessWithoutNullStreams } from "child_process";
import { CommantExecutor } from "../core/executor/commant.executor";
import { IStreamLogger } from "../core/handlers/stream-loggre.interface";
import { ICommandExecFfmpeg, IFfmpegInput } from "./ffmpeg.types";
export declare class FfmpegExecutor extends CommantExecutor<IFfmpegInput> {
    private fileService;
    private promptService;
    constructor(logger: IStreamLogger);
    protected prompt(): Promise<IFfmpegInput>;
    protected build({ width, height, path, name }: IFfmpegInput): ICommandExecFfmpeg;
    protected spawn({ output, command, args }: ICommandExecFfmpeg): ChildProcessWithoutNullStreams;
    protected processStream(stream: ChildProcessWithoutNullStreams, logger: IStreamLogger): void;
}
//# sourceMappingURL=ffmpeg.executor.d.ts.map