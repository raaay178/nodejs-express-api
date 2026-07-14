module.exports = {
    //pm2項目名稱
    name: 'dmp_ts',
    // 指定解释器預設使用node
    interpreter: './node_modules/.bin/ts-node',
    // 解释器参数 -P 表示项目路径，会自动使用项目的 tsconfig.json
//    interpreter_args: '-P ./server -r tsconfig-paths/register',
    // 指定項目路徑
    cwd: './',
    script: './src/index.ts',
    env: {
      NODE_ENV: 'development',
    },
    env_prod: {
      NODE_ENV: 'production',
    },
    //紀錄pm2 log時間
    time: true
};
