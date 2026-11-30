# 批量操作

资产、任务、项目和节点列表都支持多选，筛选条件里该多选的下拉框也已改为多值。下面的截图来自当前界面。

## 列表中的多选

在表格左侧勾选一行，或使用表头中的全选。按住 Shift 再点击另一行，会选中两次点击之间的范围。选中后，列表上方出现操作条，例如：

- **资产**：导出、打标签、批量删除。
- **任务**：暂停、恢复、重试、取消，以及删除。
- **项目、节点**：批量删除等列表提供的操作。

<Shot src="/images/ops/assets-selected-zh.png" alt="资产多选" caption="资产中心的勾选与批量操作条。" />

<Shot src="/images/ops/tasks-selected-zh.png" alt="任务多选" caption="任务中心选中多条任务后的操作条。" />

<div class="na-shot-grid">
<figure>

![项目多选](/images/ops/projects-selected-zh.png)

<figcaption>项目列表中的多选</figcaption>
</figure>
<figure>

![节点多选](/images/ops/nodes-selected-zh.png)

<figcaption>节点列表中的多选</figcaption>
</figure>
</div>

删除前请确认选中的对象。批量删除不可恢复。

## 多值筛选

任务中心的项目、状态和节点筛选支持同时选择多个值。例如可以同时查看两个项目里、状态为「运行中」或「已中断」的任务。

## 新建任务时的节点选择

创建任务时，目标节点选择也是多值的：

- 不选（0 个）由平台自动分配在线节点。
- 只选 1 个，任务会固定在该节点上。
- 选 2 个或更多，或打开分片开关，目标会在这些节点之间拆分。

<Shot src="/images/ops/task-nodes-multiselect-zh.png" alt="新建任务时的多节点选择" caption="新建任务时可以选择一个或多个节点，或留空自动分配。" />
