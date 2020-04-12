export const config = {
    app: {
        PORT: Number(process.env.PORT)
    },
    mail: {
        MAIL_HOST: process.env.MAIL_HOST,
        MAIL_PORT: Number(process.env.MAIL_PORT),
        MAIL_SECURE: process.env.MAIL_SECURE,
        MAIL_AUTH_USER: process.env.MAIL_AUTH_USER,
        MAIL_AUTH_PASS: process.env.MAIL_AUTH_PASS,
    }
};

