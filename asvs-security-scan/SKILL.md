# Skill: asvs-security-scan

## Trigger Conditions
- 用户执行 `/asvs-security-scan`
- 用户说"帮我做安全扫描"、"扫描漏洞"、"检查安全问题"、"security audit"
- 用户说"按照 OWASP 检查"、"ASVS 安全检查"
- 用户提供代码目录并要求安全审计

## Purpose
基于 OWASP ASVS 5.0.0 标准，对 Web/App 项目代码进行静态安全扫描，
覆盖 17 个安全控制域，输出漏洞清单（含 ASVS 编号、风险等级、位置）
及对应修复建议。

---

## Workflow

### Phase 1 — 确定扫描目标
询问用户：
- 扫描目录路径（默认当前目录）
- 扫描级别：L1（基础）/ L2（标准，默认）/ L3（高保障）
- 技术栈（可选，帮助精准扫描，如 Node.js/Python/Java/Go）

### Phase 2 — 项目结构探测
使用 Bash + find 探测项目结构：
- 识别语言 / 框架（package.json / requirements.txt / pom.xml / go.mod）
- 列出关键文件类型（.env、配置文件、路由定义、认证模块）
- 统计代码规模，决定扫描深度

### Phase 3 — 分域安全扫描（按 ASVS 5.0 章节）
依次对以下控制域执行 grep / Read / Bash 检测，每域输出发现项：

**V1 编码与净化（注入防御）**
- SQL 注入：检测字符串拼接 SQL、缺少参数化查询
- XSS：检测 innerHTML/dangerouslySetInnerHTML 未净化输出
- SSRF：检测未经验证的外部 URL 请求
- XXE：检测 XML 解析器是否禁用外部实体
- 命令注入：检测 exec/spawn/system 使用用户输入
- 反序列化：检测不安全的反序列化调用

**V2 输入验证与业务逻辑**
- 检测服务端是否缺少输入验证（仅依赖客户端验证）
- 检测业务逻辑流程是否可绕过

**V3 Web 前端安全**
- 安全响应头：CSP、HSTS、X-Content-Type-Options、Referrer-Policy
- Cookie 安全属性：Secure、HttpOnly、SameSite
- CSRF 防护：检测状态变更操作是否有 anti-CSRF token 或 SameSite

**V4 API 与 Web 服务**
- GraphQL 内省是否在生产环境开启
- WebSocket 是否使用 WSS
- HTTP 方法限制

**V5 文件处理**
- 文件上传：检测 MIME 类型验证、文件扩展名白名单、路径遍历
- 文件存储路径是否使用用户输入（LFI/RFI 风险）

**V6 认证**
- 密码策略：最小长度、禁止弱密码
- 默认账号（admin/root/sa）是否存在
- 暴力破解防护：rate limiting / lockout
- 密码明文存储检测

**V7 会话管理**
- Session token 是否使用 CSPRNG 生成（至少 128 bits 熵）
- 登录后是否重新生成 Session ID（防 Session Fixation）
- Session 超时机制

**V8 授权**
- IDOR（不安全直接对象引用）：检测对象访问前是否验证所有权
- 水平越权：数据查询是否绑定当前用户
- 服务端是否依赖客户端传入的角色/权限信息

**V9 JWT / 自包含 Token**
- JWT 是否允许 alg:none
- 是否验证 exp/nbf claims
- jku/x5u header 是否验证来源白名单

**V11 密码学**
- 弱哈希算法：MD5/SHA1 用于密码存储
- 硬编码密钥/secret
- 弱随机数生成（Math.random 用于安全场景）

**V12/V13 通信与配置**
- HTTP 明文传输敏感数据
- 敏感信息硬编码（API Key、数据库密码）
- 调试模式/详细错误信息在生产环境开启
- .env 文件是否被提交到版本控制

**V14 数据保护**
- 敏感数据（PII）是否加密存储
- localStorage 中存储 token/密码

**V16 日志与错误处理**
- 堆栈跟踪是否暴露给用户
- 日志中是否记录密码/token 等敏感信息

### Phase 4 — 汇总报告
输出结构化 Markdown 报告，格式如下：

```
## 安全扫描报告
**项目**: xxx  **扫描级别**: L2  **日期**: YYYY-MM-DD
**总计**: 🔴 高危 N 项 | 🟡 中危 N 项 | 🔵 低危 N 项

---
### 🔴 高危漏洞

#### [ASVS 1.2.4] SQL 注入
- **文件**: src/db/user.js:42
- **代码**: `query("SELECT * FROM users WHERE id=" + userId)`
- **风险**: 攻击者可构造恶意 SQL 语句，读取/篡改/删除数据库
- **修复建议**: 使用参数化查询
  ```js
  // 修复后
  query("SELECT * FROM users WHERE id = ?", [userId])
  ```
- **参考**: OWASP SQL Injection Prevention Cheat Sheet

---
### 📊 ASVS 合规矩阵
| 控制域 | L1 | L2 | 状态 |
|--------|----|----|------|
| V1 编码净化 | ✅ | ⚠️ | 2项待修复 |
| V3 Web 前端安全 | ✅ | ✅ | 通过 |
...
```

### Phase 5 — 修复建议汇总
按优先级列出修复清单（高危优先），每项包含：
- ASVS 编号和标题
- 受影响文件和行号
- 具体修复代码示例
- 预估修复复杂度（低/中/高）

## Output Format
Markdown 格式安全报告，包含：
- 执行摘要（漏洞统计）
- 分级漏洞详情（代码位置 + 修复建议）
- ASVS 合规矩阵
- 优先修复清单

## Dependencies
- **Bash**: 文件搜索、grep 扫描、项目结构探测
- **Read**: 读取关键文件内容进行深度分析
- **Explore / Agent(subagent_type=Explore)**: 大型代码库的广度搜索

## Notes
- 本 skill 执行静态分析，不进行动态渗透测试（不发送 HTTP 请求攻击目标）
- 扫描结果为辅助参考，关键业务建议配合人工审计
- 基于 OWASP ASVS 5.0.0（May 2025）标准
- L1 = 基础防御层，L2 = 标准安全实践（默认），L3 = 高保障要求
