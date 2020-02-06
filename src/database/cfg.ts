/** Database connection config */

const DatabaseOptions: any = {
    database: process.env.DB_NAME || "greendots",
    host: process.env.DB_HOST || "localhost",
    password: process.env.DB_PASS || "postgres",
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USER || "postgres",
};

export default DatabaseOptions;
