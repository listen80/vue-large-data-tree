# vue-large-data-tree

Vue 树形控件示例：面向多层级数据的勾选树，支持**父子联动、半选状态、关键字过滤**与选中项收集。Vue 2 + vue-cli，无第三方树组件库。

## 预览

<https://listen80.github.io/vue-large-data-tree/dist/index.html>（构建产物在 `dist/`；根路径为 README 介绍页）

## 功能

- **父子联动**：勾选父节点全选/取消所有子节点；子节点选中状态反向汇总到父节点。
- **半选状态**：子节点部分选中时，父节点显示半选（`$checked` / `$total` 计数）。
- **关键字过滤**：按节点名称过滤可见叶子节点，保留匹配路径。
- **选中收集**：可获取选中节点对象数组或 id 数组，支持只取叶子节点。

## 目录结构

```
vue-large-data-tree/
├── src/
│   ├── App.vue            # 演示页：加载 mock 树数据、调用树组件
│   ├── main.js
│   ├── mock.js            # 递归生成多层级测试数据（深度 × 每层数量）
│   └── Tree/
│       ├── index.vue      # 树组件入口：数据装配、勾选/过滤/选中收集
│       ├── tree.js        # 纯逻辑：父子联动、半选计算、选中收集、过滤
│       └── components/    # 展开箭头、复选框、节点、节点列表
├── public/
└── dist/                  # 生产构建产物
```

## 本地运行

```bash
npm install

# 开发模式（vue-cli-service，端口 9006）
npm run serve

# 生产构建到 dist/
npm run build

# 代码检查
npm run lint
```

## 核心逻辑（`Tree/tree.js`）

| 方法 | 说明 |
| --- | --- |
| `collectSonNodeFlag(data, parent, selectedMap, keyword)` | 递归挂载父子引用、计算勾选/总数、按关键字标记叶子可见性 |
| `calcSonNode(data, flag)` | 勾选/取消时向下递归刷新所有子节点 |
| `calcParentNode(data)` | 子节点变化后向上递归汇总父节点半选/全选 |
| `getSelected / getSelectedIds` | 收集选中节点对象 / id（可只取叶子） |
| `getSelectedMap` | 生成 `id → true` 选中映射 |
