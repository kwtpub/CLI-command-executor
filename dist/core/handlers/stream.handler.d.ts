import { IStreamLogger } from "./stream-loggre.interface";
import { ChildProcessWithoutNullStreams } from "child_process";
export declare class StreamHadler {
    private logger;
    constructor(logger: IStreamLogger);
    processOutput(stream: ChildProcessWithoutNullStreams): void;
}
//# sourceMappingURL=stream.handler.d.ts.map