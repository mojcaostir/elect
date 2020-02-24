import {getQueryFile, InitQf} from "./helpers";

const SQL = {
    insert: {
    },
    select: {
        stranka: getQueryFile("stranka", "select", "volitve20"),
    },
    update: {},
};

// Initialize Queryfile.prepare for better performance
InitQf(SQL);
export default SQL;
