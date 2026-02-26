import { Router } from "express";
import { verifyToken } from "../middleware/jwt.js";
import {getExpenses , postExpenses , putExpenses , deleteExpenses} from "../controller/expensesController.js"
const router = Router()
router.get('/',verifyToken,getExpenses)
router.post('/',verifyToken,postExpenses)
router.put('/:id',verifyToken,putExpenses)
router.delete('/:id',verifyToken,deleteExpenses)

export default router

/**
 * @swagger
 * /api/expenses:
 *   get:
 *     summary: Hemme çykdajylary görmek üçin
 *     parameters:
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *         description: Haýsy günden soňky çykdajylary görmek isleýäniň
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *         description: Haýsy güne çenli çykdajylary görmek isleýäniň
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Belli bir kategoriýa boýunça çykdajylary görmek isleýäniň
 *       - in: query
 *         name: wallet
 *         schema:
 *           type: string
 *         description: Belli bir gapjyk boýunça çykdajylary görmek isleýäniň
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Çykdajylary gözlejek bolsaň
 *       - in: query
 *         name: min
 *         schema:
 *           type: number
 *         description: Min manatdan ýokary çykdajylary görmek isleýäniň
 *       - in: query
 *         name: max
 *         schema:
 *           type: number
 *         description: Max manatdan aşaky çykdajylary görmek isleýäniň
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *           enum: [price,date]
 *         description: Çykdajylary haýsydyr bir häsiýet boýunça tertiplemek üçin (eger order berilmese ASC görnüşde tertipleýär)
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           enum: [asc, desc]
 *         description: Tertibiň görnüşi - asc (azdan köpe) ýa-da desc (köpden aza). (eger sort berilmese, date boýunça sort edýär)
 *     responses:
 *       '200':
 *         description: Hemme netijeler
 *
 *   post:
 *     summary: Täze çykdajy goşmak üçin
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               description:
 *                 type: string
 *                 example: somsa
 *                 description: Eden çykdajyň barada takyk maglumat
 *               category:
 *                 type: string
 *                 example: nahar
 *                 description: Eden çykdajyň kategoriýasy
 *               price:
 *                 type: number
 *                 example: 25
 *                 description: Eden çykdajyň mukdary
 *               pay_type:
 *                 type: string
 *                 example: nagt
 *                 description: Töleg eden gapjygyň
 *     responses:
 *       '200':
 *         description: Täze çykdajy döredildi
 *
 * /api/expenses/{id}:
 *   put:
 *     summary: Belli bir çykdajynyň käbir parametrini üýtgetmek üçin (gapjygy üýtgedip bolonok)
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
 *               description:
 *                 type: string
 *                 example: fitci
 *               category:
 *                 type: string
 *                 example: nahar
 *               price:
 *                 type: number
 *                 example: 30
 *     responses:
 *       '200':
 *         description: Çykdajy üýtgedildi!
 *
 *   delete:
 *     summary: Belli bir çykdajyny öçürmek üçin
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       '200':
 *         description: Çykdajy öçürildi!
 */
