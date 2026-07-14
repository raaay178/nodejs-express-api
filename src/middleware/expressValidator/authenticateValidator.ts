import { validateBase } from './index'
import { errorRes } from '@utils/expressHelper'
import { body } from 'express-validator'

export default {
  loginValidate() {
    return validateBase([
      body('email', errorRes('global', 'paramsWrong')).notEmpty().isString().isEmail(),

      body('password', errorRes('global', 'paramsWrong')).notEmpty().isString()
    ])
  },
  registerValidate() {
    return validateBase([
      body('userName', errorRes('global', 'paramsWrong')).notEmpty().isString(),

      body('email', errorRes('global', 'paramsWrong'))
        .notEmpty()
        .isString()
        .isEmail()
        .withMessage(errorRes('authenticate', 'emailFormat')),

      body('password', errorRes('global', 'paramsWrong'))
        .notEmpty()
        .isString()
        .custom(value => {
          // 密碼至少包含一個英文和數字
          const regexp = /^(?=.*[a-zA-z])(?=.*\d)[a-zA-Z\d]{8,}$/
          if (!regexp.test(value)) throw new Error()
          return true
        })
        .withMessage(errorRes('authenticate', 'passwordFormat')),

      body('isAgree', errorRes('global', 'paramsWrong')).notEmpty().isBoolean({}),

      body('checkPassword', errorRes('global', 'paramsWrong'))
        .notEmpty()
        .isString()
        .custom((value, { req }) => {
          if (value !== req.body.password) throw new Error()
          return true
        })
        .withMessage(errorRes('authenticate', 'checkPwdAndPwdNotSame'))
    ])
  },
  editUserInfoValidate() {
    return validateBase([
      body('userName', errorRes('global', 'paramsWrong')).notEmpty().isString(),
      body('timeZone', errorRes('global', 'paramsWrong')).exists().isString(),
      body('lang', errorRes('global', 'paramsWrong')).exists().isString()
    ])
  },
  editUserPasswordValidate() {
    return validateBase([
      body('oldPassword', errorRes('global', 'paramsWrong')).notEmpty().isString(),

      body('newPassword', errorRes('global', 'paramsWrong'))
        .notEmpty()
        .isString()
        .custom(value => {
          // 密碼至少包含一個英文和數字
          const regexp = /^(?=.*[a-zA-z])(?=.*\d)[a-zA-Z\d]{8,}$/
          if (!regexp.test(value)) throw new Error()
          return true
        })
        .withMessage(errorRes('authenticate', 'passwordFormat')),

      body('checkPassword', errorRes('global', 'paramsWrong'))
        .notEmpty()
        .isString()
        .custom((value, { req }) => {
          if (value !== req.body.newPassword) throw new Error()
          return true
        })
        .withMessage(errorRes('authenticate', 'checkPwdAndPwdNotSame'))
    ])
  }
}
