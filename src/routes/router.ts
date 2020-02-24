import {Router} from 'express';
import {index, sendMail, thankYou} from "../controllers/controllers";
const router = Router();

router.get('/', index);
router.post('/', sendMail);
router.get('/thankYou', thankYou);

export default router;
