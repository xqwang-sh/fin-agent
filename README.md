# 金融智能体设计与应用课程网站

这是《金融智能体设计与应用》微课程的静态课程网站原型，基于申报书与 `syllabus.qmd` 搭建。

## 内容结构

- 课程概览：课程定位、团队、学时、资源建设方向
- Agent 场景地图：10 类金融智能体与本课程重点场景
- 8 周教学安排：每周主题、产物与能力目标
- 项目工作台：Agent Card、Data Card、Skill Prompt、Quality Check 的轻量生成提示
- 考核与资源：过程评价、最终项目评分、课程资源包

## 本地运行

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

Netlify 发布目录为 `dist`，配置见 `netlify.toml`。
