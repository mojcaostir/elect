export const config = {
    app: {
        PORT: process.env.PORT
    },
    database: {
        DB_NAME: process.env.DB_NAME || "greendots",
        DB_HOST: process.env.DB_HOST || "localhost",
        DB_PASS: process.env.DB_PASS || "postgres",
        DB_PORT: process.env.DB_PORT || 5432,
        DB_USER: process.env.DB_USER || "postgres",
    },
    mail: {
        MAIL_HOST: process.env.MAIL_HOST,
        MAIL_PORT: Number(process.env.MAIL_PORT),
        MAIL_SECURE: process.env.MAIL_SECURE,
        MAIL_AUTH_USER: process.env.MAIL_AUTH_USER,
        MAIL_AUTH_PASS: process.env.MAIL_AUTH_PASS,
    }
};

