import {stranka} from "../database/functions";
import nodemailer from "nodemailer";
import {check, validationResult} from "express-validator";
import {config} from "../config";
import ejs from "ejs";

export async function index(req: any, res: any) {
    try {
        const parsedData = await stranka();
        res.render('index', {parsedData})
    } catch (e) {
        console.log(e)
    }
}

export async function thankYou(req: any, res: any) {
    try {
        res.render('thankYou')
    } catch (e) {
        console.log(e)
    }
}

export async function sendMail(req: any, res: any) {
    try {
        check('name')
            .isLength({ min: 1 })
            .withMessage('Please enter a name');
        check('email')
            .isEmail()
            .withMessage('Please enter an email');
        console.log(req);
        const errors = validationResult(req);

        if (errors.isEmpty()) {
            let transporter = nodemailer.createTransport({
                host: config.mail.MAIL_HOST,
                port: config.mail.MAIL_PORT,
                secure: true, // true for 465, false for other ports
                auth: {
                    user: config.mail.MAIL_AUTH_USER,
                    pass: config.mail.MAIL_AUTH_PASS
                }
            });

            const mail: {email: any, message: any} = {email: req.body.email, message: req.body.message};

            transporter.sendMail({
                from: req.body.email, // sender address - this is not working -gmail shit
                to: config.mail.MAIL_AUTH_USER, // list of receivers
                subject: "Sporočilo uporabnika " + req.body.name, // Subject line
                text: req.body.message, // plain text body
                html: ejs.render('<%= mail.email%> <br><br> <%= mail.message%> ', {mail: mail}) // html body
            }).then(() => { res.redirect('/thankYou'); })
                .catch((err: any) => {
                    console.log(err);
                    res.send('Uf, nekaj je šlo narobe.');
                });
        } else {
            res.render('form', {
                title: 'Registration form',
                errors: errors.array(),
                data: req.body,
            });
        }
    } catch(e) {
        console.log(e)
    }
}


