"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Import SQL Files here so typescript can transpile them
var pg_promise_1 = require("pg-promise");
// Helper for linking to external query files;
function getQueryFile(file, folder, schema) {
    var options = {
        compress: true,
        params: {
            schema: schema,
        },
    };
    var qf = new pg_promise_1.QueryFile(__dirname + "/" + folder + "/" + file + ".sql", options);
    if (qf.error) {
        console.error("Querry Error", qf.error);
    }
    return qf;
}
exports.getQueryFile = getQueryFile;
// helper for initializing query files
function InitQf(sql) {
    console.info("Preparing SQL Files");
    for (var k in sql) {
        if (!sql[k]) {
            continue;
        }
        console.info("Preparing " + k + " files");
        for (var k2 in sql[k]) {
            if (k2) {
                console.info("Preparing " + k2 + " file");
                try {
                    sql[k][k2].prepare();
                }
                catch (e) {
                    console.error("Error preparing " + k2 + " file");
                }
            }
        }
    }
    console.info("Finished preparing files.");
}
exports.InitQf = InitQf;
