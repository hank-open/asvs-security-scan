# asvs-security-scan

基于 **OWASP ASVS 5.0.0**（May 2025）的 Claude Code 安全扫描 Skill。

对 Web / App 项目代码进行静态安全扫描，覆盖 17 个安全控制域，输出漏洞清单（含 ASVS 编号、风险等级、代码位置）及修复建议。

## 安装

**方式一：npx（推荐，无需克隆）**

```bash
npx asvs-security-scan
```

**方式二：全局安装**

```bash
npm install -g asvs-security-scan
asvs-security-scan
```

**方式三：克隆安装**

```bash
git clone <this-repo-url>
cd safe
./install.sh
```

安装完成后**重启 Claude Code**，然后输入：

```
/asvs-security-scan
```

或直接说：**"帮我做安全扫描"**

## 覆盖的安全控制域

| 域 | 扫描内容 |
|---|---|
| V1 编码净化 | SQL/XSS/SSRF/XXE/命令注入/反序列化 |
| V2 输入验证 | 服务端验证缺失、业务逻辑绕过 |
| V3 Web 前端 | CSP/HSTS/Cookie 属性/CSRF 防护 |
| V4 API | GraphQL 内省、WebSocket TLS |
| V5 文件处理 | 上传验证、路径遍历 |
| V6 认证 | 弱密码策略、默认账号、暴力破解防护 |
| V7 会话管理 | Session Fixation、超时机制 |
| V8 授权 | IDOR、水平越权 |
| V9 JWT | alg:none、exp 验证、jku 白名单 |
| V11 密码学 | MD5/SHA1 弱哈希、硬编码密钥 |
| V12/V13 通信配置 | HTTP 明文、敏感信息硬编码 |
| V14 数据保护 | PII 加密、localStorage token 存储 |
| V16 日志安全 | 堆栈暴露、日志中的敏感信息 |

## 扫描级别

- **L1**：基础防御层，最关键的高危漏洞
- **L2**：标准安全实践（默认推荐）
- **L3**：高保障要求，适合金融/医疗等高敏感系统

## 输出示例

```
## 安全扫描报告
项目: my-app  扫描级别: L2  日期: 2026-07-31
总计: 🔴 高危 3 项 | 🟡 中危 5 项 | 🔵 低危 2 项

### 🔴 高危漏洞

#### [ASVS 1.2.4] SQL 注入
- 文件: src/db/user.js:42
- 代码: query("SELECT * FROM users WHERE id=" + userId)
- 风险: 攻击者可构造恶意 SQL 读取/篡改数据库
- 修复: 使用参数化查询 query("SELECT * FROM users WHERE id=?", [userId])
```

## 说明

- 本 skill 执行**静态分析**，不发起真实网络请求
- 基于 OWASP ASVS 5.0.0（May 2025）
- 需要 [Claude Code](https://claude.ai/code) CLI
