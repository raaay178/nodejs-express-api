import express from 'express'
const router = express.Router()

import api from './api'
import webhook from './webhook'

router.use(api)
router.use(webhook)

export default router
