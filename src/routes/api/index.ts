import express from 'express'

const router = express.Router()

//登入註冊模組
import base from './base'
router.use(
  // #swagger.tags = ['登入註冊模組']
  base
)

//短網址模組
import order from './order'
router.use(
  // #swagger.tags = ['訂單模組']
  '/order',
  order
)

export default router
