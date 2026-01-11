import { Router } from 'express'
import * as stopController from '../controllers/stopController'

const router = Router()

// GET /api/stops - 获取所有站点
router.get('/', stopController.getAllStops)

// GET /api/stops/:id - 获取单个站点详情
router.get('/:id', stopController.getStopById)

// GET /api/stops/:id/routes - 获取途经某站点的所有线路
router.get('/:id/routes', stopController.getRoutesByStop)

// POST /api/stops - 创建新站点
router.post('/', stopController.createStop)

// PUT /api/stops/:id - 更新站点
router.put('/:id', stopController.updateStop)

// DELETE /api/stops/:id - 删除站点
router.delete('/:id', stopController.deleteStop)

export default router
