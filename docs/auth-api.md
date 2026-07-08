# 认证登录接口

> 基础路径：`/api/auth`
>
> 认证机制：Sa-Token（UUID Token），通过 `Authorization` 头传递。

---

## API 登录（推荐）

无需图形验证码和 RSA 加密，适用于 API 客户端、脚本、CLI 工具。

```
POST /api/auth/api-login
Content-Type: application/json

{
  "username": "admin",
  "password": "123456"
}
```

**响应：**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "token": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "userId": 1,
    "username": "admin"
  }
}
```

**使用 Token：**

```
Authorization: Bearer a1b2c3d4-e5f6-7890-abcd-ef1234567890
```

**错误响应：**

| code | message | 原因 |
|------|---------|------|
| 400 | 用户名或密码错误 | 用户名不存在或密码不匹配 |
| 400 | 账号已禁用，请联系管理员 | 用户状态为禁用 |

---

## 开发临时令牌

仅在 `spring.profiles.active=dev` 时可用，自动以用户 ID=1 登录，无需任何参数。

```
POST /api/auth/dev-token
```

**响应：**

```json
{
  "code": 200,
  "data": {
    "token": "dev-token-uuid"
  }
}
```

**限制：** 非 dev 环境返回 `403 仅开发环境可用`。

---

## 退出登录

```
POST /api/auth/logout
Authorization: Bearer {token}
```

**响应：** `{ "code": 200 }`

---

## 获取当前用户信息

```
GET /api/auth/user-info
Authorization: Bearer {token}
```

**响应：** `R<UserInfo>`（含用户信息、角色、权限列表）

---

## 典型使用流程

```bash
# 1. 登录获取 Token
TOKEN=$(curl -s -X POST http://localhost:8080/api/auth/api-login \
  -H 'Content-Type: application/json' \
  -d '{"username":"admin","password":"123456"}' \
  | jq -r '.data.token')

# 2. 携带 Token 调用业务接口
curl http://localhost:8080/api/admin/sites/all \
  -H "Authorization: Bearer $TOKEN"

# 3. 登出
curl -X POST http://localhost:8080/api/auth/logout \
  -H "Authorization: Bearer $TOKEN"
```

---

## Token 说明

| 配置项 | 值 |
|--------|-----|
| Token 名称 | `Authorization` |
| Token 前缀 | `Bearer` |
| Token 样式 | UUID |
| 有效期 | 24 小时（86400 秒） |
| 并发登录 | 允许 |
