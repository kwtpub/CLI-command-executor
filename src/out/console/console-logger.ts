import { IStreamLogger } from "../../core/handlers/stream-loggre.interface";
import { StreamHadler } from "../../core/handlers/stream.handler";


export class ConsoleLogger implements IStreamLogger {

    public static instance: ConsoleLogger;

    private constructor() {}

    public log(...args: any): void {
        console.log(...args)
    }
    public error(...args: any): void {
        console.error(...args)
    }
    public end() {
        console.log('Процесс завершен')
    }

    public static getInstance() {
        if(!ConsoleLogger.instance) {
            ConsoleLogger.instance = new ConsoleLogger();
        }
        return ConsoleLogger.instance;
    }

}