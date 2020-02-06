"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var helpers_1 = require("./helpers");
var SQL = {
    insert: {},
    select: {
        sights: helpers_1.getQueryFile("sights", "select", "lj"),
        sight: helpers_1.getQueryFile("sight", "select", "lj")
    },
    update: {},
};
// Initialize Queryfile.prepare for better performance
helpers_1.InitQf(SQL);
exports.default = SQL;
