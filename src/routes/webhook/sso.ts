import express from 'express'
import action from '@controllers/webhook/ssoController/action'

const router = express.Router()

// sso webhook 資料更新
router.post('/', action)

export default router
