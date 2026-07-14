import express from 'express'
const router = express.Router()

import sso from './sso'
router.use(  // #swagger.tags = ['短網址模組']
    '/sso',
    sso)

export default router
