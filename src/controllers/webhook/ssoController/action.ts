import { Request, Response, NextFunction } from 'express'
import { sendResponse, errorRes } from '@utils/expressHelper'

export default async (req: Request, res: Response, next: NextFunction) => {
  /*
    #swagger.summary = 'webhook 範例'
    #swagger.description = 'example'
    #swagger.requestBody = {
      required: true,
      schema: {
        type: 'object',
        required: ['name'],
        properties:{
          name:{
            type: 'string',
            example: 'name',
            description: '活動名稱'
          }
        }
      }
    }
    #swagger.responses[200] = {
      schema: {
        "code": "",
        "content": {
          id: 85,
        }
      }
    }
  */

  // 這邊要做webhook安全檢查，先跳過。之後有空再做
  // //webhook的簽章驗證，驗證通過才繼續下面的資料更新
  // if (ssoSignature !== webhookSignature) {
  //   return sendResponse(res, 403)
  // }

  // do something with the data from the webhook
  async function action() {
    try {
      return sendResponse(res, { msg: 'received sso webhook data' })
    } catch (error) {
      next(error)
    }
  }

  action()
}
