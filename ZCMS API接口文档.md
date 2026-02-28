# ZCMS-泽元内容管理系统API接口文档

## 1. 接口概述

### 1.1 接口风格
- **RESTful API**：使用HTTP方法（GET、POST、PUT、DELETE）表示操作类型
- **版本控制**：在URL中包含API版本号，如`/api/v1/users`
- **统一响应格式**：所有API返回统一的响应格式

### 1.2 基础URL
- **开发环境**：`http://localhost:3000/api/v1`
- **生产环境**：根据实际部署情况确定

### 1.3 认证方式
- **JWT Token**：所有受保护的接口需要在请求头中添加`Authorization: Bearer {token}`

### 1.4 响应格式
```json
{
  "code": 200,
  "message": "success",
  "data": {}
}
```

### 1.5 错误格式
```json
{
  "code": 400,
  "message": "Invalid parameters",
  "errors": [
    {
      "field": "username",
      "message": "Username is required"
    }
  ]
}
```

## 2. 认证接口

### 2.1 登录
- **接口路径**：`POST /auth/login`
- **接口描述**：用户登录，获取JWT Token
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |--------|------|------|------|
  | username | string | 是 | 用户名 |
  | password | string | 是 | 密码 |
- **请求示例**：
  ```json
  {
    "username": "admin",
    "password": "123456"
  }
  ```
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "user": {
        "id": 1,
        "username": "admin",
        "email": "admin@example.com",
        "role_id": 1
      }
    }
  }
  ```
- **失败响应**：
  ```json
  {
    "code": 401,
    "message": "Invalid username or password"
  }
  ```

### 2.2 注册
- **接口路径**：`POST /auth/register`
- **接口描述**：创建新用户
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |--------|------|------|------|
  | username | string | 是 | 用户名 |
  | email | string | 是 | 邮箱 |
  | password | string | 是 | 密码 |
  | role_id | number | 否 | 角色ID，默认为普通用户 |
- **请求示例**：
  ```json
  {
    "username": "newuser",
    "email": "newuser@example.com",
    "password": "123456",
    "role_id": 2
  }
  ```
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 2,
      "username": "newuser",
      "email": "newuser@example.com",
      "role_id": 2
    }
  }
  ```
- **失败响应**：
  ```json
  {
    "code": 400,
    "message": "Invalid parameters",
    "errors": [
      {
        "field": "username",
        "message": "Username already exists"
      }
    ]
  }
  ```

### 2.3 刷新Token
- **接口路径**：`POST /auth/refresh`
- **接口描述**：刷新过期的Token
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    }
  }
  ```
- **失败响应**：
  ```json
  {
    "code": 401,
    "message": "Invalid token"
  }
  ```

## 3. 用户接口

### 3.1 获取用户列表
- **接口路径**：`GET /users`
- **接口描述**：获取用户列表，支持分页、搜索
- **请求头**：`Authorization: Bearer {token}`
- **查询参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |--------|------|------|------|
  | page | number | 否 | 页码，默认为1 |
  | limit | number | 否 | 每页数量，默认为10 |
  | search | string | 否 | 搜索关键词 |
  | role_id | number | 否 | 角色ID |
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "users": [
        {
          "id": 1,
          "username": "admin",
          "email": "admin@example.com",
          "role_id": 1,
          "created_at": "2023-01-01T00:00:00Z",
          "updated_at": "2023-01-01T00:00:00Z"
        }
      ],
      "total": 1,
      "page": 1,
      "limit": 10
    }
  }
  ```

### 3.2 获取用户详情
- **接口路径**：`GET /users/:id`
- **接口描述**：获取用户详情
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 1,
      "username": "admin",
      "email": "admin@example.com",
      "role_id": 1,
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-01T00:00:00Z",
      "role": {
        "id": 1,
        "name": "admin",
        "description": "Administrator"
      }
    }
  }
  ```

### 3.3 创建用户
- **接口路径**：`POST /users`
- **接口描述**：创建新用户
- **请求头**：`Authorization: Bearer {token}`
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |--------|------|------|------|
  | username | string | 是 | 用户名 |
  | email | string | 是 | 邮箱 |
  | password | string | 是 | 密码 |
  | role_id | number | 是 | 角色ID |
- **请求示例**：
  ```json
  {
    "username": "user1",
    "email": "user1@example.com",
    "password": "123456",
    "role_id": 2
  }
  ```
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 3,
      "username": "user1",
      "email": "user1@example.com",
      "role_id": 2,
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-01T00:00:00Z"
    }
  }
  ```

### 3.4 更新用户
- **接口路径**：`PUT /users/:id`
- **接口描述**：更新用户信息
- **请求头**：`Authorization: Bearer {token}`
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |--------|------|------|------|
  | username | string | 否 | 用户名 |
  | email | string | 否 | 邮箱 |
  | password | string | 否 | 密码 |
  | role_id | number | 否 | 角色ID |
- **请求示例**：
  ```json
  {
    "email": "updated@example.com",
    "role_id": 3
  }
  ```
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 1,
      "username": "admin",
      "email": "updated@example.com",
      "role_id": 3,
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-02T00:00:00Z"
    }
  }
  ```

### 3.5 删除用户
- **接口路径**：`DELETE /users/:id`
- **接口描述**：删除用户
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 3
    }
  }
  ```

## 4. 角色接口

### 4.1 获取角色列表
- **接口路径**：`GET /roles`
- **接口描述**：获取角色列表
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": [
      {
        "id": 1,
        "name": "admin",
        "description": "Administrator",
        "created_at": "2023-01-01T00:00:00Z",
        "updated_at": "2023-01-01T00:00:00Z"
      },
      {
        "id": 2,
        "name": "editor",
        "description": "Editor",
        "created_at": "2023-01-01T00:00:00Z",
        "updated_at": "2023-01-01T00:00:00Z"
      }
    ]
  }
  ```

### 4.2 获取角色详情
- **接口路径**：`GET /roles/:id`
- **接口描述**：获取角色详情，包含权限信息
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 1,
      "name": "admin",
      "description": "Administrator",
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-01T00:00:00Z",
      "permissions": [
        {
          "id": 1,
          "name": "content.create",
          "description": "Create content"
        }
      ]
    }
  }
  ```

### 4.3 创建角色
- **接口路径**：`POST /roles`
- **接口描述**：创建新角色
- **请求头**：`Authorization: Bearer {token}`
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |--------|------|------|------|
  | name | string | 是 | 角色名称 |
  | description | string | 否 | 角色描述 |
- **请求示例**：
  ```json
  {
    "name": "author",
    "description": "Content author"
  }
  ```
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 3,
      "name": "author",
      "description": "Content author",
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-01T00:00:00Z"
    }
  }
  ```

### 4.4 更新角色
- **接口路径**：`PUT /roles/:id`
- **接口描述**：更新角色信息
- **请求头**：`Authorization: Bearer {token}`
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |--------|------|------|------|
  | name | string | 否 | 角色名称 |
  | description | string | 否 | 角色描述 |
- **请求示例**：
  ```json
  {
    "description": "Content author with limited permissions"
  }
  ```
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 3,
      "name": "author",
      "description": "Content author with limited permissions",
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-02T00:00:00Z"
    }
  }
  ```

### 4.5 删除角色
- **接口路径**：`DELETE /roles/:id`
- **接口描述**：删除角色
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 3
    }
  }
  ```

## 5. 权限接口

### 5.1 获取权限列表
- **接口路径**：`GET /permissions`
- **接口描述**：获取权限列表
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": [
      {
        "id": 1,
        "name": "content.create",
        "description": "Create content",
        "created_at": "2023-01-01T00:00:00Z",
        "updated_at": "2023-01-01T00:00:00Z"
      },
      {
        "id": 2,
        "name": "content.edit",
        "description": "Edit content",
        "created_at": "2023-01-01T00:00:00Z",
        "updated_at": "2023-01-01T00:00:00Z"
      }
    ]
  }
  ```

### 5.2 分配角色权限
- **接口路径**：`POST /roles/:id/permissions`
- **接口描述**：为角色分配权限
- **请求头**：`Authorization: Bearer {token}`
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |--------|------|------|------|
  | permission_ids | array | 是 | 权限ID数组 |
- **请求示例**：
  ```json
  {
    "permission_ids": [1, 2, 3]
  }
  ```
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "role_id": 2,
      "permission_ids": [1, 2, 3]
    }
  }
  ```

## 6. 内容接口

### 6.1 获取内容列表
- **接口路径**：`GET /contents`
- **接口描述**：获取内容列表，支持分页、搜索、过滤
- **请求头**：`Authorization: Bearer {token}`
- **查询参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |--------|------|------|------|
  | page | number | 否 | 页码，默认为1 |
  | limit | number | 否 | 每页数量，默认为10 |
  | search | string | 否 | 搜索关键词 |
  | type | string | 否 | 内容类型 |
  | status | string | 否 | 内容状态 |
  | category_id | number | 否 | 分类ID |
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "contents": [
        {
          "id": 1,
          "title": "Hello World",
          "type": "article",
          "status": "published",
          "category_id": 1,
          "user_id": 1,
          "created_at": "2023-01-01T00:00:00Z",
          "updated_at": "2023-01-01T00:00:00Z",
          "published_at": "2023-01-01T00:00:00Z",
          "category": {
            "id": 1,
            "name": "News"
          },
          "user": {
            "id": 1,
            "username": "admin"
          }
        }
      ],
      "total": 1,
      "page": 1,
      "limit": 10
    }
  }
  ```

### 6.2 获取内容详情
- **接口路径**：`GET /contents/:id`
- **接口描述**：获取内容详情
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 1,
      "title": "Hello World",
      "content": "<p>Hello World!</p>",
      "type": "article",
      "status": "published",
      "category_id": 1,
      "user_id": 1,
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-01T00:00:00Z",
      "published_at": "2023-01-01T00:00:00Z",
      "category": {
        "id": 1,
        "name": "News"
      },
      "user": {
        "id": 1,
        "username": "admin"
      },
      "tags": [
        {
          "id": 1,
          "name": "tech"
        }
      ]
    }
  }
  ```

### 6.3 创建内容
- **接口路径**：`POST /contents`
- **接口描述**：创建新内容
- **请求头**：`Authorization: Bearer {token}`
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |--------|------|------|------|
  | title | string | 是 | 标题 |
  | content | string | 是 | 内容 |
  | type | string | 是 | 内容类型 |
  | status | string | 是 | 内容状态 |
  | category_id | number | 是 | 分类ID |
  | tag_ids | array | 否 | 标签ID数组 |
- **请求示例**：
  ```json
  {
    "title": "New Article",
    "content": "<p>This is a new article</p>",
    "type": "article",
    "status": "draft",
    "category_id": 1,
    "tag_ids": [1, 2]
  }
  ```
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 2,
      "title": "New Article",
      "content": "<p>This is a new article</p>",
      "type": "article",
      "status": "draft",
      "category_id": 1,
      "user_id": 1,
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-01T00:00:00Z"
    }
  }
  ```

### 6.4 更新内容
- **接口路径**：`PUT /contents/:id`
- **接口描述**：更新内容
- **请求头**：`Authorization: Bearer {token}`
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |--------|------|------|------|
  | title | string | 否 | 标题 |
  | content | string | 否 | 内容 |
  | status | string | 否 | 内容状态 |
  | category_id | number | 否 | 分类ID |
  | tag_ids | array | 否 | 标签ID数组 |
- **请求示例**：
  ```json
  {
    "title": "Updated Article",
    "content": "<p>This is an updated article</p>",
    "status": "published"
  }
  ```
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 2,
      "title": "Updated Article",
      "content": "<p>This is an updated article</p>",
      "type": "article",
      "status": "published",
      "category_id": 1,
      "user_id": 1,
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-02T00:00:00Z",
      "published_at": "2023-01-02T00:00:00Z"
    }
  }
  ```

### 6.5 删除内容
- **接口路径**：`DELETE /contents/:id`
- **接口描述**：删除内容
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 2
    }
  }
  ```

### 6.6 获取内容版本
- **接口路径**：`GET /contents/:id/versions`
- **接口描述**：获取内容的历史版本
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": [
      {
        "id": 1,
        "content": "<p>Original content</p>",
        "user_id": 1,
        "created_at": "2023-01-01T00:00:00Z",
        "user": {
          "id": 1,
          "username": "admin"
        }
      },
      {
        "id": 2,
        "content": "<p>Updated content</p>",
        "user_id": 1,
        "created_at": "2023-01-02T00:00:00Z",
        "user": {
          "id": 1,
          "username": "admin"
        }
      }
    ]
  }
  ```

### 6.7 回滚内容版本
- **接口路径**：`POST /contents/:id/versions/:version_id/rollback`
- **接口描述**：回滚内容到指定版本
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 1,
      "content": "<p>Original content</p>",
      "updated_at": "2023-01-03T00:00:00Z"
    }
  }
  ```

## 7. 分类接口

### 7.1 获取分类列表
- **接口路径**：`GET /categories`
- **接口描述**：获取分类列表，支持树形结构
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": [
      {
        "id": 1,
        "name": "News",
        "parent_id": null,
        "created_at": "2023-01-01T00:00:00Z",
        "updated_at": "2023-01-01T00:00:00Z",
        "children": [
          {
            "id": 2,
            "name": "Tech News",
            "parent_id": 1,
            "created_at": "2023-01-01T00:00:00Z",
            "updated_at": "2023-01-01T00:00:00Z"
          }
        ]
      }
    ]
  }
  ```

### 7.2 创建分类
- **接口路径**：`POST /categories`
- **接口描述**：创建新分类
- **请求头**：`Authorization: Bearer {token}`
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |--------|------|------|------|
  | name | string | 是 | 分类名称 |
  | parent_id | number | 否 | 父分类ID |
- **请求示例**：
  ```json
  {
    "name": "Sports News",
    "parent_id": 1
  }
  ```
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 3,
      "name": "Sports News",
      "parent_id": 1,
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-01T00:00:00Z"
    }
  }
  ```

### 7.3 更新分类
- **接口路径**：`PUT /categories/:id`
- **接口描述**：更新分类信息
- **请求头**：`Authorization: Bearer {token}`
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |--------|------|------|------|
  | name | string | 否 | 分类名称 |
  | parent_id | number | 否 | 父分类ID |
- **请求示例**：
  ```json
  {
    "name": "Updated Category"
  }
  ```
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 1,
      "name": "Updated Category",
      "parent_id": null,
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-02T00:00:00Z"
    }
  }
  ```

### 7.4 删除分类
- **接口路径**：`DELETE /categories/:id`
- **接口描述**：删除分类
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 3
    }
  }
  ```

## 8. 标签接口

### 8.1 获取标签列表
- **接口路径**：`GET /tags`
- **接口描述**：获取标签列表
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": [
      {
        "id": 1,
        "name": "tech",
        "created_at": "2023-01-01T00:00:00Z",
        "updated_at": "2023-01-01T00:00:00Z"
      },
      {
        "id": 2,
        "name": "sports",
        "created_at": "2023-01-01T00:00:00Z",
        "updated_at": "2023-01-01T00:00:00Z"
      }
    ]
  }
  ```

### 8.2 创建标签
- **接口路径**：`POST /tags`
- **接口描述**：创建新标签
- **请求头**：`Authorization: Bearer {token}`
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |--------|------|------|------|
  | name | string | 是 | 标签名称 |
- **请求示例**：
  ```json
  {
    "name": "finance"
  }
  ```
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 3,
      "name": "finance",
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-01T00:00:00Z"
    }
  }
  ```

### 8.3 更新标签
- **接口路径**：`PUT /tags/:id`
- **接口描述**：更新标签信息
- **请求头**：`Authorization: Bearer {token}`
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |--------|------|------|------|
  | name | string | 是 | 标签名称 |
- **请求示例**：
  ```json
  {
    "name": "technology"
  }
  ```
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 1,
      "name": "technology",
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-02T00:00:00Z"
    }
  }
  ```

### 8.4 删除标签
- **接口路径**：`DELETE /tags/:id`
- **接口描述**：删除标签
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 3
    }
  }
  ```

## 9. 媒体接口

### 9.1 获取媒体列表
- **接口路径**：`GET /media`
- **接口描述**：获取媒体文件列表，支持分页、搜索、过滤
- **请求头**：`Authorization: Bearer {token}`
- **查询参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |--------|------|------|------|
  | page | number | 否 | 页码，默认为1 |
  | limit | number | 否 | 每页数量，默认为10 |
  | search | string | 否 | 搜索关键词 |
  | type | string | 否 | 文件类型 |
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "media": [
        {
          "id": 1,
          "name": "image.jpg",
          "path": "/uploads/image.jpg",
          "type": "image/jpeg",
          "size": 102400,
          "user_id": 1,
          "created_at": "2023-01-01T00:00:00Z"
        }
      ],
      "total": 1,
      "page": 1,
      "limit": 10
    }
  }
  ```

### 9.2 上传媒体
- **接口路径**：`POST /media`
- **接口描述**：上传媒体文件
- **请求头**：`Authorization: Bearer {token}`
- **请求体**：`multipart/form-data`
  | 参数名 | 类型 | 必填 | 描述 |
  |--------|------|------|------|
  | file | file | 是 | 媒体文件 |
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 2,
      "name": "new_image.jpg",
      "path": "/uploads/new_image.jpg",
      "type": "image/jpeg",
      "size": 204800,
      "user_id": 1,
      "created_at": "2023-01-01T00:00:00Z"
    }
  }
  ```

### 9.3 删除媒体
- **接口路径**：`DELETE /media/:id`
- **接口描述**：删除媒体文件
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 2
    }
  }
  ```

## 10. 站点接口

### 10.1 获取站点列表
- **接口路径**：`GET /sites`
- **接口描述**：获取站点列表
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": [
      {
        "id": 1,
        "name": "My Site",
        "domain": "example.com",
        "theme": "default",
        "created_at": "2023-01-01T00:00:00Z",
        "updated_at": "2023-01-01T00:00:00Z"
      }
    ]
  }
  ```

### 10.2 获取站点详情
- **接口路径**：`GET /sites/:id`
- **接口描述**：获取站点详情
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 1,
      "name": "My Site",
      "domain": "example.com",
      "theme": "default",
      "config": {
        "title": "My Website",
        "description": "This is my website"
      },
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-01T00:00:00Z"
    }
  }
  ```

### 10.3 创建站点
- **接口路径**：`POST /sites`
- **接口描述**：创建新站点
- **请求头**：`Authorization: Bearer {token}`
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |--------|------|------|------|
  | name | string | 是 | 站点名称 |
  | domain | string | 是 | 域名 |
  | theme | string | 否 | 主题，默认为default |
  | config | object | 否 | 站点配置 |
- **请求示例**：
  ```json
  {
    "name": "New Site",
    "domain": "newsite.com",
    "theme": "modern",
    "config": {
      "title": "New Website",
      "description": "This is a new website"
    }
  }
  ```
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 2,
      "name": "New Site",
      "domain": "newsite.com",
      "theme": "modern",
      "config": {
        "title": "New Website",
        "description": "This is a new website"
      },
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-01T00:00:00Z"
    }
  }
  ```

### 10.4 更新站点
- **接口路径**：`PUT /sites/:id`
- **接口描述**：更新站点信息
- **请求头**：`Authorization: Bearer {token}`
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |--------|------|------|------|
  | name | string | 否 | 站点名称 |
  | domain | string | 否 | 域名 |
  | theme | string | 否 | 主题 |
  | config | object | 否 | 站点配置 |
- **请求示例**：
  ```json
  {
    "name": "Updated Site",
    "config": {
      "title": "Updated Website",
      "description": "This is an updated website"
    }
  }
  ```
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 1,
      "name": "Updated Site",
      "domain": "example.com",
      "theme": "default",
      "config": {
        "title": "Updated Website",
        "description": "This is an updated website"
      },
      "created_at": "2023-01-01T00:00:00Z",
      "updated_at": "2023-01-02T00:00:00Z"
    }
  }
  ```

### 10.5 删除站点
- **接口路径**：`DELETE /sites/:id`
- **接口描述**：删除站点
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "id": 2
    }
  }
  ```

### 10.6 发布站点
- **接口路径**：`POST /sites/:id/publish`
- **接口描述**：发布站点内容
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "site_id": 1,
      "published_at": "2023-01-01T00:00:00Z"
    }
  }
  ```

## 11. 系统接口

### 11.1 获取系统配置
- **接口路径**：`GET /system/config`
- **接口描述**：获取系统配置
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "site_name": "ZCMS",
      "site_url": "http://localhost:3000",
      "admin_email": "admin@example.com",
      "upload_max_size": 10485760
    }
  }
  ```

### 11.2 更新系统配置
- **接口路径**：`PUT /system/config`
- **接口描述**：更新系统配置
- **请求头**：`Authorization: Bearer {token}`
- **请求参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |--------|------|------|------|
  | site_name | string | 否 | 站点名称 |
  | site_url | string | 否 | 站点URL |
  | admin_email | string | 否 | 管理员邮箱 |
  | upload_max_size | number | 否 | 上传文件最大大小 |
- **请求示例**：
  ```json
  {
    "site_name": "ZCMS System",
    "admin_email": "admin@zcms.com"
  }
  ```
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "site_name": "ZCMS System",
      "site_url": "http://localhost:3000",
      "admin_email": "admin@zcms.com",
      "upload_max_size": 10485760
    }
  }
  ```

### 11.3 获取系统日志
- **接口路径**：`GET /system/logs`
- **接口描述**：获取系统操作日志
- **请求头**：`Authorization: Bearer {token}`
- **查询参数**：
  | 参数名 | 类型 | 必填 | 描述 |
  |--------|------|------|------|
  | page | number | 否 | 页码，默认为1 |
  | limit | number | 否 | 每页数量，默认为10 |
  | type | string | 否 | 日志类型 |
  | user_id | number | 否 | 用户ID |
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "logs": [
        {
          "id": 1,
          "type": "login",
          "message": "User admin logged in",
          "user_id": 1,
          "created_at": "2023-01-01T00:00:00Z",
          "user": {
            "id": 1,
            "username": "admin"
          }
        }
      ],
      "total": 1,
      "page": 1,
      "limit": 10
    }
  }
  ```

### 11.4 创建系统备份
- **接口路径**：`POST /system/backup`
- **接口描述**：创建系统备份
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "backup_id": "20230101000000",
      "backup_path": "/backups/20230101000000.zip",
      "created_at": "2023-01-01T00:00:00Z"
    }
  }
  ```

### 11.5 恢复系统备份
- **接口路径**：`POST /system/backup/:backup_id/restore`
- **接口描述**：恢复系统备份
- **请求头**：`Authorization: Bearer {token}`
- **成功响应**：
  ```json
  {
    "code": 200,
    "message": "success",
    "data": {
      "backup_id": "20230101000000",
      "restored_at": "2023-01-02T00:00:00Z"
    }
  }
  ```