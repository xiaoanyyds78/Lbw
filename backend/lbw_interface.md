# 接口记录（按执行顺序追加，禁止覆盖已有内容）

> 统一响应格式：`{ "code": 0, "msg": "提示信息", "data": {...} }`，code=0 成功，非 0 失败。

## 2026-12-04 · 健康检查接口

- 接口路径：`/api/health`
- HTTP 方法：`GET`
- 请求参数：无

请求示例：

```
GET http://localhost:8602/api/health
```

响应格式（JSON 示例）：

```json
{
  "code": 0,
  "msg": "服务正常",
  "data": {
    "status": "ok",
    "service": "乐学喵接口服务",
    "time": "2026-12-04T06:00:09.183Z"
  }
}
```

- 修改时间：2026-12-04

## 2026-12-04 · 数据库连接测试接口

- 接口路径：`/api/database/connect`
- HTTP 方法：`POST`
- 请求参数（JSON Body）：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| user | string | 是 | MySQL 用户名，页面默认 root |
| password | string | 是 | MySQL 密码 |

请求示例：

```json
{
  "user": "root",
  "password": "******"
}
```

响应格式（成功示例）：

```json
{
  "code": 0,
  "msg": "数据库连接成功",
  "data": {
    "host": "localhost",
    "user": "root",
    "version": "8.0.xx"
  }
}
```

响应格式（失败示例）：

```json
{
  "code": 500,
  "msg": "数据库连接失败：Access denied for user 'root'@'localhost'",
  "data": null
}
```

- 修改时间：2026-12-04

## 2026-12-04 · 业务接口（个人 / 课程 / 刷题 / 模考）

> 说明：当前课程作业统一使用默认用户 userId=1，用户身份由服务端确定，前端无需传 userId；失败统一返回 `code` 非 0 并带 `msg`。

### GET /api/profile

- 接口路径：`/api/profile`
- HTTP 方法：`GET`
- 请求参数：无

响应格式（JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取个人资料成功",
  "data": {
    "id": 1,
    "name": "柳博文",
    "phone": "13800138000",
    "avatar": "柳",
    "points": 1280,
    "signDays": 23,
    "courseCount": 6,
    "appointmentCount": 3,
    "weeklyTask": 5,
    "testCount": 12,
    "todayDone": 18,
    "accuracy": 82.5,
    "wrongCount": 32,
    "aiTodayDone": 128,
    "aiAccuracy": 87.0,
    "aiWrong": 23,
    "cartCount": 0
  }
}
```

- 修改时间：2026-12-04

### POST /api/profile/sign

- 接口路径：`/api/profile/sign`
- HTTP 方法：`POST`
- 请求参数：无（Body 可为空）

响应格式（JSON 示例）：

```json
{ "code": 0, "msg": "签到成功", "data": { "signDays": 24, "points": 1281 } }
```

- 修改时间：2026-12-04

### GET /api/courses

- 接口路径：`/api/courses`
- HTTP 方法：`GET`
- 请求参数（Query）：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| category | string | 是 | 课程分类：home / free / system / mine |
| subject | string | 否 | 学科筛选：逻辑 / 数学 / 写作 / 英语，传「全部」或省略表示不筛选 |

请求示例：

```
GET http://localhost:8602/api/courses?category=free&subject=数学
```

响应格式（JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取课程列表成功",
  "data": {
    "list": [
      {
        "id": 201,
        "category": "free",
        "subject": "数学",
        "title": "【免费】管综数学零基础入门班",
        "description": "名师带你从零开始",
        "teacher": "陈老师",
        "coverText": "数学基础30讲",
        "coverClass": "lbw_cover-1",
        "coverSub": "免费",
        "meta": "8.6万人学过",
        "progress": 35,
        "chapterDone": 35,
        "chapterTotal": 100,
        "badge": "免费",
        "kind": "normal",
        "validUntil": null,
        "sort": 1
      }
    ],
    "total": 1
  }
}
```

- 修改时间：2026-12-04

### GET /api/courses/:id/chapters

- 接口路径：`/api/courses/:id/chapters`
- HTTP 方法：`GET`
- 请求参数：

| 参数 | 位置 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| id | Path | number | 是 | 课程编号 |
| stage | Query | string | 否 | 阶段：基础阶段 / 强化阶段 / 冲刺阶段，省略表示全部 |

请求示例：

```
GET http://localhost:8602/api/courses/101/chapters?stage=基础阶段
```

响应格式（JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取课程章节成功",
  "data": {
    "course": { "id": 101, "title": "28经综VIP协议班", "progress": 45, "chapterDone": 45, "chapterTotal": 100 },
    "list": [
      { "id": 1, "courseId": 101, "stage": "基础阶段", "name": "1.1 直言命题及其推理", "duration": "45分钟", "status": "done", "sort": 1 },
      { "id": 3, "courseId": 101, "stage": "基础阶段", "name": "1.3 联言命题与选言命题", "duration": "48分钟", "status": "current", "sort": 3 }
    ]
  }
}
```

- 修改时间：2026-12-04

### GET /api/home/cards

- 接口路径：`/api/home/cards`
- HTTP 方法：`GET`
- 请求参数：无

响应格式（JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取首页卡片成功",
  "data": {
    "list": [
      { "id": 1, "title": "免费课", "numText": "20节", "cardClass": "lbw_service-1", "linkPage": "免费课.html", "sort": 1 }
    ]
  }
}
```

- 修改时间：2026-12-04

### GET /api/practice/modules

- 接口路径：`/api/practice/modules`
- HTTP 方法：`GET`
- 请求参数（Query）：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| subject | string | 否 | 逻辑 / 数学 / 写作 / 英语，省略或「全部」表示不筛选 |
| mode | string | 否 | stage（分阶练习）/ special（专项练习），省略或 all 表示全部 |

响应格式（JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取刷题模块成功",
  "data": {
    "list": [
      { "id": 1, "subject": "逻辑", "mode": "stage", "title": "形式逻辑基础", "done": 86, "total": 120, "icon": "🧩", "sort": 1 }
    ],
    "total": 1
  }
}
```

- 修改时间：2026-12-04

### GET /api/practice/questions

- 接口路径：`/api/practice/questions`
- HTTP 方法：`GET`
- 请求参数：无

响应格式（JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取推荐题目成功",
  "data": {
    "list": [
      { "id": 1, "subject": "逻辑", "difficulty": "中等", "content": "某公司招聘...以下哪项一定为真？", "sort": 1 }
    ]
  }
}
```

- 修改时间：2026-12-04

### GET /api/exams

- 接口路径：`/api/exams`
- HTTP 方法：`GET`
- 请求参数：无

响应格式（JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取模考列表成功",
  "data": {
    "list": [
      {
        "id": 1,
        "title": "2027管综万人模考（第一场）",
        "signCount": 12860,
        "examTime": "2026-12-12 08:30",
        "duration": 180,
        "questionCount": 55,
        "score": 200,
        "isFree": 1,
        "isSigned": 1,
        "sort": 1
      }
    ]
  }
}
```

- 修改时间：2026-12-04

### POST /api/exams/:id/sign

- 接口路径：`/api/exams/:id/sign`
- HTTP 方法：`POST`
- 请求参数：Path 参数 id 为模考编号，无 Body

请求示例：

```
POST http://localhost:8602/api/exams/2/sign
```

响应格式（JSON 示例）：

```json
{
  "code": 0,
  "msg": "报名成功",
  "data": { "id": 2, "title": "2027管综万人模考（第二场）", "signCount": 9021, "isSigned": 1 }
}
```

- 修改时间：2026-12-04

## 2026-12-04 · 消息与地址接口

### GET /api/messages

- 接口路径：`/api/messages`
- HTTP 方法：`GET`
- 请求参数（Query）：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 否 | all（默认）/ system（系统通知）/ course（课程提醒）/ interaction（互动消息） |

响应格式（JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取消息列表成功",
  "data": {
    "list": [
      {
        "id": 1,
        "type": "system",
        "title": "双十二课程优惠开启",
        "content": "全场系统课立减300元，活动截止12月12日",
        "timeText": "10分钟前",
        "isRead": 0,
        "createdAt": "2026-12-04T02:10:00.000Z"
      }
    ],
    "unreadCount": 4
  }
}
```

- 修改时间：2026-12-04

### PUT /api/messages/:id/read

- 接口路径：`/api/messages/:id/read`
- HTTP 方法：`PUT`
- 请求参数：Path 参数 id 为消息编号，无 Body

响应格式（JSON 示例）：

```json
{ "code": 0, "msg": "消息已读", "data": { "id": 1, "unreadCount": 3 } }
```

- 修改时间：2026-12-04

### PUT /api/messages/read-all

- 接口路径：`/api/messages/read-all`
- HTTP 方法：`PUT`
- 请求参数：无

响应格式（JSON 示例）：

```json
{ "code": 0, "msg": "全部消息已读", "data": { "unreadCount": 0 } }
```

- 修改时间：2026-12-04

### GET /api/addresses

- 接口路径：`/api/addresses`
- HTTP 方法：`GET`
- 请求参数：无（默认地址排在最前）

响应格式（JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取地址列表成功",
  "data": {
    "list": [
      {
        "id": 1,
        "name": "柳博文",
        "phone": "13800138000",
        "detail": "北京市海淀区中关村大街1号",
        "isDefault": 1,
        "createdAt": "2026-11-20T02:00:00.000Z"
      }
    ],
    "total": 8
  }
}
```

- 修改时间：2026-12-04

### POST /api/addresses

- 接口路径：`/api/addresses`
- HTTP 方法：`POST`
- 请求参数（JSON Body）：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| name | string | 是 | 收货人姓名 |
| phone | string | 是 | 11 位手机号 |
| detail | string | 是 | 详细地址，至少 5 个字 |
| isDefault | boolean | 否 | 是否设为默认地址 |

请求示例：

```json
{
  "name": "张三",
  "phone": "13900139000",
  "detail": "上海市徐汇区漕溪北路88号",
  "isDefault": false
}
```

响应格式（JSON 示例）：

```json
{
  "code": 0,
  "msg": "新增收货地址成功",
  "data": { "id": 9, "name": "张三", "phone": "13900139000", "detail": "上海市徐汇区漕溪北路88号", "isDefault": 0 }
}
```

失败示例（校验不通过）：

```json
{ "code": 400, "msg": "请填写正确的11位手机号", "data": null }
```

- 修改时间：2026-12-04

### PUT /api/addresses/:id

- 接口路径：`/api/addresses/:id`
- HTTP 方法：`PUT`
- 请求参数：Path 参数 id 为地址编号；Body 同新增（name、phone、detail、isDefault）

请求示例：

```json
{
  "name": "张三",
  "phone": "13900139000",
  "detail": "上海市徐汇区漕溪北路100号",
  "isDefault": true
}
```

响应格式（JSON 示例）：

```json
{
  "code": 0,
  "msg": "修改收货地址成功",
  "data": { "id": 9, "name": "张三", "phone": "13900139000", "detail": "上海市徐汇区漕溪北路100号", "isDefault": 1 }
}
```

- 修改时间：2026-12-04

### PUT /api/addresses/:id/default

- 接口路径：`/api/addresses/:id/default`
- HTTP 方法：`PUT`
- 请求参数：Path 参数 id 为地址编号，无 Body

响应格式（JSON 示例）：

```json
{
  "code": 0,
  "msg": "已设为默认地址",
  "data": { "id": 3, "name": "柳博文", "isDefault": 1 }
}
```

- 修改时间：2026-12-04

### DELETE /api/addresses/:id

- 接口路径：`/api/addresses/:id`
- HTTP 方法：`DELETE`
- 请求参数：Path 参数 id 为地址编号，无 Body

响应格式（JSON 示例）：

```json
{ "code": 0, "msg": "删除收货地址成功", "data": { "id": 9 } }
```

- 修改时间：2026-12-04

## 2026-12-04 · 资产 / 图书 / 圈子 / 客服接口

### GET /api/downloads

- 接口路径：`/api/downloads`
- HTTP 方法：`GET`
- 请求参数（Query）：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 否 | all（默认）/ video / pdf / doc 等文件类型 |

响应格式（JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取下载列表成功",
  "data": {
    "list": [
      {
        "id": 1,
        "fileName": "逻辑基础班第一讲.mp4",
        "fileType": "video",
        "sizeText": "128.5MB",
        "sizeMb": 128.5,
        "downloadDate": "2026-12-01",
        "status": "done",
        "progress": 100
      }
    ],
    "totalSizeMb": 862.4
  }
}
```

- 修改时间：2026-12-04

### DELETE /api/downloads

- 接口路径：`/api/downloads`
- HTTP 方法：`DELETE`
- 请求参数：无（清空当前用户全部下载缓存）

响应格式（JSON 示例）：

```json
{ "code": 0, "msg": "缓存已清理", "data": { "deleted": 8, "totalSizeMb": 0 } }
```

- 修改时间：2026-12-04

### GET /api/certificates

- 接口路径：`/api/certificates`
- HTTP 方法：`GET`
- 请求参数：无

响应格式（JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取证书列表成功",
  "data": {
    "list": [
      {
        "id": 1,
        "title": "管综逻辑基础结业证书",
        "name": "柳博文",
        "coverEmoji": "🏆",
        "coverClass": "lbw_cert-1",
        "getDate": "2026-11-15",
        "certNo": "LXM-2026-0001",
        "sort": 1
      }
    ],
    "count": 8
  }
}
```

- 修改时间：2026-12-04

### GET /api/distribution

- 接口路径：`/api/distribution`
- HTTP 方法：`GET`
- 请求参数：无

响应格式（JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取分销收益成功",
  "data": {
    "totalIncome": 1218.07,
    "withdrawable": 1152.7,
    "inviteCount": 2,
    "orderCount": 6,
    "records": [
      {
        "id": 1,
        "friendName": "小李",
        "action": "order",
        "amount": 598.0,
        "commission": 59.8,
        "status": "settled",
        "createdAt": "2026-12-02T03:20:00.000Z"
      }
    ]
  }
}
```

- 修改时间：2026-12-04

### POST /api/distribution/withdraw

- 接口路径：`/api/distribution/withdraw`
- HTTP 方法：`POST`
- 请求参数：无（对已结算佣金发起提现，低于 100 元不允许提现）

响应格式（成功示例）：

```json
{ "code": 0, "msg": "提现申请成功，T+1到账", "data": { "amount": 1152.7 } }
```

响应格式（失败示例）：

```json
{ "code": 400, "msg": "可提现金额不足100元，暂不能提现", "data": null }
```

- 修改时间：2026-12-04

### GET /api/books

- 接口路径：`/api/books`
- HTTP 方法：`GET`
- 请求参数（Query）：

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| category | string | 否 | all（默认）/ 教材 / 真题 / 预测 / 套装 |
| keyword | string | 否 | 书名或作者关键词，支持模糊搜索 |

请求示例：

```
GET http://localhost:8602/api/books?category=教材&keyword=数学
```

响应格式（JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取图书列表成功",
  "data": {
    "list": [
      {
        "id": 1,
        "title": "管综数学高分指南（2027版）",
        "author": "陈剑 编著",
        "coverText": "数学分册",
        "coverClass": "lbw_cover-a",
        "salesText": "月销1.2万+",
        "price": 59.8,
        "originPrice": 79.8,
        "category": "教材",
        "isHot": 1,
        "sort": 1
      }
    ],
    "total": 1
  }
}
```

- 修改时间：2026-12-04

### POST /api/books/:id/cart

- 接口路径：`/api/books/:id/cart`
- HTTP 方法：`POST`
- 请求参数：Path 参数 id 为图书编号，无 Body

响应格式（JSON 示例）：

```json
{ "code": 0, "msg": "已加入购物车", "data": { "id": 1, "cartCount": 1 } }
```

- 修改时间：2026-12-04

### GET /api/circles

- 接口路径：`/api/circles`
- HTTP 方法：`GET`
- 请求参数：无

响应格式（JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取圈子列表成功",
  "data": {
    "joined": [
      { "id": 1, "name": "管综上岸交流群", "avatarText": "管", "avatarClass": "lbw_ava-1", "memberText": "2.3万人", "postText": "今日新帖36", "isJoined": 1, "isRecommend": 0, "sort": 1 }
    ],
    "recommend": [
      { "id": 5, "name": "逻辑思维训练圈", "avatarText": "逻", "avatarClass": "lbw_ava-5", "memberText": "6800人", "postText": "每日一题", "isJoined": 0, "isRecommend": 1, "sort": 5 }
    ],
    "total": 8
  }
}
```

- 修改时间：2026-12-04

### POST /api/circles/:id/join

- 接口路径：`/api/circles/:id/join`
- HTTP 方法：`POST`
- 请求参数：Path 参数 id 为圈子编号，无 Body

响应格式（JSON 示例）：

```json
{
  "code": 0,
  "msg": "加入圈子成功",
  "data": { "id": 5, "name": "逻辑思维训练圈", "isJoined": 1, "isRecommend": 0 }
}
```

- 修改时间：2026-12-04

### GET /api/faqs

- 接口路径：`/api/faqs`
- HTTP 方法：`GET`
- 请求参数：无

响应格式（JSON 示例）：

```json
{
  "code": 0,
  "msg": "获取常见问题成功",
  "data": {
    "list": [
      { "id": 1, "question": "课程可以退款吗？", "answer": "购买后7天内且学习进度低于10%可申请退款。", "sort": 1 }
    ]
  }
}
```

- 修改时间：2026-12-04
