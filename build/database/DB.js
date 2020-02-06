"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var pg_promise_1 = __importDefault(require("pg-promise"));
var cfg_1 = __importDefault(require("./cfg"));
var pgp = pg_promise_1.default();
var DB = pgp(cfg_1.default);
exports.DB = DB;
