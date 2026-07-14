FROM node:16.18 as builder
# Create app directory
WORKDIR /api

# Installing dependencies
COPY package*.json ./
RUN npm install

# Copying source files
COPY ./src ./src
COPY ./tsconfig.json .

# Building app
RUN npm run build

#建立新的image環境
FROM node:16.18

WORKDIR /api

#搬移編譯後檔案
COPY --from=builder /api/build ./build
COPY --from=builder /api/node_modules ./node_modules

#設定容器內輸出port
EXPOSE 3000

#使用npm啟動app
CMD ["node", "build/index.js"]
