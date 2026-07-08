# CMS Admin API Documentation

> Base path: `/api/cms`
>
> Auth: All endpoints require login.
>
> Response format: `R<T>` = `{ "code": 200, "message": "success", "data": T }`
>
> Common types:
> - `PageResult<T>` = `{ page, size, total, items, pages, hasNext }`
> - `ListRequest<Q>` = `{ page, size, sort, order, query: Q }`

---

## 1. Content Management (ContentController)

> Path: `/api/cms/contents`

### 1.1 List Content (Paginated)

```
POST /api/cms/contents/list
```

**Request Body:** `ListRequest<ContentQuery>`

```json
{
  "page": 1, "size": 20, "sort": "id", "order": "desc",
  "query": {
    "contentTypeId": 1,
    "status": "DRAFT | PENDING_REVIEW | PUBLISHED | OFFLINE",
    "title": "title (fuzzy)",
    "language": "zh-CN",
    "categoryId": 1,
    "tagId": 1,
    "isTop": true,
    "isRecommend": false
  }
}
```

**Response:** `R<PageResult<ContentDTO>>`

### 1.2 Get Content Detail

```
GET /api/cms/contents/{id}
```

**Response:** `R<ContentDTO>`

### 1.3 Create Content

```
POST /api/cms/contents
```

**Request Body:** `ContentCreate`

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| contentTypeId | Long | ✅ | Content type ID |
| title | String | ✅ | Title |
| language | String | | Language, default zh-CN |
| slug | String | | URL slug |
| summary | String | | Summary |
| coverImage | String | | Cover image URL |
| imageGallery | String | | Image gallery JSON |
| accessType | String | | FREE / LOGIN / PAYMENT / FOLLOW / VIP |
| teaserContent | String | | Teaser content |
| price | BigDecimal | | Price (for PAYMENT) |
| authorUserId | Long | | Author user ID (for FOLLOW) |
| vipLevel | Integer | | VIP level (for VIP) |
| contentTextType | String | | rich / md |
| contentBody | String | | Body content |
| customData | String | | Custom fields JSON |
| status | String | | DRAFT / PENDING_REVIEW / PUBLISHED / OFFLINE |
| scheduledAt | DateTime | | Scheduled publish time |
| offlineAt | DateTime | | Scheduled offline time |
| isTop | Boolean | | Pinned |
| isRecommend | Boolean | | Recommended |
| seoTitle | String | | SEO title |
| seoDescription | String | | SEO description |
| seoKeywords | String | | SEO keywords |
| structuredData | String | | JSON-LD structured data |
| faqData | String | | FAQ JSON array |
| citationSources | String | | Citation sources JSON |
| sortOrder | Integer | | Sort order |
| categoryIds | List\<Long\> | | Category ID list |
| tagIds | List\<Long\> | | Tag ID list |

**Response:** `R<ContentDTO>`

### 1.4 Update Content

```
PUT /api/cms/contents/{id}
```

**Request Body:** `ContentUpdate` (same fields as ContentCreate, all optional)

**Response:** `R<Void>`

### 1.5 Delete Content (soft delete)

```
DELETE /api/cms/contents/{id}
```

**Response:** `R<Void>`

### 1.6 Change Content Status

```
PUT /api/cms/contents/{id}/status
```

**Request Body:** `{ "status": "DRAFT | PENDING_REVIEW | PUBLISHED | OFFLINE" }`

**Response:** `R<Void>`

### 1.7 Batch Delete

```
POST /api/cms/contents/batch-delete
```

**Request Body:** `[1, 2, 3]` (content ID list)

**Response:** `R<Void>`

### 1.8 Batch Status Update

```
POST /api/cms/contents/batch-status
```

**Request Body:** `{ "ids": [1, 2, 3], "status": "PUBLISHED" }`

**Response:** `R<Void>`

---

## 2. Content Types (ContentTypeController)

> Path: `/api/cms/content-types`

### 2.1 List (Paginated)

```
POST /api/cms/content-types/list?page=1&size=20&language=zh-CN
```

**Response:** `R<PageResult<ContentTypeDTO>>`

### 2.2 Get All (for dropdowns)

```
GET /api/cms/content-types/all?language=zh-CN
```

**Response:** `R<List<ContentTypeDTO>>`

### 2.3 Get Detail

```
GET /api/cms/content-types/{id}
```

**Response:** `R<ContentTypeDTO>`

### 2.4 Create

```
POST /api/cms/content-types
```

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | String | ✅ | Type name |
| code | String | ✅ | Type code (unique) |
| language | String | | Language |
| description | String | | Description |
| icon | String | | Icon |
| hasCategory | Boolean | | Enable categories |
| hasTag | Boolean | | Enable tags |
| sortOrder | Integer | | Sort order |

**Response:** `R<ContentTypeDTO>`

### 2.5 Update

```
PUT /api/cms/content-types/{id}
```

**Response:** `R<Void>`

### 2.6 Delete

```
DELETE /api/cms/content-types/{id}
```

**Response:** `R<Void>`

### 2.7 Get Custom Field Definitions

```
GET /api/cms/content-types/{id}/fields
```

**Response:** `R<List<FieldDefinitionDTO>>`

### 2.8 Create Custom Field

```
POST /api/cms/content-types/{id}/fields
```

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | String | ✅ | Field name |
| fieldCode | String | ✅ | Field code |
| fieldType | String | ✅ | text / textarea / number / select / date / boolean / image |
| options | String | | Options JSON (for select type) |
| defaultValue | String | | Default value |
| placeholder | String | | Placeholder |
| required | Boolean | | Required |
| sortOrder | Integer | | Sort order |
| groupName | String | | Group name |

**Response:** `R<FieldDefinitionDTO>`

### 2.9 Update Custom Field

```
PUT /api/cms/content-types/{contentTypeId}/fields/{fieldId}
```

**Response:** `R<Void>`

### 2.10 Delete Custom Field

```
DELETE /api/cms/content-types/{contentTypeId}/fields/{fieldId}
```

**Response:** `R<Void>`

---

## 3. Category Management (CategoryController)

> Path: `/api/cms/categories`

### 3.1 Get Category Tree

```
GET /api/cms/categories/tree?contentTypeId=1&language=zh-CN
```

**Response:** `R<List<CategoryDTO>>` (recursive tree with nested children)

### 3.2 Get Detail

```
GET /api/cms/categories/{id}
```

**Response:** `R<CategoryDTO>`

### 3.3 Create

```
POST /api/cms/categories
```

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| contentTypeId | Long | ✅ | Parent content type |
| parentId | Long | | Parent category ID |
| language | String | | Language |
| name | String | ✅ | Category name |
| slug | String | | URL slug |
| description | String | | Description |
| coverImage | String | | Cover image |
| sortOrder | Integer | | Sort order |

**Response:** `R<CategoryDTO>`

### 3.4 Update

```
PUT /api/cms/categories/{id}
```

**Response:** `R<Void>`

### 3.5 Delete

```
DELETE /api/cms/categories/{id}
```

**Response:** `R<Void>`

---

## 4. Tag Management (TagController)

> Path: `/api/cms/tags`

### 4.1 List (Paginated)

```
POST /api/cms/tags/list?type=&language=zh-CN&page=1&size=20
```

**Response:** `R<PageResult<TagDTO>>`

### 4.2 Get All

```
GET /api/cms/tags/all?language=zh-CN
```

**Response:** `R<List<TagDTO>>`

### 4.3 Create

```
POST /api/cms/tags
```

**Request Body:** `{ name*, language, slug, color, type }`

**Response:** `R<TagDTO>`

### 4.4 Update

```
PUT /api/cms/tags/{id}
```

**Response:** `R<Void>`

### 4.5 Delete

```
DELETE /api/cms/tags/{id}
```

**Response:** `R<Void>`

---

## 5. Comment Management (CommentController)

> Path: `/api/cms/comments`

### 5.1 List (Paginated)

```
POST /api/cms/comments/list?page=1&size=20
```

**Request Body:** `{ "contentId": 1, "status": "PENDING | APPROVED | REJECTED" }`

**Response:** `R<PageResult<CommentDTO>>`

### 5.2 Create Comment

```
POST /api/cms/comments
```

**Request Body:** `{ contentId*, parentId, name*, email, content* }`

**Response:** `R<CommentDTO>`

### 5.3 Update Comment Status

```
PUT /api/cms/comments/{id}/status?status=APPROVED
```

**Response:** `R<Void>`

### 5.4 Delete Comment

```
DELETE /api/cms/comments/{id}
```

**Response:** `R<Void>`

---

## 6. Message Management (MessageController)

> Path: `/api/cms/messages`

### 6.1 List (Paginated)

```
POST /api/cms/messages/list?page=1&size=20
```

**Request Body:** `{ "status": "PENDING | READ | REPLIED", "name": "fuzzy search" }`

**Response:** `R<PageResult<MessageDTO>>`

### 6.2 Create Message

```
POST /api/cms/messages
```

**Request Body:** `{ name*, contact, content* }`

**Response:** `R<MessageDTO>`

### 6.3 Update Status

```
PUT /api/cms/messages/{id}/status?status=READ
```

**Response:** `R<Void>`

### 6.4 Delete

```
DELETE /api/cms/messages/{id}
```

**Response:** `R<Void>`

---

## 7. Order Management (OrderController)

> Path: `/api/cms/orders`

### 7.1 List Orders

```
GET /api/cms/orders?userId=1&status=SUCCESS
```

**Response:** `R<List<OrderDTO>>`

### 7.2 List (Paginated, Admin)

```
POST /api/cms/orders/list?page=1&size=20
```

**Request Body:** `{ "orderNo": "ORD-xxx", "status": "PENDING | SUCCESS | REFUNDED" }`

**Response:** `R<PageResult<OrderDTO>>`

### 7.3 Get Detail

```
GET /api/cms/orders/{id}
```

**Response:** `R<OrderDTO>`

### 7.4 Admin Confirm Payment

```
PUT /api/cms/orders/{id}/pay?amount=99.00
```

**Response:** `R<OrderDTO>`

### 7.5 Delete

```
DELETE /api/cms/orders/{id}
```

**Response:** `R<Void>`

---

## 8. VIP Membership (VipController)

> Path: `/api/cms/vips`

### 8.1 List (Paginated)

```
POST /api/cms/vips/list?page=1&size=20
```

**Request Body:** `{ "status": "ACTIVE | EXPIRED" }`

**Response:** `R<PageResult<VipAdminDTO>>`

### 8.2 Get Detail

```
GET /api/cms/vips/{id}
```

**Response:** `R<VipAdminDTO>`

### 8.3 Add Member

```
POST /api/cms/vips
```

**Request Body:** `{ userId*, level, expiredAt }`

**Response:** `R<VipAdminDTO>`

### 8.4 Update Member

```
PUT /api/cms/vips/{id}
```

**Request Body:** `{ level, expiredAt, status, enabled }`

**Response:** `R<Void>`

### 8.5 Delete Member

```
DELETE /api/cms/vips/{id}
```

**Response:** `R<Void>`

---

## 9. Follow Management (FollowController)

> Path: `/api/cms/follows`

### 9.1 List (Paginated)

```
POST /api/cms/follows/list?page=1&size=20
```

**Response:** `R<PageResult<FollowAdminDTO>>`

### 9.2 Delete Follow Relationship

```
DELETE /api/cms/follows/{id}
```

**Response:** `R<Void>`

---

## Endpoint Summary

| Module | Count |
|--------|-------|
| Content Management | 8 |
| Content Types | 10 |
| Category Management | 5 |
| Tag Management | 5 |
| Comment Management | 4 |
| Message Management | 4 |
| Order Management | 5 |
| VIP Membership | 5 |
| Follow Management | 2 |
| **Total** | **48** |
