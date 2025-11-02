import { promises } from 'fs'
import { join, dirname, isAbsolute } from 'path'

export class FileService {
    private async isExist(path: string) {
        try {
            await promises.statfs(path)
            return true;
        } catch {
            return false;
        }
    }


    public getFilePath(path: string, name: string, ext: string) {
        if(!isAbsolute(path)) {
            path = join(__dirname + '/' + path)
        }
        return join(dirname(path) + '/' + name + '.' + ext)
    }

    async deleteFileIsExists(path: string) {
        if(await this.isExist(path)) {
            promises.unlink(path);
        }
    }
}