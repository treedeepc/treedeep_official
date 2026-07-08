# CMS Public API Reference

> Base URL: `/api/public/cms`
> Authentication: None required (unless noted)
> Response format: `{ code: 200, msg: "ok", data: ... }`
> Rate limit: Comments and messages are rate-limited to 1 request per IP per 60 seconds (HTTP 429 on exceeded)

---

## Content Types

### GET /api/public/cms/content-types

List all enabled content types.

**Response:** `List<ContentTypeDTO>`

```json
{
  "code": 200,
  "data": [
    {
      "id": 1,
      "name": "文章",
      "code": "article",
      "description": "通用文章/资讯类型",
      "icon": "i-ri:article-line",
      "hasCategory": true,
      "hasTag": true,
      "sortOrder": 10,
      "status": true
    }
  ]
}
```

---

## Settings

### GET /api/public/cms/settings

Get public system settings. Only returns settings whose key starts with `cms_`. Sensitive settings (passwords, API keys, etc.) do not use this prefix and are not exposed.

**Response:** `List<PublicSetting>`

```json
{
  "code": 200,
  "data": [
    {
      "key": "cms_site_name",
      "name": "Site Name",
      "value": "{\"name\":\"My Website\"}"
    },
    {
      "key": "cms_footer",
      "name": "Footer Config",
      "value": "{\"text\":\"©2026\",\"links\":[]}"
    }
  ]
}
```

**Usage:** Add settings in the admin panel with keys prefixed `cms_` to expose them to the public frontend website.

### GET /api/public/cms/language

Get supported languages configured in the system. Reads from the `cms_language` setting (JSON array).

**Response:** `List<LangSetting>`

```json
{
  "code": 200,
  "data": [
    { "key": "zh-cn", "label": "简体中文" },
    { "key": "en", "label": "English" },
    { "key": "zh-tw", "label": "繁體中文" }
  ]
}
```

---

## Contents

### GET /api/public/cms/contents

List published content summaries (no body text).

| Param | Type | Required | Description |
|-------|------|----------|-------------|
| contentTypeId | Long | No | Filter by content type ID |
| categoryId | Long | No | Filter by category ID |
| tagId | Long | No | Filter by tag ID |
| page | int | No | Page number (default: 1) |
| size | int | No | Page size (default: 20) |

**Response:** `PageResult<ContentSummaryDTO>`

```json
{
  "code": 200,
  "data": {
    "page": 1,
    "size": 20,
    "total": 50,
    "items": [
      {
        "id": 1,
        "contentTypeId": 1,
        "contentTypeName": "文章",
        "title": "How to Choose Industrial Sensors",
        "slug": "how-to-choose-industrial-sensors",
        "summary": "A comprehensive guide...",
        "coverImage": "https://example.com/cover.jpg",
        "accessType": "FREE",
        "authorName": "Admin",
        "status": "PUBLISHED",
        "publishedAt": "2026-07-08T10:00:00",
        "viewCount": 42,
        "isTop": false,
        "isRecommend": true,
        "seoTitle": "Industrial Sensor Guide",
        "seoDescription": "Learn how to choose...",
        "categories": [{"id": 1, "name": "Technical Articles", "slug": "tech"}],
        "tags": [{"id": 1, "name": "sensor", "slug": "sensor", "color": "#409EFF", "type": "article"}]
      }
    ]
  }
}
```

### GET /api/public/cms/contents/{slug}

Get full content detail by URL slug. **Auto-increments view count.**

**Access control:** If `accessType` is not `FREE`, the response includes `hasAccess`, `ctaType`, and `ctaMessage`. When `hasAccess` is false, `contentBody` is null and `teaserContent` is returned instead.

**Response:** `ContentDTO`

```json
{
  "code": 200,
  "data": {
    "id": 1,
    "contentTypeId": 1,
    "contentTypeName": "文章",
    "title": "How to Choose Industrial Sensors",
    "slug": "how-to-choose-industrial-sensors",
    "summary": "A comprehensive guide...",
    "coverImage": "https://example.com/cover.jpg",
    "imageGallery": "[{\"url\":\"https://...\",\"alt\":\"diagram\"}]",
    "accessType": "PAYMENT",
    "teaserContent": "This is the preview text...",
    "price": 9.90,
    "authorUserId": 42,
    "vipLevel": 0,
    "contentTextType": "rich",
    "contentBody": "<p>Full HTML content...</p>",
    "customData": "{\"spec\":\"10x20cm\",\"weight\":\"5kg\"}",
    "authorId": 42,
    "authorName": "Admin",
    "status": "PUBLISHED",
    "publishedAt": "2026-07-08T10:00:00",
    "viewCount": 42,
    "isTop": false,
    "isRecommend": true,
    "seoTitle": "Industrial Sensor Guide",
    "seoDescription": "Learn how to choose...",
    "seoKeywords": "sensor, industrial, guide",
    "structuredData": "[{\"@type\":\"Article\",\"headline\":\"...\"}]",
    "faqData": "[{\"question\":\"What is...\",\"answer\":\"It is...\"}]",
    "citationSources": "[{\"title\":\"Research Paper\",\"url\":\"https://...\"}]",
    "attachmentRefs": [],
    "sortOrder": 0,
    "createdAt": "2026-07-08T10:00:00",
    "lastModifiedAt": "2026-07-08T10:00:00",
    "categories": [...],
    "tags": [...],
    "hasAccess": true,
    "ctaType": null,
    "ctaMessage": null
  }
}
```

**Access control response example (no access):**

```json
{
  "data": {
    "accessType": "PAYMENT",
    "hasAccess": false,
    "ctaType": "payment",
    "ctaMessage": "¥9.90 解锁全文",
    "price": 9.90,
    "contentBody": null,
    "teaserContent": "Preview text here..."
  }
}
```

**CTA types:** `login` | `payment` | `follow` | `vip` | `null` (has access)

### GET /api/public/cms/contents/detail/{id}

Get full content detail by ID. Same response as slug endpoint. **Auto-increments view count.**

---

## Categories

### GET /api/public/cms/categories/{contentTypeId}

Get category tree for a content type.

**Response:** `List<CategoryDTO>` (nested children)

```json
{
  "code": 200,
  "data": [
    {
      "id": 1,
      "contentTypeId": 1,
      "parentId": 0,
      "name": "Technical Articles",
      "slug": "tech",
      "description": null,
      "coverImage": "https://example.com/cat.jpg",
      "sortOrder": 10,
      "status": true,
      "children": [
        {
          "id": 2,
          "parentId": 1,
          "name": "Embedded Systems",
          "slug": "embedded",
          "children": []
        }
      ]
    }
  ]
}
```

---

## Tags

### GET /api/public/cms/tags

Get all tags.

**Response:** `List<TagDTO>`

```json
{
  "code": 200,
  "data": [
    {
      "id": 1,
      "name": "sensor",
      "slug": "sensor",
      "color": "#409EFF",
      "type": "article",
      "createdAt": "2026-07-08T10:00:00"
    }
  ]
}
```

---

## Comments

### GET /api/public/cms/comments/{contentId}

Get approved comments for a content item. Returns tree structure with nested replies.

**Response:** `List<CommentDTO>` (recursive children)

```json
{
  "code": 200,
  "data": [
    {
      "id": 1,
      "contentId": 1,
      "contentTitle": "How to Choose...",
      "parentId": 0,
      "name": "John",
      "email": "john@example.com",
      "content": "Great article!",
      "status": "APPROVED",
      "ipAddress": "192.168.1.1",
      "createdAt": "2026-07-08T10:00:00",
      "children": [
        {
          "id": 2,
          "parentId": 1,
          "name": "Admin",
          "content": "Thanks!",
          "children": []
        }
      ]
    }
  ]
}
```

### POST /api/public/cms/comments

Submit a comment. Creates a system notification on success. Rate limited: 1 per IP per 60s.

**Request body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| contentId | Long | Yes | Content ID to comment on |
| parentId | Long | No | Parent comment ID (null/0 = top-level) |
| name | String | Yes | Commenter name |
| email | String | No | Commenter email |
| content | String | Yes | Comment text |

```json
{
  "contentId": 1,
  "parentId": 0,
  "name": "John",
  "email": "john@example.com",
  "content": "This is a great article!"
}
```

**Response:** `CommentDTO` (the created comment)

---

## Messages (Guestbook)

### POST /api/public/cms/messages

Submit a guestbook message. Creates a system notification on success. Rate limited: 1 per IP per 60s.

**Request body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | String | Yes | Sender name |
| contact | String | No | Contact info (phone/email/WeChat) |
| content | String | Yes | Message text |

```json
{
  "name": "Jane",
  "contact": "jane@example.com",
  "content": "I'd like to inquire about your products."
}
```

**Response:** `MessageDTO`

```json
{
  "data": {
    "id": 1,
    "name": "Jane",
    "contact": "jane@example.com",
    "content": "I'd like to inquire...",
    "status": "PENDING",
    "ipAddress": "192.168.1.1",
    "createdAt": "2026-07-08T10:00:00"
  }
}
```

---

## Access Control (Orders, Follow, VIP)

> These endpoints bypass Sa-Token route-level checks (`@SaIgnore`) but call `SecurityUtils.getUserId()` internally. They require the user to be logged in (the user ID is extracted from the session). If no user is logged in, `userId` returns 0 and operations will fail.

### POST /api/public/cms/access/orders

Create a purchase order for paid content. Creates a system notification.

**Request body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| contentId | Long | Yes | Content ID to purchase |

```json
{ "contentId": 5 }
```

**Response:** `OrderDTO`

```json
{
  "data": {
    "id": 1,
    "orderNo": "a1b2c3d4e5f6...",
    "userId": 42,
    "userName": null,
    "contentId": 5,
    "contentTitle": "Premium Report",
    "amount": 9.90,
    "status": "PENDING",
    "paidAt": null,
    "createdAt": "2026-07-08T10:00:00"
  }
}
```

### POST /api/public/cms/access/orders/{id}/pay

Simulate payment for an order. Creates a system notification.

**Path param:** `id` (Long) — order ID

**Response:** `OrderDTO` (updated with status=SUCCESS, paidAt set)

### GET /api/public/cms/access/follow/check

Check if current user is following another user.

| Param | Type | Required | Description |
|-------|------|----------|-------------|
| followingId | Long | Yes | User ID to check |

**Response:** `Boolean` (true/false)

### POST /api/public/cms/access/follow

Follow a user directly (system follow). Creates a system notification. Idempotent.

| Param | Type | Required | Description |
|-------|------|----------|-------------|
| followingId | Long | Yes | User ID to follow |

**Response:** `Void`

### DELETE /api/public/cms/access/follow/{followingId}

Unfollow a user. No notification sent.

**Path param:** `followingId` (Long)

**Response:** `Void`

### GET /api/public/cms/access/wechat/settings

Get WeChat public account settings (QR code, app name, etc.).

**Response:** `WechatSettingsDTO`

```json
{
  "data": {
    "qrcodeUrl": "https://example.com/wechat-qrcode.jpg",
    "appName": "My Official Account",
    "followTip": "Scan QR code to follow, then enter verification code",
    "rewardQrcodeUrl": "https://example.com/reward-qrcode.jpg"
  }
}
```

### POST /api/public/cms/access/wechat/follow-code

Generate a follow verification code (valid for 5 minutes). The code is stored in Redis cache.

**Request body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| followingId | Long | Yes | User ID to follow |
| wxOpenid | String | No | WeChat OpenID |
| wxNickname | String | No | WeChat nickname |

```json
{
  "followingId": 42,
  "wxOpenid": "oXXXX...",
  "wxNickname": "张三"
}
```

**Response:** `FollowCodeDTO`

```json
{
  "data": {
    "id": null,
    "code": "A3bK9x",
    "userId": 100,
    "wxOpenid": "oXXXX...",
    "wxNickname": "张三",
    "followingId": 42,
    "followingName": "Admin",
    "status": "PENDING",
    "expiresAt": "2026-07-08T10:05:00",
    "usedAt": null,
    "createdAt": "2026-07-08T10:00:00"
  }
}
```

### POST /api/public/cms/access/wechat/verify

Verify a follow code and create the follow relationship. The code is consumed (deleted from Redis) after verification.

**Request body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| code | String | Yes | 6-character verification code |

```json
{ "code": "A3bK9x" }
```

**Response:** `Void`

**Error cases:**
- `400` — Code is invalid or expired
- Creates a follow relationship with `source=WECHAT` and stores WeChat info

**WeChat Follow Flow:**

```
1. User visits content with accessType=FOLLOW
2. Frontend calls GET /wechat/settings to get QR code
3. Frontend calls POST /wechat/follow-code to generate a code
4. User scans QR code to follow the public account on WeChat
5. User enters the code in the frontend
6. Frontend calls POST /wechat/verify to verify the code
7. Backend creates follow relationship → content is unlocked
```

### GET /api/public/cms/access/vip

Get current user's VIP membership info.

**Response:** `VipDTO`

```json
{
  "data": {
    "id": 1,
    "userId": 42,
    "level": 2,
    "startedAt": "2026-07-01T00:00:00",
    "expiredAt": "2027-07-01T00:00:00",
    "status": "ACTIVE"
  }
}
```

---

## Data Schemas

### AccessType Enum

| Value | Description | Content Body Behavior |
|-------|-------------|----------------------|
| `FREE` | Free for everyone | Always returned |
| `LOGIN` | Login required | Returned only if user is logged in |
| `PAYMENT` | Payment required | Returned only if user has a successful order for this content |
| `FOLLOW` | Follow author required | Returned only if user follows the `authorUserId` |
| `VIP` | VIP membership required | Returned only if user's VIP level >= content's `vipLevel` |

### Content Status Flow

```
DRAFT → PENDING_REVIEW → PUBLISHED → OFFLINE
  ↑         ↑                ↑
  └─────────┴────────────────┘  (re-edit)
```

### Comment Status

| Value | Description |
|-------|-------------|
| `PENDING` | Awaiting moderation |
| `APPROVED` | Visible to public |
| `REJECTED` | Rejected by moderator |

### Order Status

| Value | Description |
|-------|-------------|
| `PENDING` | Awaiting payment |
| `SUCCESS` | Payment confirmed |
| `REFUNDED` | Refunded |

### VIP Status

| Value | Description |
|-------|-------------|
| `ACTIVE` | VIP is active and not expired |
| `EXPIRED` | VIP has expired |

### Follow Source

| Value | Description |
|-------|-------------|
| `SYSTEM` | System-level follow (direct API call) |
| `WECHAT` | WeChat public account follow (via verification code) |

### Notification Side Effects

The following operations trigger system notifications (broadcast to all users):

| Operation | Notification Title |
|-----------|-------------------|
| Submit comment | 收到新评论 (New comment) |
| Submit message | 收到新留言 (New message) |
| Create order | 收到新订单 (New order) |
| Pay order | 订单已支付 (Order paid) |
| Follow user | 收到新关注 (New follower) |
