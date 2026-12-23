### Docker 容器操作
```bash
# -d 是 run 命令的参数，表示：后台运行容器，并返回容器 ID；
# 1. 启动容器 可不加 -d
docker compose up -d

# 2. 移除容器
docker compose down

# 3. 修改配置后需先移除容器，然后重启
docker compose down
docker compose up -d
#or
docker compose down && docker compose up -d

# 4. 重启容器
docker restart [服务名]

# 5.查看所有容器
docker ps -a
```