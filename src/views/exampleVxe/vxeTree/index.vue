<template>
  <div>
    <!-- <vxe-table
      border="inner"
      ref="tableRef"
      :column-config="columnConfig"
      :tree-config="treeConfig"
      :row-config="{ keyField: 'id' }"
      :data="tableData"
    >
      <vxe-column field="name" title="Name" tree-node></vxe-column>
    </vxe-table> -->
    <vxe-tree
      transform
      title-field="name"
      key-field="id"
      parent-field="parentId"
      expand-all="true"
      :data="tableData"
    ></vxe-tree>
  </div>
</template>
<script lang="ts" setup>
import { ref, reactive } from "vue";
import flatData from "@/api/treeData/flat_data.ts";
const expandConfig = ref({ expandAll: true });
interface RowVO {
  id: number;
  parentId: number | null;
  name: string;
  type: string;
  size: number;
  date: string;
}

const tableRef = ref<VxeTableInstance<RowVO>>();

const columnConfig = reactive<VxeTablePropTypes.ColumnConfig>({
  resizable: true,
});

const treeConfig = reactive<VxeTablePropTypes.TreeConfig>({
  transform: true,
  rowField: "id",
  parentField: "parentId",
  expandAll: true,
});
const tableData = ref<RowVO[]>(flatData);
const toggleExpandChangeEvent: VxeTableEvents.ToggleTreeExpand = (params) => {
  const $table = tableRef.value;
  if ($table) {
    const { row, expanded } = params;
    console.log(
      "节点展开事件",
      expanded,
      "获取父节点：",
      $table.getParentRow(row)
    );
  }
};

const getTreeExpansionEvent = () => {
  const $table = tableRef.value;
  if ($table) {
    const treeExpandRecords = $table.getTreeExpandRecords();
    VxeUI.modal.alert(treeExpandRecords.length);
  }
};

const expandAllEvent = () => {
  const $table = tableRef.value;
  if ($table) {
    $table.setAllTreeExpand(true);
  }
};

const clearExpandEvent = () => {
  const $table = tableRef.value;
  if ($table) {
    $table.clearTreeExpand();
  }
};
</script>
