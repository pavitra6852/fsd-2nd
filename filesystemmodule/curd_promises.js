import {readFile} from 'fs';
import fs from 'fs/promises';

async function readFileContent(filePath) {
    const data = await fs.readFile(filePath, "utf8");
    console.log(data);
}
readFileContent("notes.txt");
