"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var express_1 = require("express");
var controllers_1 = require("../controllers/controllers");
var router = express_1.Router();
router.get('/', controllers_1.index);
router.post('/', controllers_1.sendMail);
router.get('/thankYou', controllers_1.thankYou);
exports.default = router;
