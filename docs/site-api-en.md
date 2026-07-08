# Site Module API Documentation

> Base path: Admin endpoints `/api/admin/sites` (site), `/api/admin/public-users` (visitors). Public endpoints `/api/public/sites`, `/api/public/auth`
>
> Auth: Admin endpoints require login. Public endpoints require no authentication.
>
> Response format: `R<T>` = `{ "code": 200, "message": "success", "data": T }`

---

## 1. Site Management (SiteController)

### 1.1 List Sites (Paginated)

```
POST /api/admin/sites/list
```

**Request Body:** `ListRequest<SiteQuery>`

```json
{
  "page": 1,
  "size": 20,
  "sort": "id",
  "order": "desc",
  "query": {
    "name": "site name (fuzzy match)",
    "code": "site code (fuzzy match)",
    "domain": "domain (fuzzy match)",
    "status": "ENABLED | DISABLED"
  }
}
```

**Response:** `R<PageResult<SiteDTO>>`

### 1.2 List All Sites (for dropdowns)

```
GET /api/admin/sites/all
```

**Response:** `R<List<SiteDTO>>`

### 1.3 Get Site Detail

```
GET /api/admin/sites/{id}
```

| Param | Location | Type | Description |
|-------|----------|------|-------------|
| id | Path | Long | Site ID |

**Response:** `R<SiteDTO>`

### 1.4 Create Site

```
POST /api/admin/sites
```

**Request Body:** `SiteCreate`

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | String | ✅ | Site name |
| code | String | ✅ | Site code (unique) |
| domain | String | | Primary domain |
| previewDomain | String | | Preview domain |
| logo | String | | Logo URL |
| favicon | String | | Favicon URL |
| defaultLanguage | String | | Default language, default zh-CN |
| languages | String | | Supported languages JSON, e.g. `["zh-CN","en"]` |
| description | String | | Site description |
| status | String | | ENABLED / DISABLED |
| seoTitleTemplate | String | | SEO title template |
| seoDescription | String | | SEO description |
| seoKeywords | String | | SEO keywords |
| seoCanonicalDomain | String | | Canonical domain |
| seoRobots | String | | Robots meta, default "index, follow" |
| seoSitemapEnabled | Boolean | | Enable Sitemap |
| seoSitemapContent | String | | Custom Sitemap XML |
| analyticsConfig | String | | Analytics config JSON |
| llmTxt | String | | llms.txt supplemental content |
| llmFullTxt | String | | llms-full.txt supplemental content |
| faqData | String | | FAQ JSON array |
| footerCopyright | String | | Footer copyright text |
| headerContent | String | | Header content (HTML) |
| footerContent | String | | Footer content (HTML) |
| socialLinks | String | | Social links JSON |
| serviceStartAt | DateTime | | Service start time |
| serviceEndAt | DateTime | | Service end time |
| publishConfig | String | | Publish config JSON |

**Response:** `R<SiteDTO>`

### 1.5 Update Site

```
PUT /api/admin/sites/{id}
```

**Request Body:** `SiteUpdate` (same fields as SiteCreate, all optional — only send fields to update)

**Response:** `R<Void>`

### 1.6 Delete Site (soft delete)

```
DELETE /api/admin/sites/{id}
```

**Response:** `R<Void>`

### 1.7 Generate Sitemap XML

```
POST /api/admin/sites/{siteId}/generate-sitemap
```

Auto-generates Sitemap XML from published columns and content, then saves it.

**Response:** `R<String>` (generated XML content)

### 1.8 Generate llms.txt

```
POST /api/admin/sites/{siteId}/generate-llms
```

**Response:** `R<String>`

### 1.9 Generate llms-full.txt

```
POST /api/admin/sites/{siteId}/generate-llms-full
```

**Response:** `R<String>`

### 1.10 Clear Site Cache

```
POST /api/admin/sites/{siteId}/clear-cache
```

**Response:** `R<Void>`

---

## 2. Column Management (SiteColumnController)

### 2.1 Get Column Tree

```
GET /api/admin/sites/{siteId}/columns/tree?language=zh-CN
```

| Param | Location | Type | Default | Description |
|-------|----------|------|---------|-------------|
| siteId | Path | Long | - | Site ID |
| language | Query | String | zh-CN | Language |

**Response:** `R<List<ColumnDTO>>` (recursive tree with nested `children`)

### 2.2 Get Column Detail

```
GET /api/admin/sites/columns/{id}
```

**Response:** `R<ColumnDTO>`

### 2.3 Create Column

```
POST /api/admin/sites/{siteId}/columns
```

**Request Body:** `ColumnCreate`

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | String | ✅ | Column name |
| code | String | ✅ | Column code |
| parentId | Long | | Parent column ID, 0 = top level |
| language | String | | Language |
| type | String | | HOME / ARTICLE_LIST / PRODUCT_LIST / SINGLE_PAGE / EXTERNAL / CUSTOM |
| slug | String | | URL slug |
| icon | String | | Icon |
| coverImage | String | | Cover image URL |
| description | String | | Description |
| target | String | | _self / _blank |
| externalUrl | String | | External URL |
| bindCategoryId | Long | | Bound CMS category ID |
| bindContentId | Long | | Bound CMS content ID |
| visible | Boolean | | Show in navigation |
| sortOrder | Integer | | Sort order |
| seoTitle | String | | SEO title |
| seoDescription | String | | SEO description |
| status | Boolean | | Enabled status |

**Response:** `R<ColumnDTO>`

### 2.4 Update Column

```
PUT /api/admin/sites/columns/{id}
```

**Request Body:** `ColumnUpdate` (same fields as ColumnCreate, all optional)

**Response:** `R<Void>`

### 2.5 Delete Column (soft delete)

```
DELETE /api/admin/sites/columns/{id}
```

**Response:** `R<Void>`

---

## 3. Content Binding (SiteContentController)

### 3.1 Bind Content to Site

```
POST /api/admin/sites/content/bind
```

**Request Body:** `ContentBindRequest`

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| contentIds | List\<Long\> | ✅ | Content ID list (batch) |
| siteId | Long | ✅ | Site ID |
| columnId | Long | | Column ID |
| status | String | | PUBLISHED / UNPUBLISHED |
| sortOrder | Integer | | Sort order |

Already-bound content will be updated; new content will be bound fresh.

**Response:** `R<Void>`

### 3.2 Unbind Content

```
DELETE /api/admin/sites/content/{id}
```

**Response:** `R<Void>`

### 3.3 List Content Bindings

```
POST /api/admin/sites/{siteId}/content/list
```

**Request Body:** `ListRequest<ContentBindingQuery>`

```json
{
  "page": 1, "size": 20,
  "query": {
    "title": "content title (fuzzy)",
    "columnId": 1,
    "status": "PUBLISHED | UNPUBLISHED",
    "language": "zh-CN"
  }
}
```

**Response:** `R<PageResult<ContentBindingDTO>>`

### 3.4 Update Binding Status

```
PUT /api/admin/sites/content/{id}/status
```

**Request Body:** `{ "status": "PUBLISHED | UNPUBLISHED" }`

**Response:** `R<Void>`

---

## 4. Footer Links (SiteFooterLinkController)

### 4.1 List Footer Links

```
GET /api/admin/sites/{siteId}/footer-links
```

**Response:** `R<List<FooterLinkDTO>>`

### 4.2 Create Footer Link

```
POST /api/admin/sites/{siteId}/footer-links
```

**Request Body:** `FooterLinkCreate`

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | String | ✅ | Link name |
| url | String | ✅ | Link URL |
| groupName | String | | Group name |
| target | String | | _self / _blank |
| sortOrder | Integer | | Sort order |
| status | Boolean | | Enabled status |

**Response:** `R<FooterLinkDTO>`

### 4.3 Update Footer Link

```
PUT /api/admin/sites/footer-links/{id}
```

**Response:** `R<Void>`

### 4.4 Delete Footer Link (soft delete)

```
DELETE /api/admin/sites/footer-links/{id}
```

**Response:** `R<Void>`

---

## 5. SEO Push (SiteSeoPushController)

### 5.1 Create Push Task

```
POST /api/admin/sites/{siteId}/seo-push
```

**Request Body:** `SeoPushCreate`

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| contentIds | List\<Long\> | ✅ | Content ID list |
| engine | String | | Search engine (empty = push to all enabled engines) |

Supported engines: baidu, google, bing, indexnow, yandex, sogou, toutiao, shenma

**Response:** `R<Void>`

### 5.2 List Push Records

```
POST /api/admin/sites/{siteId}/seo-push/list
```

**Request Body:** pagination `{ "page": 1, "size": 20 }`

**Response:** `R<PageResult<SeoPushDTO>>`

```json
{
  "items": [{
    "id": 1, "siteId": 1, "contentId": 10,
    "url": "https://example.com/contents/my-article",
    "engine": "baidu", "status": "SUCCESS",
    "response": "Baidu push complete: {...}", "retryCount": 1,
    "pushedAt": "2026-07-08T12:00:00", "createdAt": "2026-07-08T11:00:00"
  }]
}
```

### 5.3 Retry Failed Pushes

```
POST /api/admin/sites/{siteId}/seo-push/retry
```

Resets all FAILED records to PENDING status.

**Response:** `R<Void>`

### 5.4 Clear Push Records (hard delete)

```
DELETE /api/admin/sites/{siteId}/seo-push?status=FAILED
```

| Param | Location | Type | Description |
|-------|----------|------|-------------|
| siteId | Path | Long | Site ID |
| status | Query | String (optional) | Filter by status, empty = clear all |

**Response:** `R<Void>`

---

## 6. Public Endpoints (PublicSiteController)

> All endpoints are public (`@SaIgnore`), accessed by site code. No authentication required.

### 6.1 Get Public Site Config

```
GET /api/public/sites/{code}
```

**Response:** `R<PublicSiteDTO>`

```json
{
  "name": "My Site", "code": "mysite", "domain": "www.example.com",
  "logo": "https://...", "favicon": "https://...",
  "defaultLanguage": "zh-CN", "languages": "[\"zh-CN\",\"en\"]",
  "description": "...", "seoTitleTemplate": "%s - My Site",
  "seoDescription": "...", "seoKeywords": "...",
  "headerContent": "<header>...</header>", "footerContent": "<footer>...</footer>",
  "footerCopyright": "© 2026", "socialLinks": "[]", "faqData": "[]"
}
```

### 6.2 Get Column Navigation Tree

```
GET /api/public/sites/{code}/columns/tree?language=zh-CN
```

Returns only publicly visible columns (visible=true, status=true).

### 6.3 Get Column Detail

```
GET /api/public/sites/{code}/columns/{slug}?language=zh-CN
```

**Response:** `R<PublicColumnDTO>`

### 6.4 List Published Content

```
GET /api/public/sites/{code}/content?columnId=1&language=zh-CN&page=1&size=20
```

Returns only PUBLISHED content bindings.

### 6.5 Get Content Detail (with body)

```
GET /api/public/sites/{code}/contents/{slug}
```

**Response:** `R<PublicContentDTO>`

```json
{
  "id": 10, "title": "Article Title", "slug": "my-article",
  "summary": "...", "coverImage": "https://...",
  "contentBody": "<p>HTML body</p>", "contentTextType": "rich",
  "seoTitle": "...", "seoDescription": "...", "seoKeywords": "...",
  "structuredData": "{...}", "publishedAt": "2026-07-08T12:00:00",
  "language": "zh-CN"
}
```

### 6.6 Get Footer Links

```
GET /api/public/sites/{code}/footer-links
```

Returns only enabled links.

### 6.7 Get FAQ

```
GET /api/public/sites/{code}/faq
```

**Response:** `R<String>` (JSON array string)

### 6.8 Get Sitemap XML

```
GET /api/public/sites/{code}/sitemap.xml
```

**Content-Type:** `application/xml`

Returns saved Sitemap if available, otherwise generates on the fly.

### 6.9 Get llms.txt

```
GET /api/public/sites/{code}/llms.txt
```

**Content-Type:** `text/plain`

### 6.10 Get llms-full.txt

```
GET /api/public/sites/{code}/llms-full.txt
```

**Content-Type:** `text/plain`

### 6.11 Get robots.txt

```
GET /api/public/sites/{code}/robots.txt
```

**Content-Type:** `text/plain`

Returns User-agent, Allow, and Sitemap directives.

### 6.12 Get RSS Feed

```
GET /api/public/sites/{code}/rss.xml
```

**Content-Type:** `application/xml`

RSS 2.0 feed with the latest 20 free published content items, including title/link/description/pubDate/enclosure.

---

## 7. Visitor Authentication (PublicAuthController)

> Path: `/api/public/auth`. No auth required (register/login), auth required (profile).

### 7.1 Register

```
POST /api/public/auth/register
```

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| username | String | ✅ | Username (unique) |
| password | String | ✅ | Password (stored as BCrypt) |
| nickname | String | | Display name |
| email | String | | Email (unique) |
| phone | String | | Phone number (unique) |

Auto-login on success, returns `Authorization` header.

**Response:** `R<PublicUserDTO>`

### 7.2 Login

```
POST /api/public/auth/login
```

**Request Body:** `{ "username": "...", "password": "..." }`

**Response:** `R<PublicUserDTO>` (with Authorization header)

### 7.3 Get Current Visitor Info

```
GET /api/public/auth/me
```

Requires `Authorization` header.

**Response:** `R<PublicUserDTO>`

```json
{
  "id": 1, "username": "visitor1", "nickname": "Visitor 1",
  "avatar": "https://...", "email": "v1@example.com",
  "phone": "13800138000", "gender": "male"
}
```

### 7.4 Update Profile

```
PUT /api/public/auth/me
```

**Request Body:** (all fields optional)

| Field | Type | Description |
|-------|------|-------------|
| nickname | String | Display name |
| avatar | String | Avatar URL |
| email | String | Email |
| phone | String | Phone number |
| gender | String | Gender |

**Response:** `R<Void>`

### 7.5 Logout

```
POST /api/public/auth/logout
```

**Response:** `R<Void>`

---

## 8. Visitor Management (PublicUserAdminController)

> Path: `/api/admin/public-users`. Auth required.

### 8.1 List Visitors (Paginated)

```
POST /api/admin/public-users/list
```

**Request Body:**

```json
{
  "page": 1, "size": 20,
  "query": {
    "keyword": "username/nickname/email/phone (fuzzy)",
    "username": "username (fuzzy)",
    "status": true
  }
}
```

**Response:** `R<PageResult<PublicUserDTO>>`

### 8.2 Get Visitor Detail

```
GET /api/admin/public-users/{id}
```

**Response:** `R<PublicUserDTO>`

### 8.3 Toggle Visitor Status

```
PUT /api/admin/public-users/{id}/status
```

**Request Body:** `{ "status": true | false }`

**Response:** `R<Void>`

### 8.4 Delete Visitor

```
DELETE /api/admin/public-users/{id}
```

**Response:** `R<Void>`

### 8.5 Visitor Statistics

```
GET /api/admin/public-users/stats
```

**Response:** `R<{ total, active, today }>`

---

## 9. URL Redirects (SiteRedirectController)

> Path: `/api/admin/sites`. Auth required (CRUD), no auth (lookup).

### 9.1 List Redirect Rules

```
GET /api/admin/sites/{siteId}/redirects
```

**Response:** `R<List<RedirectDTO>>`

### 9.2 Create Redirect Rule

```
POST /api/admin/sites/{siteId}/redirects
```

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| sourcePath | String | ✅ | Original path, e.g. `/old-article` |
| targetUrl | String | ✅ | Target URL (relative or absolute) |
| type | String | | `301` (permanent) / `302` (temporary), default 301 |
| status | Boolean | | Enabled status, default true |

**Response:** `R<Void>`

### 9.3 Update Redirect Rule

```
PUT /api/admin/sites/redirects/{id}
```

**Request Body:** Same as create

**Response:** `R<Void>`

### 9.4 Delete Redirect Rule

```
DELETE /api/admin/sites/redirects/{id}
```

**Response:** `R<Void>`

### 9.5 Lookup Redirect (Public)

```
GET /api/admin/sites/{siteId}/redirects/lookup?path=/old-article
```

Looks up a matching redirect rule by site ID and path. For use by frontend/gateway.

**Response:** `R<RedirectDTO>`

---

## Endpoint Summary

| Module | Count | Auth |
|--------|-------|------|
| Site Management | 10 | Required |
| Column Management | 5 | Required |
| Content Binding | 4 | Required |
| Footer Links | 4 | Required |
| SEO Push | 4 | Required |
| Visitor Management | 5 | Required |
| URL Redirects | 5 | Required/Public |
| Visitor Auth | 5 | Partial |
| Public Site Endpoints | 12 | None |
| **Total** | **54** | - |
