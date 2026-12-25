# Yanqi Dai’s Homepage

[yanqidai.github.io](https://yanqidai.github.io/) 由 GitHub Pages 和 Jekyll 构建。更新个人信息、论文、实习、奖项时，编辑 [`_data/homepage.yml`](_data/homepage.yml) 即可。页面按各列表在文件中的顺序显示。

## 个人信息

在 `profile` 下维护以下字段。

| 字段 | 用途 |
| --- | --- |
| `name`、`name_zh`、`initials` | 英文名、中文名、标志替代文本 |
| `role`、`institution` | 身份与学校 |
| `hero_intro`、`availability` | 研究简介与求职信息。删除 `availability` 可隐藏整行 |
| `about.heading`、`about.paragraphs` | 点击 More about me 后显示的详细简介 |
| `email`、`contact_intro`、`social_links` | 邮件、联系说明和社交账号。设置 `hero: true` 的链接也会显示在首屏 |
| `image`、`background_image` | 头像和全景背景的站内相对路径 |
| `site_url`、`description`、`footer_year` | 不带末尾斜杠的站点地址、搜索和分享简介、页脚年份 |

简介字段可使用简单的 HTML 标签，例如 `<strong>June 2027</strong>`。邮件入口设置 `email: true`，自动复用 `profile.email`。其他入口填写 `url`。首屏图标由 `icon` 指定，可选 `mail`、`scholar`、`github`。

## 主页栏目

### 论文

在 `papers.items` 中增加、删除或调整顺序：

```yaml
- venue: "ICLR 2026"
  short_name: "Paper Name"
  topic: "RL for Reasoning"
  artwork: "images/papers/example.webp"
  thumbnail: "images/papers/example-sm.webp"
  figure: "Figure 1"
  artwork_alt: "The model uses a shared encoder and a separate decoder for each task."
  title: "Full Paper Title"
  authors: "Author A, Author B, Author C*"
  highlight: "Optional highlight text"
  links:
    - label: "Paper"
      url: "https://example.com/paper"
    - label: "Code"
      url: "https://github.com/example/repository"
```

`topic` 会自动加入筛选器，相同主题共用一个选项。当前的三个主题为 `RL for Reasoning`、`Large Multimodal Models` 和 `Multi-Task Learning`。标题自动链接到 `Paper`，作者列表中与 `profile.name` 匹配的姓名会加粗。`highlight` 和不需要的链接均可省略。

配图取自论文原文。裁切时保留图例、坐标轴和子图标记，去掉页面正文和页边空白。按原始比例保存，网页会自动适配。

- `artwork` 指向高清图。省略时左侧显示项目简称。
- `thumbnail` 可选，适合文件较大的图片。省略时列表直接使用高清图。
- `artwork_ratio` 可选，用于设置缩略图容器的宽高比，默认为 `5 / 3`。上下拼接的图片可以用 `4 / 3`。
- `figure` 填原文图号或章节名，`artwork_alt` 用英文简述图意。点击缩略图可以查看说明、放大或打开原尺寸图片。关闭 JavaScript 时，图片链接直接打开高清图。

MathForge 的配图将原文公式和英文简述排在上半部分，下半部分保留原文指令框。其余配图直接裁自原文。作者与论文标题见首页各条目。

| 项目 | 原文位置 | 图示内容 |
| --- | --- | --- |
| MathForge | [第 3 页公式（3）至（6）](https://arxiv.org/pdf/2601.20614#page=3) 和 [第 5 页第 3.2 节](https://arxiv.org/pdf/2601.20614#page=5) | DGPO 优化目标、组内优势、问题权重及 Core Instructions for Multi-Aspect Question Reformulation |
| VisATB | [第 3895 页图 2](https://doi.org/10.1145/3774904.3792371) | 任务权重计算与训练流程，© 2026 Yanqi Dai et al.，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| MMRole | [第 2 页图 1](https://arxiv.org/pdf/2408.04203v2#page=2) | 数据集构建与角色扮演评测 |
| Awaker2.5-VL | [第 4 页图 1](https://arxiv.org/pdf/2411.10669#page=4) | 标准混合专家结构 |
| IGB | [第 499 页图 2](https://proceedings.mlr.press/v216/dai23a/dai23a.pdf#page=4) | IGBv2 在多任务学习中动态分配损失权重的框架 |

### 实习或工作经历

在 `experience.items` 中填写：

```yaml
- period: "May 2026 — Present"
  location: "Beijing"
  role: "Algorithm Intern"
  team: "VLM Pretraining Team"
  organization: "Company Name"
```

### 荣誉与奖项

在 `awards.items` 中填写：

```yaml
- title: "Award Name"
  organization: "University or Organization"
  year: "2026"
```

没有颁发单位时可以省略 `organization`。

## 站点结构与资源

- `index.html` 定义页面结构和 Liquid 模板。`assets/home.css` 管理布局和主题。`assets/home.js` 提供论文筛选、原图预览、简介弹窗、导航及邮箱复制功能。
- `_includes/theme.html` 初始化主页主题。首次访问跟随系统，手动切换后保存在本地。`_includes/icon.html` 保存 SVG 图标，站点标志为 `assets/mark.svg`。
- `images/yanqidai.jpg` 是正方形头像。`images/alpine.webp` 基于原有雪山照片制作，左右边缘会按窗口裁切。`images/papers/` 存放论文原图和缩略图。
- 本地字体 [Inter](https://github.com/rsms/inter) 和 [Source Serif 4](https://github.com/adobe-fonts/source-serif) 采用 SIL Open Font License 1.1，授权文件见 [assets/fonts](assets/fonts/)。
- [Apple Layout](https://developer.apple.com/design/human-interface-guidelines/layout) 与 [Material 3 Canonical layout examples](https://m3.material.io/foundations/layout/canonical-examples/overview) 是布局参考。宽屏并排显示简介和照片。窗口缩窄或字号放大后，辅助信息移到主内容下方，导航收进菜单。

## 本地预览

因为 `index.html` 包含 Liquid，直接双击文件不会解析 YAML。安装了 Jekyll 时，在仓库根目录运行：

```bash
jekyll serve
```

然后访问：

```text
http://127.0.0.1:4000
```

保存主页数据、页面模板或样式后，Jekyll 会自动重新生成页面。停止预览时按 `Ctrl+C`。

## 发布到 GitHub Pages

本地预览无误后，将改动提交并推送到 `master` 分支即可发布。

```bash
git add _data/homepage.yml _includes/ assets/ index.html README.md images/
git commit -m "Update site content"
git push
```

推送会触发 GitHub Pages 构建。Jekyll 会读取 `_data/homepage.yml`，根据 `index.html` 模板生成主页。

## YAML 编辑注意事项

- 使用空格缩进，不要使用 Tab。
- 同一层级保持相同缩进；本项目使用两个空格。
- 列表中的每一项以 `-` 开头。
- 建议用双引号包裹文本，尤其是包含 `:`、`#` 或特殊符号的内容。
- 日期建议保留为带引号的字符串。
