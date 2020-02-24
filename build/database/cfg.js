"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/** Database connection config */
var config_1 = require("../config");
var DatabaseOptions = {
    database: config_1.config.database.DB_NAME,
    host: config_1.config.database.DB_HOST,
    password: config_1.config.database.DB_PASS,
    port: config_1.config.database.DB_PORT,
    user: config_1.config.database.DB_USER,
};
exports.default = DatabaseOptions;
