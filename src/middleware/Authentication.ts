import { Request, Response, NextFunction } from 'express'
import { sendResponse } from '@utils/expressHelper'

export const isAuthentication = (req: Request, res: Response, next: NextFunction) => {
  if (req.method.toUpperCase() === 'OPTIONS') return next() // 如發送 preflight 不驗證登入
  if (req.session.userId) return next()
  sendResponse(res, {}, 401)
}
