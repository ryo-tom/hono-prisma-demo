# hono-prisma-demo
Hono + Prisma + PostgreSQLのデモ

## Prerequisites

Bun v1.3
Prisma v7


## Developer Guide

### Docker

```bash
# 起動
docker compose up -d

# 停止
docker compose down

# ログ確認
docker logs hono_prisma_demo
```

### PostgreSQL接続確認

```bash
# CLIで接続
docker exec -it hono_prisma_demo psql -U postgres -d hono_prisma_demo

# よく使うpsqlコマンド
\l          # データベース一覧
\dt         # テーブル一覧
\d <table>  # テーブル定義確認
\q          # 終了
```

### Prisma

```bash
# マイグレーション実行
bunx prisma migrate dev --name <migration_name>

# Prisma Studio（GUIでDBを確認・編集）起動
bunx prisma studio

# クライアント再生成
bunx prisma generate
```


## 参考

## Prisma

PostgreSQL
<https://www.prisma.io/docs/prisma-orm/quickstart/postgresql>


Introduction to Prisma Client
<https://www.prisma.io/docs/orm/prisma-client/setup-and-configuration/introduction>


