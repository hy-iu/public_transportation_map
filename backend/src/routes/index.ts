import { Router } from 'express'
import routeRoutes from './routeRoutes'
import stopRoutes from './stopRoutes'

const router = Router()

router.use('/routes', routeRoutes)
router.use('/stops', stopRoutes)

export default router
