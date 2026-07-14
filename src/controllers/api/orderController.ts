import { Request, Response, NextFunction } from 'express'
import { sendResponse } from '@utils/expressHelper'
import orderService from '@services/api/order/orderService'

export default {
  async createOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await orderService.createOrder(req.body)
      return sendResponse(res, data)
    } catch (err) {
      next(err)
    }
  },

  async getOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const orderId = Number(req.params.orderId)
      const data = await orderService.getOrder(orderId)
      return sendResponse(res, data)
    } catch (err) {
      next(err)
    }
  },

  async listOrders(req: Request, res: Response, next: NextFunction) {
    try {
      const data = await orderService.listOrders()
      return sendResponse(res, data)
    } catch (err) {
      next(err)
    }
  },

  async updateOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const orderId = Number(req.params.orderId)
      const data = await orderService.updateOrder(orderId, req.body)
      return sendResponse(res, data)
    } catch (err) {
      next(err)
    }
  },

  async deleteOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const orderId = Number(req.params.orderId)
      const data = await orderService.deleteOrder(orderId)
      return sendResponse(res, data)
    } catch (err) {
      next(err)
    }
  }
}
