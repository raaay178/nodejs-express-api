import { Response } from 'express'

type response = {
  code: string
  content: object
}

export const setResponse = (content: object | string, code?: string): response => {
  return {
    code: code || '',
    content: typeof content === 'object' ? content : {}
  }
}

export const sendResponse = (res: Response, content: object, statusCode = 200, code = ''): Response => {
  // 2xx 狀態碼視為成功
  if (statusCode >= 200 && statusCode < 300) {
    return res.status(statusCode).json(setResponse(content, code))
  }
  // 4xx、5xx 等視為錯誤
  const payload = content && 'code' in content ? content : setResponse(content)
  return res.status(statusCode).json(payload)
}

export const paramIsEmpty = (param: string | number, allowSpace?: boolean): boolean => {
  //參數不存在
  if (param === null || param === undefined) {
    return true
  }
  ///型別不為數字且不允許空白
  if (!allowSpace && typeof param !== 'number') {
    if (!param.trim()) {
      return true
    }
  }
  return false
}

export const isNumeric = (val: string | number | boolean | object): boolean => {
  const type = typeof val
  switch (type) {
    case 'number':
      return !isNaN(Number(val))

    default:
      return false
  }
}

import { errorCode } from '@utils/errorCode/index'
export const errorRes = (func: string, code: string) => {
  if (!func || !code) {
    throw new Error('錯誤碼格式不符')
  }

  const codeStr = errorCode[func][code]
  if (!codeStr) {
    throw new Error(`errorRes 參數錯誤 : ${func}_${code} `)
  }

  return { code: `${func}_${codeStr}`, content: {} }
}

import { URL } from 'url'
export const parseURL = (targetUrl: string) => {
  const urlData = new URL(targetUrl)
  const domain = urlData.origin
  const path = urlData.pathname + urlData.search
  return { domain, path }
}

import axios, { AxiosRequestConfig } from 'axios'
import * as cheerio from 'cheerio'
type metadata = {
  title: string
  description: string
}
export const cUrlMeta = async (url: string): Promise<metadata> => {
  const axiosConfig: AxiosRequestConfig = {
    method: 'GET',
    timeout: 3000,
    baseURL: url
  }

  // 添加响应拦截器
  axios.interceptors.response.use(
    function (response) {
      // 2xx 范围内的状态码都会触发该函数。
      return response
    },
    function () {
      // 超出 2xx 范围的状态码都会触发该函数。
      //若非2xx回應exception不合適，回傳空值
      return { data: '' }
    }
  )

  const axiosRes = await axios(axiosConfig)
  const $ = cheerio.load(axiosRes.data)
  //所需DOM擷取
  const title = $('title').text()
  const description = $('meta[name=description]').attr('content') || ''

  return { title, description }
}
