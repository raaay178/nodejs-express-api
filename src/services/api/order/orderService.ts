import { OrderRepo } from '@database/EntityRepository'
import { errorRes } from '@utils/expressHelper'

export default {
  async createOrder(payload: { creator: string; price: number; product: string; total: number }) {
    const newOrder = await OrderRepo.save(payload)
    return { ...newOrder, id: Number(newOrder.id) }
  },

  async getOrder(orderId: number) {
    const order = await OrderRepo.findOne({ where: { id: orderId } })
    if (!order) {
      throw new Error(errorRes('global', 'notFound').code)
    }
    return { ...order, id: Number(order.id) }
  },

  async listOrders() {
    const list = await OrderRepo.find({ order: { id: 'DESC' } })
    return list.map(it => ({ ...it, id: Number(it.id) }))
  },

  async updateOrder(orderId: number, payload: { creator?: string; price?: number; product?: string; total?: number }) {
    const result = await OrderRepo.update({ id: orderId }, payload)
    if (result.affected === 0) {
      throw new Error(errorRes('global', 'notFound').code)
    }
    return {}
  },

  async deleteOrder(orderId: number) {
    const result = await OrderRepo.delete({ id: orderId })
    if (result.affected === 0) {
      throw new Error(errorRes('global', 'notFound').code)
    }
    return {}
  }
}
