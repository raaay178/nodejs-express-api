import express from 'express'
import orderController from '@controllers/api/orderController'
import orderValidator from '@middleware/expressValidator/orderValidator'

const router = express.Router()

router.post('/', orderValidator.createOrderValidate(), orderController.createOrder)
router.get('/', orderController.listOrders)
router.get('/:orderId', orderValidator.getOrderValidate(), orderController.getOrder)
router.put('/:orderId', orderValidator.updateOrderValidate(), orderController.updateOrder)
router.delete('/:orderId', orderValidator.deleteOrderValidate(), orderController.deleteOrder)

export default router
