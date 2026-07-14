set -e

git checkout release

# 登入 aws
aws ecr get-login-password --region ap-northeast-1 | docker login --username AWS --password-stdin 603334439376.dkr.ecr.ap-northeast-1.amazonaws.com

# docker 打包 image
docker build --platform=linux/amd64 -t dmp_ts_api:release .

# tag
docker tag dmp_ts_api:release 603334439376.dkr.ecr.ap-northeast-1.amazonaws.com/dmp_ts_api:release

# 推上 aws
docker push 603334439376.dkr.ecr.ap-northeast-1.amazonaws.com/dmp_ts_api:release