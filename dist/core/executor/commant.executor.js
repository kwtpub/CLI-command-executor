"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommantExecutor = void 0;
class CommantExecutor {
    logger;
    constructor(logger) {
        this.logger = logger;
    }
    async execute() {
        const input = await this.prompt();
        const command = this.build(input);
        const stream = this.spawn(command);
        this.processStream(stream, this.logger);
    }
}
exports.CommantExecutor = CommantExecutor;
//# sourceMappingURL=commant.executor.js.map