# 口算天天练 - 部署指南

## 你只需要一个账号：GitHub

全程约 **5 分钟**，完全免费，无需翻墙。

---

## 第一步：注册 Vercel

1. 打开 https://vercel.com
2. 点 **Sign Up** → 选 **Continue with GitHub**
3. 如果没有 GitHub 账号，先去 https://github.com 注册（邮箱即可，1分钟）
4. 授权登录

---

## 第二步：创建仓库并上传代码

1. 打开 https://github.com → 右上角 **+** → **New repository**
2. Repository name: `math-drill`，选 **Public**，点 **Create repository**
3. 进入仓库页面，点 **uploading an existing file**
4. 把 `math-drill` 文件夹里所有文件拖进去，点 **Commit changes**

---

## 第三步：部署到 Vercel

1. 回到 https://vercel.com → 点 **New Project**
2. 选择刚上传的 `math-drill` 仓库 → 点 **Import**
3. 在配置页面找到 **Storage** 标签，点 **KV** → **Create**，创建一个 KV 数据库
   - Name: `MATH_KV`
   - Region: 选默认即可
4. 回到项目设置，确保 KV 已关联到项目
5. 点 **Deploy**，等 1 分钟

---

## 第四步：拿到网址

部署完成后你会得到一个网址，像：
```
https://math-drill-xxxxx.vercel.app
```

## 使用方式

### 🧒 孩子做题（外婆手机微信打开）
```
https://你的域名.vercel.app
```
打开 → 输名字 → 做50题 → 自动保存

### 👨‍👩‍👧 家长查成绩（你的手机/电脑）
```
https://你的域名.vercel.app/parent
```
查看打卡日历、正确率趋势、点击日期看每道错题

---

## 给外婆用的小技巧

微信里发这个格式更方便：
```
🌟 口算天天练
点下面链接，让孩子每天练50道口算～
https://你的域名.vercel.app?name=孩子名字
```

加了 `?name=孩子名字` 可以自动填好名字，不用每次都输入。

---

## 常见问题

**Q: 要钱吗？**
A: 完全免费。Vercel 免费版：100GB 带宽、KV 256MB 存储、每天3万次读写。每天做题只需要几次读写。

**Q: 数据安全吗？**
A: 数据存在 Vercel KV，仅你一个人能访问。
