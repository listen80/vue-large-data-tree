// 演示用的大数量树数据：按层级给可读的业务化名称，id 保持稳定唯一。
const DEPTH_LABELS = ["部门", "业务线", "项目组", "模块", "任务", "子任务", "附件"];

const createData = (maxDept = 6, count = 10, curDept = 0) => {
  const label = DEPTH_LABELS[curDept] || "节点";
  if (curDept < maxDept) {
    return Array(count)
      .fill(curDept)
      .map((curDept, index) => ({
        name: `${label} ${index + 1}`,
        id: `${label}-${curDept}-${index}`,
        children: createData(maxDept, count, curDept + 1),
      }));
  } else {
    return [];
  }
};

export const getTreeData = (maxDept, count, curDept) => Promise.resolve(createData(maxDept, count, curDept));
