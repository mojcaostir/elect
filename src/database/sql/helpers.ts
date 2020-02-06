// Import SQL Files here so typescript can transpile them
import {QueryFile, IQueryFileOptions} from "pg-promise";

type SQLFolderType = "select" | "insert" | "delete" | "update" | "create";

interface ISQL {
    [folderOdFile: string]: { [file: string]: QueryFile };
}

// Helper for linking to external query files;
export function getQueryFile(file: string, folder: SQLFolderType, schema: string): QueryFile {
    const options: IQueryFileOptions = {
        compress: true,
        params: {
            schema, // replace ${schema~}
        },
    };
    const qf: QueryFile = new QueryFile(`${__dirname}/${folder}/${file}.sql`, options);
    if (qf.error) {
        console.error("Querry Error", qf.error);
    }

    return qf;
}

// helper for initializing query files
export function InitQf(sql: ISQL): void {
    console.info("Preparing SQL Files");
    for (const k in sql) {
        if (!sql[k]) {
            continue;
        }
        console.info(`Preparing ${k} files`);
        for (const k2 in sql[k]) {
            if (k2) {
                console.info(`Preparing ${k2} file`);
                try {
                    sql[k][k2].prepare();
                } catch (e) {
                    console.error(`Error preparing ${k2} file`);
                }
            }
        }
    }
    console.info("Finished preparing files.");
}
