import bodyParser from 'body-parser'
import cors from 'cors'
import * as dotenv from 'dotenv' // see https://github.com/motdotla/dotenv#how-do-i-use-dotenv-with-import
import express from 'express'
import session from 'express-session'
import connectRedis from 'connect-redis'
import router from './routes/router'
import * as serverConfig from './server.config.json' // 系統設定檔
import { redisClient } from '@utils/redis'
dotenv.config()
import swaggerUi from 'swagger-ui-express'
import path from 'path'

const app = express()

app.use('/static', express.static(path.join(__dirname, 'public')))
const swaggerOptions = {
  explorer: true,
  swaggerOptions: {
    urls: [
      { url: `${process.env.LOCAL_URL}/static/swagger_output.json`, name: '後台api' },
      { url: `${process.env.LOCAL_URL}/static/swagger_output_webhook.json`, name: 'webhookapi' },
    ]
  }
}
app.use('/docs', swaggerUi.serve, swaggerUi.setup(undefined, swaggerOptions))

const whitelist = [process.env.APP_URL]
const options: cors.CorsOptions = {
  allowedHeaders: serverConfig.HEADER_KEY,
  methods: 'GET,HEAD,OPTIONS,PUT,PATCH,POST,DELETE',
  origin: function (origin, callback) {
    if (whitelist.includes(origin as string)) {
      callback(null, true)
    } else {
      callback(new Error('Not allowed by CORS'))
    }
  },
  preflightContinue: true,
  credentials: true,
  exposedHeaders: ['set-cookie']
}

// redis 連線
const RedisStore = connectRedis(session)

app.use(
  session({
    store: new RedisStore({ client: redisClient }),
    secret: process.env.SESSION_SECRET as string,
    resave: false,
    saveUninitialized: false,
    cookie: {
      domain: process.env.SESSION_DOMAIN,
      maxAge: 1000 * 60 * 30
    },
    name: 'dmp_id',
    rolling: true
  })
)
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: false }))
app.use(cors(options))
app.use(router)

export default app
