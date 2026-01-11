import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import compression from 'compression'
import dotenv from 'dotenv'
import routes from './routes'
import { errorHandler } from './middleware/errorHandler'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001
const API_PREFIX = process.env.API_PREFIX || '/api'

// Middleware
app.use(helmet())
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
}))
app.use(compression())
app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Health check
app.get('/health', (req, res) => {
  void req
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// API Routes
app.use(API_PREFIX, routes)

// Error handling
app.use(errorHandler)

// 404 handler
app.use((req, res) => {
    void req
  res.status(404).json({
    success: false,
    message: 'Route not found',
  })
})

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`)
  console.log(`📍 API available at http://localhost:${PORT}${API_PREFIX}`)
})

export default app
