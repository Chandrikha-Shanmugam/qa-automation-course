import path from "node:path";
import { pathToFileURL } from "node:url";

/** address of the local practice page */
export const PRACTICE = pathToFileURL(path.join(__dirname, "..", "practice", "index.html")).href;
