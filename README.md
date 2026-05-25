# 🧰 实用工具箱

一个功能丰富的前端工具集合，通过 GitHub Pages 部署，纯静态、无后端依赖。

## 工具列表

| 工具 | 功能 |
|------|------|
| 🎲 随机数生成 | 整数/小数随机数，可设范围、数量、不重复、小数精度 |
| ⏰ 时间戳 | Unix 时间戳与日期时间互转，支持北京时间/UTC |
| 🔑 UUID 生成 | 批量生成 UUID v4，支持大写/无连字符 |
| 💰 个税计算器 | 2025 版个税计算（含五险一金、专项附加扣除） |
| 🔐 密码生成器 | 可定制字符集的安全密码生成，带熵值强度评估 |
| 🔄 Base64 | Base64 编码/解码，支持中文 |
| 📋 JSON 格式化 | JSON 美化、压缩、验证 |
| ✏️ 文字计数 | 字符/字数/行数/段落/中英文统计 |
| 🎨 颜色转换 | HEX / RGB / HSL 互转，颜色预览 |
| 🔗 URL 编码 | URL 编码/解码（含完整编码和组件编码） |

## 部署到 GitHub Pages

### 方式一：直接推送

```bash
# 在你的 GitHub 仓库中
git clone git@github.com:你的用户名/你的仓库.git
# 将 index.html 复制到仓库根目录
cp /path/to/tools-website/index.html .
git add index.html
git commit -m "add tools website"
git push

# 在仓库 Settings → Pages → 选择 main 分支 / (root)
```

### 方式二：独立项目

1. 在 GitHub 上创建一个新仓库，例如 `tools`
2. 将本文件夹内容推送上去
3. 在仓库 Settings → Pages → 选择 main 分支，目录选 / (root)
4. 访问 `https://你的用户名.github.io/tools/`

## 特性

- 🌗 明暗主题切换（自动保存偏好）
- 📱 移动端自适应，带侧栏/汉堡菜单
- 📋 一键复制结果
- ⚡ 纯前端，零依赖，无后端
- 🎨 简洁现代设计

## 本地预览

直接在浏览器打开 `index.html` 即可使用，无需任何构建工具。
