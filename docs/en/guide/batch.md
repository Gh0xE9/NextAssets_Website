# Batch operations

Asset, task, project and node lists all support multi-select. Filters that should accept more than one value now do. The screenshots below are from the current UI.

## Selecting rows

Tick a row at the left of the table, or use the header checkbox to select the page. Hold Shift and click another row to select the range between the two clicks. A selection bar then appears above the list, for example:

- **Assets**: export, tags and batch delete.
- **Tasks**: pause, resume, retry, cancel, and delete dispatched tasks. You will be asked to confirm; a running task is cancelled first, then deleted. The task record and scan logs are removed, while discovered assets stay in Asset Center. Long names and target lists in Task Center are truncated, with the full text on hover.
- **Projects and nodes**: the batch actions those lists provide, including delete.

<Shot src="/images/ops/assets-selected-zh.png" alt="Assets selected" caption="Checkboxes and the batch action bar in Asset Center." />

<Shot src="/images/ops/tasks-selected-zh.png" alt="Tasks selected" caption="The action bar after selecting several tasks." />

<div class="na-shot-grid">
<figure>

![Projects selected](/images/ops/projects-selected-zh.png)

<figcaption>Multi-select on the project list</figcaption>
</figure>
<figure>

![Nodes selected](/images/ops/nodes-selected-zh.png)

<figcaption>Multi-select on the node list</figcaption>
</figure>
</div>

Confirm the selection before you delete. Batch delete cannot be undone.

If a node still has unfinished tasks, a normal delete skips that node. When you need to remove it anyway, confirm **Force-delete and requeue**: the node is removed even if work is still running, and the unfinished work is requeued onto other online nodes and resumed from its checkpoint. Use force-delete only when you intend to take that node out of service.

## Multi-value filters

Project, status and node filters in Task Center accept several values at once. You can, for example, list running or interrupted tasks across two projects.

## Target nodes on a new task

The node picker on the new-task wizard is also multi-value:

- Select none (0) and the platform assigns online nodes automatically.
- Select one node to pin the task to that node.
- Select two or more, or turn on the shard toggle, and the targets are split across those nodes.

<Shot src="/images/ops/task-nodes-multiselect-zh.png" alt="Multi-node picker on a new task" caption="Pick one or more nodes when creating a task, or leave the picker empty for automatic assignment." />
