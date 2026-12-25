// Leser .env fra app-mappen uansett hvor appen startes fra. Importeres først i index.js.
import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
dotenv.config({ path: fileURLToPath(new URL("../.env", import.meta.url)), quiet: true });
