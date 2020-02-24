/** Database connection config */
import {config} from "../config";

const DatabaseOptions: any = {
    database: config.database.DB_NAME,
    host: config.database.DB_HOST,
    password: config.database.DB_PASS,
    port: config.database.DB_PORT,
    user: config.database.DB_USER,
};

export default DatabaseOptions;
