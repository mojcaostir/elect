import {DB} from "../DB";
import SQL from "../sql";

interface IStranka {
    stranka_id: number;
    ime: string;
    kratica: string;
    opis: string;
}

export async function stranka(): Promise<IStranka[]> {
    try {
        return await DB.any(SQL.select.stranka);
    } catch (e) {
        throw e;
    }
}
