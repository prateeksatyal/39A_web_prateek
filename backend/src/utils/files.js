import fs from "node:fs/promises";
import path from "node:path";
import { UPLOAD_ROOT } from "../config/path.js";

export function uploadPath(realtivePath){
    return path.join(UPLOAD_ROOT,realtivePath);
}

export async function removeUpload(realtivePath) {
    if(!realtivePath) return;
    const fullPath=uploadPath(realtivePath);
    if(!fullPath.startsWith(UPLOAD_ROOT+path.sep)) return;
    await fs.unlink(fullPath).catch(()=>{});
    
}