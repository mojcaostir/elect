"use strict";
/** Database connection config */
Object.defineProperty(exports, "__esModule", { value: true });
var DatabaseOptions = {
    database: process.env.DB_NAME || "greendots",
    host: process.env.DB_HOST || "localhost",
    password: process.env.DB_PASS || "postgres",
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USER || "postgres",
};
exports.default = DatabaseOptions;
