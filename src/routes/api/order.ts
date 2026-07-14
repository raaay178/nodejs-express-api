import express from 'express'
import { isAuthentication } from '@middleware/Authentication'
import orderController from '@controllers/api/orderController'
import orderValidator from '@middleware/expressValidator/orderValidator'

const router = express.Router()
// 需驗證登入
router.use(isAuthentication)

router.post('/', orderValidator.createOrderValidate(), orderController.createOrder)
router.get('/', orderController.listOrders)
router.get('/:orderId', orderValidator.getOrderValidate(), orderController.getOrder)
router.put('/:orderId', orderValidator.updateOrderValidate(), orderController.updateOrder)
router.delete('/:orderId', orderValidator.deleteOrderValidate(), orderController.deleteOrder)

export default router
