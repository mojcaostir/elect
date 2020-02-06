import pgPromise from "pg-promise";
import cfg from "./cfg";
import {IDatabase, IMain} from "pg-promise";

const pgp: IMain = pgPromise();

const DB: IDatabase<any> = pgp(cfg);

export {
    DB,
};
