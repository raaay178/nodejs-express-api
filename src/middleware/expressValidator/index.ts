import { Request, Response, NextFunction } from 'express'
import { validationResult, ValidationChain } from 'express-validator'

// 如遇到錯誤即停止執行
export const validateBase = (validations: ValidationChain[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    for (const validation of validations) {
      const result = await validation.run(req)
      if (!result.isEmpty()) break
    }

    const errors = validationResult(req)
    if (errors.isEmpty()) {
      return next()
    }
    return res.status(400).json({ ...errors.array({ onlyFirstError: true })[0].msg })
  }
}
