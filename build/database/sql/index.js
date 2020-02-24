"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var helpers_1 = require("./helpers");
var SQL = {
    insert: {},
    select: {
        stranka: helpers_1.getQueryFile("stranka", "select", "volitve20"),
    },
    update: {},
};
// Initialize Queryfile.prepare for better performance
helpers_1.InitQf(SQL);
exports.default = SQL;
