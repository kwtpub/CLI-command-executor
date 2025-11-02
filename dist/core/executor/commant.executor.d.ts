import { ChildProcessWithoutNullStreams } from "child_process";
import { IStreamLogger } from "../handlers/stream-loggre.interface";
export declare abstract class CommantExecutor<Input> {
    private logger;
    constructor(logger: IStreamLogger);
    execute(): Promise<void>;
    protected abstract prompt(): Promise<Input>;
    protected abstract build(input: Input): any;
    protected abstract spawn(command: any): ChildProcessWithoutNullStreams;
    protected abstract processStream(stream: ChildProcessWithoutNullStreams, logger: IStreamLogger): void;
}
//# sourceMappingURL=commant.executor.d.ts.map