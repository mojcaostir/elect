import {Router} from 'express';
import {homepage} from "../controllers/controllers";
const router = Router();

router.get('/', homepage);

export default router;
