import { IStreamLogger } from "./stream-loggre.interface";
import { ChildProcessWithoutNullStreams } from "child_process";
export class StreamHadler {
  constructor(private logger: IStreamLogger) {
  }

  processOutput(stream: ChildProcessWithoutNullStreams) {
    stream.stdout.on('data', (data: any) => {
      this.logger.log(data.toString());
    })

    stream.stderr.on('data', (data: any) => {
      this.logger.error(data.toString());
    })

    stream.on('close', () => {
      this.logger.end();
    })
  }
}
