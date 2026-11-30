# 芯片通识

一套面向零基础读者的中文芯片教程：从半导体、晶体管和逻辑门出发，逐步理解处理器、存储、芯片设计制造、先进封装与前沿计算技术。

## 在线阅读

- GitHub Pages：https://lancecryp.github.io/chip-from-zero/
- 项目仓库：https://github.com/lanceCryp/chip-from-zero

## 本地运行

环境要求：Node.js 22+、pnpm 12+。

```bash
pnpm install
pnpm dev
```

生产构建与本地预览：

```bash
pnpm build
pnpm preview
```

## 项目结构

```text
docs/                    教程 Markdown 源文件
.vitepress/config.ts     站点、导航与 Pages base 配置
.vitepress/theme/        主题样式
.github/workflows/       GitHub Pages 自动部署
```

教程源文件是唯一需要手工维护的内容；`.vitepress/dist` 由构建生成，不应直接编辑。

## 内容维护原则

- 直觉解释与严格定义分开，类比之后说明适用边界。
- 厂商指标注明比较条件，不把不同节点的名称直接横向比较。
- 前沿技术区分规模量产、开始导入、研发验证和远期设想。
- 更新前沿章节时同步检查来源、日期和参考资料页。
