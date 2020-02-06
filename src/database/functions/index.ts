import {DB} from "../DB";
import SQL from "../sql";

interface ISight {
    id: number;
    name: string;
    description: string;
    dots: number;
}

export async function sights(): Promise<ISight[]> {
    try {
        return await DB.any(SQL.select.sights);
    } catch (e) {
        throw e;
    }
}

export async function sight(id: number): Promise<ISight> {
    try {
        return await DB.one(SQL.select.sight, {id});
    } catch (e) {
        throw e;
    }
}
