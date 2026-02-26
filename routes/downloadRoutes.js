import { Router } from "express";
import { verifyToken } from "../middleware/jwt.js";
import {getData} from '../controller/downloadController.js'

const router = Router()

router.get('/',verifyToken,getData)
export default router

/**
 * @swagger
 * /api/download:
 *  get:
 *    summary: Hemme expense-lerin we wallet-lerin barada cvs formatda maglumat ugradyar 
 *    responses:
 *      '200':
 *        description: Hemme maglumatlar ugradyldy 
 * 
 */