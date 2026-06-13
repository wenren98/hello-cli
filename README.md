# hello-cli-onesimon

一个简单的 Node.js CLI 入门项目，基于 `commander` + `chalk` 构建。

## 安装

```bash
npm install -g hello-cli-onesimon
```

## 使用

```bash
# 默认打招呼
hello-cli
# → Hello, World! 👋

# 指定名字
hello-cli Alice
# → Hello, Alice! 👋

# greet 子命令 + 大写模式
hello-cli greet --shout Bob
# → HELLO, BOB! 👋

# 查看系统信息
hello-cli info

# 查看帮助
hello-cli --help
```

## 本地开发

```bash
# 克隆项目
git clone <your-repo-url>
cd hello-cli

# 安装依赖
npm install

# 本地运行
node bin/index.js

# 全局链接（开发调试用）
npm link
hello-cli
```

## 项目结构

```
hello-cli/
├── bin/
│   └── index.js        # CLI 入口
├── package.json
├── package-lock.json
└── README.md
```

## 技术栈

- [commander](https://github.com/tj/commander.js) — 命令行参数解析
- [chalk](https://github.com/chalk/chalk) — 终端文字上色

## 发布到 npm

```bash
# 登录（需要先在 npmjs.com 注册账号）
npm login --registry https://registry.npmjs.org/

# 发布
npm publish --registry https://registry.npmjs.org/

# 更新版本后重新发布
npm version patch
npm publish --registry https://registry.npmjs.org/
```

## 踩坑记录

### 1. `npm link` 后命令找不到

```
zsh: command not found: hello-cli
```

**原因：** npm 全局 bin 目录不在 PATH 里。

**解决：** 把 npm 全局 bin 路径加到 `~/.zshrc`：

```bash
# 查看你的 npm 全局路径
npm prefix -g

# 加到 ~/.zshrc（路径替换为你自己的）
export PATH="$(npm prefix -g)/bin:$PATH"

# 生效
source ~/.zshrc
```

### 2. `npm login` 报 403 Forbidden

```
403 Forbidden - Public registration is not allowed
```

**原因：** npm 源设置成了国内镜像，镜像站不允许登录。

**解决：** 临时切回官方源：

```bash
npm config set registry https://registry.npmjs.org/
npm login
# 登录完可以切回镜像
npm config set registry https://registry.npmmirror.com/
```

### 3. `npm publish` 报需要两步验证

```
Two-factor authentication or granular access token is required
```

**解决：** 去 https://www.npmjs.com/account 开启 Two-Factor Authentication。

### 4. 包名被占用

```
You do not have permission to publish "hello-cli"
```

**解决：** 换一个未被占用的包名，或使用 scoped 包名 `@username/package-name`。

### 5. Scoped 包发布报 402 Payment Required

```
You must sign up for private packages
```

**原因：** Scoped 包默认是私有的，需要付费。

**解决：** 加 `--access public` 发布为公开包：

```bash
npm publish --access public
```

### 6. Scoped 包发布报 404 Scope not found

```
Scope not found
```

**原因：** 对应的 npm 组织/scope 不存在。

**解决：** 先在 npm 网站创建组织，或直接用普通包名。

## License

ISC
