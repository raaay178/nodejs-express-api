import app from './app'
import * as serverConfig from './server.config.json'
import { AppDataSource } from '@database/index'
;(async () => {
  await AppDataSource.initialize()

  app.listen(serverConfig.PORT, () => {
    console.log('Express server listening on Port ', serverConfig.PORT)
  })
})()
