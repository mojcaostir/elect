import {getQueryFile, InitQf} from "./helpers";

const SQL = {
    insert: {
    },
    select: {
        sights: getQueryFile("sights", "select", "lj"),
        sight: getQueryFile("sight", "select", "lj")
    },
    update: {},
};

// Initialize Queryfile.prepare for better performance
InitQf(SQL);
export default SQL;
