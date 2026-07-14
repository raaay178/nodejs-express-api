import express from 'express'
import { isAuthentication } from '@middleware/Authentication'
import authenticateController from '@controllers/api/authenticateController'
import authenticateValidator from '@middleware/expressValidator/authenticateValidator'
const router = express.Router()
//登入註冊模組
router.post(
  '/register',
  authenticateValidator.registerValidate(),
  authenticateController.register
)
router.post('/login', authenticateValidator.loginValidate(), authenticateController.login)
router.post('/logout', authenticateController.logout)
router.get('/user', isAuthentication, authenticateController.getUserInfo)
router.put(
  '/user',
  isAuthentication,
  authenticateValidator.editUserInfoValidate(),
  authenticateController.editUserInfo
)
router.put(
  '/user/password',
  isAuthentication,
  authenticateValidator.editUserPasswordValidate(),
  authenticateController.editUserPassword
)


// order 模組
import order from './order'
router.use('/order', isAuthentication, order)

export default router
