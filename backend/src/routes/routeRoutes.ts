import { Router } from 'express'
import * as routeController from '../controllers/routeController'

const router = Router()

// GET /api/routes - 获取所有线路
router.get('/', routeController.getAllRoutes)

// GET /api/routes/search - 搜索线路
router.get('/search', routeController.searchRoutes)

// GET /api/routes/:id - 获取单条线路详情
router.get('/:id', routeController.getRouteById)

// POST /api/routes - 创建新线路
router.post('/', routeController.createRoute)

// PUT /api/routes/:id - 更新线路
router.put('/:id', routeController.updateRoute)

// DELETE /api/routes/:id - 删除线路
router.delete('/:id', routeController.deleteRoute)

export default router
