
import express from 'express'
import cors from 'cors'
import userRoutes from './routes/userRoutes.js'
import expensesRoutes from './routes/expensesRoutes.js'
import reportsRoutes from './routes/reportsRoutes.js'
import walletsRoutes from './routes/walletsRoutes.js'
import downloadRoutes from "./routes/downloadRoutes.js"
import { swaggerDoc } from './swagger.js'
import swaggerUI from "swagger-ui-express"

  
  const app = express()
  
  
  app.use(express.json())
  app.use(cors({
    origin:"http://localhost:3000"
  }))
 
  app.use('/api/auth', userRoutes)
  app.use('/api/download',downloadRoutes)
  app.use('/api/expenses',expensesRoutes)
  app.use('/api/reports',reportsRoutes)
  app.use('/api/wallets',walletsRoutes)
  app.use('/api/api-doc',swaggerUI.serve,swaggerUI.setup(swaggerDoc))
  export default app
