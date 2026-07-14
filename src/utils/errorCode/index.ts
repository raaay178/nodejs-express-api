import authenticateError from './authenticateError'
import orderError from './orderError'

const code: { [index: string]: { [index: string]: string } } = {
  global: {
    paramsWrong: 'paramsWrong', // 參數錯誤
    pathError: 'pathError', // 路徑錯誤
    notFound: 'notFound', //找不到資料
    permissionDeny: 'permissionDeny' //沒有權限
  },
  authenticate: { ...authenticateError },
  order: { ...orderError }
}
export const errorCode = Object.freeze(code)
