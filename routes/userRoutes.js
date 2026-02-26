import { Router } from "express";
import {login,register} from "../controller/usersController.js";
const router = Router();

router.post('/register',register)

router.post('/login',login)

export default router
/**
 * @swagger
  * /api/auth/register:
  *  post:
  *    summary: register
  *    security: []
  *    requestBody:
  *      required: true
  *      content:
  *        application/json:
  *          schema:
  *            type: object
  *            properties:
  *              username:
  *                type: string
  *                example:  babys
  *              password:
  *                type: string
  *                example:  babys@2004
  *    responses:
  *      '200':
  *        description: taze akkaunt doredildi
  * 
  * /api/auth/login:
  *  post:
  *    summary: login
  *    security: []
  *    requestBody:
  *      required: true
  *      content:
  *        application/json:
  *          schema:
  *            type: object
  *            properties:
  *              username:
  *                type: string
  *                example:  babys
  *              password:
  *                type: string
  *                example:  babys@2004
  *    responses:
  *      '200':
  *        description: ok! 
  */