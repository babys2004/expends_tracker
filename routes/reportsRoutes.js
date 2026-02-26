import { Router } from "express";
import { verifyToken } from "../middleware/jwt.js";
import {getSummaryAll , getMonthly , getTop , getCategories} from "../controller/reportsController.js"
const router = Router()
router.use(verifyToken)
router.get('/summary',verifyToken,getSummaryAll)
router.get('/monthly',verifyToken,getMonthly)
router.get('/top',verifyToken,getTop)
router.get('/category',verifyToken,getCategories)

export default router

/**
 * @swagger
 * /api/reports/summary:
 *  get:
 *    summary: Her kategoriya edilen obsy cykdayjylar cykaryp beryar
 *    responses:
 *      '200':
 *        description: Hemme kategoriyalar we olara edilen cykdayjylar
 * 
 * /api/reports/monthly:
 *  get:
 *    summary: Her ayda edilen cykdayjylary degisli ayy boyunca beryar
 *    parameters:
 *      - in: query
 *        name: yearMonth
 *        schema:
 *         type: string
 *         description: bir ayyn cykdayjysyny gormek ucin
 *    responses:
 *      '200':
 *        description: Her ayda edilen cykdayjylar
 * 
 * /api/reports/top:
 *  get:
 *    summary: Kategoriyanyn ahli gornusleri
 *    responses:
 *      '200':
 *        description: Kategoriyanyn ahli gornusleri
 * 
 * /api/reports/category:
 *  get:
 *    summary: In kop cykdayjy edilen iki kategoriyany gorkezyar
 *    responses:
 *      '200':
 *        description: In kop cykdayjy edilen iki kategoriya
 */