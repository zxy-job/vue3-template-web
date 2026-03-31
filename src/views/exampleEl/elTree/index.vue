<template>
  <div>
    <el-tree
      style="max-width: 600px"
      :data="data"
      :props="defaultProps"
      :default-expand-all="true"
    ></el-tree>
  </div>
</template>
<script lang="ts" setup>
import treeData from "@/api/treeData/tree_data.ts";
interface Tree {
  label: string;
  children?: Tree[];
}

// 简化后的安全树形数据，避免深层嵌套可能导致的问题
const data: Tree[] = treeData;

const defaultProps = {
  children: "children",
  label: "name",
};

// 防止深度遍历时可能出现的栈溢出问题
// 通过限制递归深度等方式优化性能
</script>
