import express from 'express'
const router = express.Router()

import webhook from './webhook/index'
router.use('/webhook', webhook)

export default router
