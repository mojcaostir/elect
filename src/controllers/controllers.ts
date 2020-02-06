import {sight, sights} from "../database/functions";

export async function homepage(req: any, res: any) {
    try {
        const parsedData = await sights();
        res.render('index', {parsedData})
    } catch (e) {
        console.log(e)
    }
}
