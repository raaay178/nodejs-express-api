import * as dotenv from 'dotenv' // see https://github.com/motdotla/dotenv#how-do-i-use-dotenv-with-import
dotenv.config()
import swaggerAutogen from 'swagger-autogen'

const outputFile = './public/swagger_output_webhook.json' // 輸出的文件名稱
const endpointsFiles = ['./routes/webhook.ts'] // 要指向的 API，通常使用 Express 直接指向到 app.js 就可以
const option = {
  openapi: '3.0.0',
  autoQuery: false,
  autoBody: false,
  autoHeaders: false
}

const doc = {
  servers: [
    {
      url: process.env.LOCAL_URL,
      description: 'local server'
    }
  ],
  definitions: {
    // Response200: {
    //   code: '',
    //   content: {}
    // },
    // Response400: {
    //   code: '',
    //   content: {
    //     errorMsg: '<errorMsg>'
    //   }
    // }
  },
  components: {
    '@schemas': {
      Response200: {
        type: 'object',
        properties: {
          code: {
            type: 'string',
            example: '',
            description: '錯誤代碼'
          },
          content: {
            type: 'object',
            description: '回傳的物件'
          }
        }
      },
      Response400: {
        type: 'object',
        properties: {
          code: {
            type: 'string',
            example: '錯誤代碼',
            description: '錯誤代碼'
          },
          content: {
            type: 'object',
            properties: {
              errorMsg: {
                type: 'string',
                description: '錯誤訊息，若同時有多條訊息會帶換行符號'
              }
            }
          }
        }
      },
      Response500: {
        type: 'string',
        description: 'exception errorMsg'
      }
    }
  }
}
export default swaggerAutogen(option)(outputFile, endpointsFiles, doc) // swaggerAutogen 的方法
