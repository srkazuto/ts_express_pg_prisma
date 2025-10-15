"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.pool = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
const pg_1 = require("pg");
dotenv_1.default.config();
exports.pool = new pg_1.Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT)
});
async function test() {
    try {
        const client = await exports.pool.connect();
        console.log('Conectado a la DB Correctamente');
        client.release();
        process.exit(0);
    }
    catch (error) {
        console.error('Error al conectar la base de datos', error);
        process.exit(1);
    }
}
test();
//# sourceMappingURL=database.js.map