import { Router } from "express";
import { verifyToken } from "../middleware/jwt.js";
import {getAllWallets,createNewWallets,updateWallet} from '../controller/walletController.js'
const router = Router();

router.get('/',verifyToken,getAllWallets),
router.post('/',verifyToken,createNewWallets),
router.put('/:id',verifyToken,updateWallet)

export default router


/**
 * @swagger
 * /api/wallets:
 *   get:
 *     summary: Bar bolan gapjylaklar barada maglumatlar görmek üçin
 *     responses:
 *       '200':
 *         description: Hemme gapjyklar çekildi
 *   post:
 *     summary: Täze gapjyk goşmak üçin
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: stipendiýa
 *               balance:
 *                 type: number
 *                 example: 1460
 *     responses:
 *       '200':
 *         description: Täze gapjyk döredildi
 *
 * /api/wallets/{id}:
 *   put:
 *     summary: Gapjygyň balansyny üýtgetmek üçin
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               balance:
 *                 type: number
 *                 example: 2000
 *     responses:
 *       '200':
 *         description: Gapjyk üýtgedildi!
 */


