import { validateBase } from './index'
import { errorRes } from '@utils/expressHelper'
import { body, param } from 'express-validator'

export default {
  createOrderValidate() {
    return validateBase([
      body('creator', errorRes('global', 'paramsWrong')).notEmpty().isString(),
      body('price', errorRes('global', 'paramsWrong')).notEmpty().isFloat({ min: 0 }),
      body('product', errorRes('global', 'paramsWrong')).notEmpty().isString(),
      body('total', errorRes('global', 'paramsWrong')).notEmpty().isFloat({ min: 0 })
    ])
  },

  updateOrderValidate() {
    return validateBase([
      param('orderId', errorRes('global', 'pathError')).notEmpty().isInt().toInt(),
      body('creator', errorRes('global', 'paramsWrong')).optional().isString(),
      body('price', errorRes('global', 'paramsWrong')).optional().isFloat({ min: 0 }),
      body('product', errorRes('global', 'paramsWrong')).optional().isString(),
      body('total', errorRes('global', 'paramsWrong')).optional().isFloat({ min: 0 })
    ])
  },

  getOrderValidate() {
    return validateBase([
      param('orderId', errorRes('global', 'pathError')).notEmpty().isInt().toInt()
    ])
  },

  deleteOrderValidate() {
    return validateBase([
      param('orderId', errorRes('global', 'pathError')).notEmpty().isInt().toInt()
    ])
  }
}
