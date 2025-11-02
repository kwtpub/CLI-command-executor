import { IStreamLogger } from "../../core/handlers/stream-loggre.interface";
export declare class ConsoleLogger implements IStreamLogger {
    static instance: ConsoleLogger;
    private constructor();
    log(...args: any): void;
    error(...args: any): void;
    end(): void;
    static getInstance(): ConsoleLogger;
}
//# sourceMappingURL=console-logger.d.ts.map