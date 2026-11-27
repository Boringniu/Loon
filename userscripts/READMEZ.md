# Boringniu 油猴脚本库

统一管理 Tampermonkey 脚本及公共资源。

## 公共资源

- `js/helper.js`：通用 JavaScript 工具库
- `css/common.css`：通用 CSS 样式

## 脚本模板

- `template.user.js`：新脚本开发模板
- `update-test.user.js`：自动更新测试脚本

## 网站分类

- `sites/youtube/`：YouTube 脚本
- `sites/google/`：Google 脚本
- `sites/telegram/`：Telegram 网页版脚本

## 开发规范

1. 每个正式脚本独立保存。
2. 每个脚本使用独立版本号。
3. 配置 `@updateURL` 和 `@downloadURL`。
4. 公共功能优先调用 `helper.js`。
5. 公共样式优先使用 `common.css`。
6. 脚本统一存放在对应网站目录。
