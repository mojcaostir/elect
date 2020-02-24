"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var app_1 = __importDefault(require("./app"));
var config_1 = require("./config");
app_1.default.set('port', config_1.config.app.PORT);
app_1.default.listen(app_1.default.get('port'), function () {
    console.log('Express server listening on port 3000');
});
