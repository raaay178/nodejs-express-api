import { Request, Response, NextFunction } from 'express'
// eslint-disable-next-line @typescript-eslint/no-var-requires
import bcrypt from 'bcryptjs'
import { sendResponse, errorRes } from '@utils/expressHelper'
import { UserInterface } from '@database/entity/user'
import { UserRepo } from '@database/EntityRepository'
import { getMailContent, sendMail } from '@services/sendMail'
import dayjs from 'dayjs'

export default {
  async login(req: Request, res: Response, next: NextFunction) {
    type reqAttr = { email: string; password: string }
    const { email, password }: reqAttr = req.body
    try {
      // 驗證是否有該使用者帳號
      const userData = await UserRepo.findOne({ where: { email } })
      if (!userData) {
        return sendResponse(res, errorRes('authenticate', 'usernameNotExist'), 400)
      }
      //帳號未啟用
      if (userData.enable === 0) {
        //發送通知信
        return sendResponse(res, errorRes('authenticate', 'userIsNotEnable'), 403)
      }

      // 驗證密碼
      const comparePassword = await bcrypt.compare(password, userData.password)
      if (!comparePassword) {
        return sendResponse(res, errorRes('authenticate', 'passwordWrong'), 400)
      }

      // 存入 session，將 user 資料去除密碼回傳
      req.session.userId = userData.id
      req.session.orgId = userData.orgId

      const resUserData: Partial<UserInterface> = {
        ...userData
      }
      delete resUserData.password
      sendResponse(res, resUserData)
    } catch (err) {
      next(err)
    }
  },
  async register(req: Request, res: Response, next: NextFunction) {
    type reqAttr = {
      password: string
      checkPassword: string
      email: string
      userName: string
      orgId: number
      isAgree: boolean
    }
    const { password, email, userName, orgId = 1 }: reqAttr = req.body

    const checkExist = await UserRepo.findOne({
      where: { email }
    })
    if (checkExist) {
      return sendResponse(res, errorRes('authenticate', 'userExist'), 400)
    }

    const hash = await bcrypt.hash(password, 10)
    try {
      const userData = await UserRepo.save({
        userName: userName,
        password: hash,
        email,
        orgId,
        enable: 0 //預設啟用
      })

      //發送通知信
      const hashToken = await bcrypt.hash(`${userData.id}${userData.createTime}`, 10)
      const sendMailOption = getMailContent('register', {
        id: userData.id,
        userName: userData.userName,
        email: userData.email,
        hashToken
      })
      sendMail(sendMailOption)

      sendResponse(res, userData)
    } catch (error) {
      next(error)
    }
  },
  async logout(req: Request, res: Response) {
    req.session.destroy(err => {
      if (err) {
        return sendResponse(res, errorRes('authenticate', 'logoutFail'), 400)
      }
      return sendResponse(res, {})
    })
  },
  async getUserInfo(req: Request, res: Response, next: NextFunction) {
    const userId = req.session.userId
    try {
      const userInfo = await UserRepo.findOne({
        where: [{ id: userId, enable: 1 }]
      })

      if (!userInfo) {
        return sendResponse(res, errorRes('global', 'notFound'), 404)
      }

      const resUserData: Partial<UserInterface> = {
        ...userInfo
      }
      delete resUserData.password
      return sendResponse(res, resUserData || {})
    } catch (error) {
      next(error)
    }
  },
  async editUserInfo(req: Request, res: Response, next: NextFunction) {
    const userId = req.session.userId
    type ReqAttr = {
      userName: string
    }
    const { userName }: ReqAttr = req.body
    try {
      await UserRepo.update(
        { id: userId },
        {
          userName
        }
      )
      return sendResponse(res, {})
    } catch (error) {
      next(error)
    }
  },
  async editUserPassword(req: Request, res: Response, next: NextFunction) {
    const userId = req.session.userId
    type ReqAttr = {
      oldPassword: string
      newPassword: string
      checkPassword: string
    }
    const { oldPassword, newPassword }: ReqAttr = req.body
    try {
      // 驗證是否有該使用者帳號
      const userInfo = await UserRepo.findOne({ where: { id: userId, enable: 1 } })
      if (!userInfo) {
        return sendResponse(res, errorRes('authenticate', 'usernameNotExist'), 400)
      }

      // 驗證密碼
      const comparePassword = await bcrypt.compare(oldPassword, userInfo.password)
      if (!comparePassword) {
        return sendResponse(res, errorRes('authenticate', 'passwordWrong'), 400)
      }

      const hash = await bcrypt.hash(newPassword, 10)
      await UserRepo.update({ id: userId }, { password: hash })

      return sendResponse(res, {})
    } catch (error) {
      next(error)
    }
  }
}
