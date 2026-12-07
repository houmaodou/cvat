// Copyright (C) CVAT.ai Corporation
//
// SPDX-License-Identifier: MIT

/**
 * Pattern-based replacements for English copy that contains dynamic values.
 *
 * Each entry is anchored to the whole normalized text (whitespace collapsed and
 * trimmed). The regex is matched against the normalized text, so patterns must
 * account for single spaces between words.
 *
 * Replacements may be either:
 * - a string containing `$1`, `$2`, ... capture group references, or
 * - a function that receives the RegExpMatchArray and returns the Chinese text.
 */

export interface TranslationPattern {
    pattern: RegExp;
    replacement: string | ((match: RegExpMatchArray) => string);
}

const nouns: Record<string, string> = {
    task: '任务',
    tasks: '任务',
    job: '作业',
    jobs: '作业',
    project: '项目',
    projects: '项目',
    label: '标签',
    labels: '标签',
    annotation: '标注',
    annotations: '标注',
    file: '文件',
    files: '文件',
};

const patterns: TranslationPattern[] = [
    // utils/modals.ts
    {
        pattern: /^You are going to move (\d+) (\w+)s to the ([^\.]+)\. Would you like to\?$/,
        replacement: '你将移动 $1 个 $2 到 $3。是否继续？',
    },
    {
        pattern: /^You are going to move the (\w+) #(\d+) to the ([^\.]+)\. Would you like to\?$/,
        replacement: '你将移动 $1 #$2 到 $3。是否继续？',
    },

    // components/export-dataset/export-dataset-modal.tsx
    // 数据集专用模式必须排在通用复数模式之前，否则会被 "jobs as dataset"+"s" 抢先匹配
    {
        pattern: /^Export (\d+) ([\w\s]+)s as datasets$/,
        replacement: (m) => `导出 ${m[1]} 个${nouns[m[2] as string] || (m[2] as string)}为数据集`,
    },
    {
        pattern: /^Export ([\w\s]+) as a dataset$/,
        replacement: '导出 $1 为数据集',
    },

    // components/export-backup/export-backup-modal.tsx
    {
        pattern: /^Export (\d+) ([\w\s]+)s$/,
        replacement: (m) => `导出 ${m[1]} 个${nouns[m[2] as string] || (m[2] as string)}`,
    },
    {
        pattern: /^Export ([\w\s]+) #(\d+)$/,
        replacement: '导出 $1 #$2',
    },

    // components/requests-page/actions-menu.tsx
    {
        pattern: /^Canceling request #(\d+) \((\d+)\/(\d+)\)$/,
        replacement: '正在取消请求 #$1 ($2/$3)',
    },

    // components/requests-page/request-card.tsx
    {
        pattern: /^Project #(\d+)$/,
        replacement: '项目 #$1',
    },
    {
        pattern: /^Task #(\d+)$/,
        replacement: '任务 #$1',
    },
    {
        pattern: /^Job #(\d+)$/,
        replacement: '作业 #$1',
    },
    {
        pattern: /^Started by ([^ ]+) on (.+)$/,
        replacement: '由 $1 于 $2 开始',
    },
    {
        pattern: /^Expires on (.+)$/,
        replacement: '过期时间：$1',
    },
    {
        pattern: /^Finished on (.+)$/,
        replacement: '完成时间：$1',
    },

    // components/import-dataset/import-dataset-modal.tsx
    {
        pattern: /^Select ([\w\s]+) format$/,
        replacement: '选择 $1 格式',
    },

    // components/jobs-page/distribute-jobs-modal.tsx
    {
        pattern: /^Distribute (\d+) jobs$/,
        replacement: '分配 $1 个作业',
    },

    // components/common/cvat-table.tsx
    {
        pattern: /^Search across fields: (.+)$/,
        replacement: '跨字段搜索：$1',
    },

    // components/common/resource-card.tsx
    {
        pattern: /^ID: (\d+)$/,
        replacement: 'ID：$1',
    },

    // components/file-manager/remote-browser.tsx
    {
        pattern: /^Default prefix "([^"]+)" is used$/,
        replacement: '默认前缀 “$1” 已使用',
    },

    // components/annotation-page/standard-workspace/controls-side-bar/setup-tag-popover.tsx
    {
        pattern: /^Press ([^ ]+) to add a tag again$/,
        replacement: '按 $1 再次添加标签',
    },

    // components/annotation-page/standard-workspace/controls-side-bar/draw-shape-popover.tsx
    {
        pattern: /^Press ([^ ]+) to draw again$/,
        replacement: '按 $1 再次绘制',
    },

    // components/annotation-page/standard-workspace/objects-side-bar/object-item-buttons.tsx
    {
        pattern: /^Go to previous keyframe ([^ ]+)$/,
        replacement: '跳到上一关键帧 $1',
    },
    {
        pattern: /^Go to next keyframe ([^ ]+)$/,
        replacement: '跳到下一关键帧 $1',
    },
    {
        pattern: /^Switch lock property ([^ ]+)$/,
        replacement: '切换锁定属性 $1',
    },
    {
        pattern: /^Switch occluded property ([^ ]+)$/,
        replacement: '切换遮挡属性 $1',
    },
    {
        pattern: /^Switch pinned property ([^ ]+)$/,
        replacement: '切换固定属性 $1',
    },
    {
        pattern: /^Switch hidden property ([^ ]+)$/,
        replacement: '切换隐藏属性 $1',
    },
    {
        pattern: /^Switch outside property ([^ ]+)$/,
        replacement: '切换外部属性 $1',
    },
    {
        pattern: /^Switch keyframe property ([^ ]+)$/,
        replacement: '切换关键帧属性 $1',
    },

    // components/annotation-page/standard-workspace/objects-side-bar/objects-list-header.tsx
    {
        pattern: /^Switch lock property for all ([^ ]+)$/,
        replacement: '为所有对象切换锁定属性 $1',
    },
    {
        pattern: /^Switch hidden property for all ([^ ]+)$/,
        replacement: '为所有对象切换隐藏属性 $1',
    },

    // components/annotation-page/standard-workspace/objects-side-bar/object-item-menu.tsx
    {
        pattern: /^Cut the shape into two parts ([^ ]+)$/,
        replacement: '将形状切成两部分 $1',
    },

    // components/annotation-page/top-bar/player-buttons.tsx
    {
        pattern: /^Go back with a step ([^ ]+)$/,
        replacement: '后退一步 $1',
    },
    {
        pattern: /^Play ([^ ]+)$/,
        replacement: '播放 $1',
    },
    {
        pattern: /^Pause ([^ ]+)$/,
        replacement: '暂停 $1',
    },
    {
        pattern: /^Go next with a step ([^ ]+)$/,
        replacement: '前进一步 $1',
    },

    // components/annotation-page/top-bar/player-navigation.tsx
    {
        pattern: /^Delete the frame ([^ ]+)$/,
        replacement: '删除帧 $1',
    },
    {
        pattern: /^Press ([^ ]+) to focus here$/,
        replacement: '按 $1 聚焦此处',
    },
    {
        pattern: /^Search frame by name ([^ ]+)$/,
        replacement: '按名称搜索帧 $1',
    },

    // components/annotation-page/canvas/views/canvas3d/canvas-wrapper3D.tsx
    {
        pattern: /^Rotate camera up ([^ ]+)$/,
        replacement: '向上旋转相机 $1',
    },
    {
        pattern: /^Rotate camera left ([^ ]+)$/,
        replacement: '向左旋转相机 $1',
    },
    {
        pattern: /^Rotate camera down ([^ ]+)$/,
        replacement: '向下旋转相机 $1',
    },
    {
        pattern: /^Rotate camera right ([^ ]+)$/,
        replacement: '向右旋转相机 $1',
    },
    {
        pattern: /^Move camera up ([^ ]+)$/,
        replacement: '向上移动相机 $1',
    },
    {
        pattern: /^Zoom camera in ([^ ]+)$/,
        replacement: '放大相机 $1',
    },
    {
        pattern: /^Move camera down ([^ ]+)$/,
        replacement: '向下移动相机 $1',
    },
    {
        pattern: /^Move camera left ([^ ]+)$/,
        replacement: '向左移动相机 $1',
    },
    {
        pattern: /^Zoom camera out ([^ ]+)$/,
        replacement: '缩小相机 $1',
    },
    {
        pattern: /^Move camera right ([^ ]+)$/,
        replacement: '向右移动相机 $1',
    },

    // components/annotation-page/canvas/views/canvas2d/brush-tools.tsx
    {
        pattern: /^Finish ([^ ]+)$/,
        replacement: '完成 $1',
    },
    {
        pattern: /^Continue ([^ ]+)$/,
        replacement: '继续 $1',
    },
    {
        pattern: /^Brush tool ([^ ]+)$/,
        replacement: '画笔工具 $1',
    },
    {
        pattern: /^Eraser tool ([^ ]+)$/,
        replacement: '橡皮擦工具 $1',
    },
    {
        pattern: /^Polygon tool ([^ ]+)$/,
        replacement: '多边形工具 $1',
    },
    {
        pattern: /^Polygon remove tool ([^ ]+)$/,
        replacement: '多边形移除工具 $1',
    },
    {
        pattern: /^Hide mask ([^ ]+)$/,
        replacement: '隐藏掩码 $1',
    },

    // components/annotation-page/canvas/views/canvas2d/canvas-wrapper.tsx
    {
        pattern: /^Open layer stack\. Current layer (\d+)$/,
        replacement: '打开图层栈。当前图层 $1',
    },

    // components/annotation-page/attribute-annotation-workspace/attribute-annotation-sidebar/object-switcher.tsx
    {
        pattern: /^Previous object ([^ ]+)$/,
        replacement: '上一个对象 $1',
    },
    {
        pattern: /^Next object ([^ ]+)$/,
        replacement: '下一个对象 $1',
    },

    // components/annotation-page/attribute-annotation-workspace/attribute-annotation-sidebar/attribute-switcher.tsx
    {
        pattern: /^Previous attribute ([^ ]+)$/,
        replacement: '上一个属性 $1',
    },
    {
        pattern: /^Next attribute ([^ ]+)$/,
        replacement: '下一个属性 $1',
    },

    // audio components
    {
        pattern: /^Loop interval playback \(on\) ([^ ]+)$/,
        replacement: '循环播放区间（开） $1',
    },
    {
        pattern: /^Loop interval playback ([^ ]+)$/,
        replacement: '循环播放区间 $1',
    },
    {
        pattern: /^Cursor ([^ ]+)$/,
        replacement: '光标 $1',
    },
    {
        pattern: /^Play interval as range ([^ ]+)$/,
        replacement: '按范围播放区间 $1',
    },
    {
        pattern: /^Set playback to interval start ([^ ]+)$/,
        replacement: '将播放设置为区间起点 $1',
    },
    {
        pattern: /^Set playback to interval end ([^ ]+)$/,
        replacement: '将播放设置为区间终点 $1',
    },
    {
        pattern: /^Unlock interval ([^ ]+)$/,
        replacement: '解锁区间 $1',
    },
    {
        pattern: /^Lock interval ([^ ]+)$/,
        replacement: '锁定区间 $1',
    },
    {
        pattern: /^Unpin interval ([^ ]+)$/,
        replacement: '取消固定区间 $1',
    },
    {
        pattern: /^Pin interval ([^ ]+)$/,
        replacement: '固定区间 $1',
    },
    {
        pattern: /^Show interval ([^ ]+)$/,
        replacement: '显示区间 $1',
    },
    {
        pattern: /^Hide interval ([^ ]+)$/,
        replacement: '隐藏区间 $1',
    },
    {
        pattern: /^Switch lock for all ([^ ]+)$/,
        replacement: '为所有切换锁定 $1',
    },
    {
        pattern: /^Switch pin for all ([^ ]+)$/,
        replacement: '为所有切换固定 $1',
    },
    {
        pattern: /^Switch hidden for all ([^ ]+)$/,
        replacement: '为所有切换隐藏 $1',
    },
    {
        pattern: /^Source: (.+)$/,
        replacement: '来源：$1',
    },
    {
        pattern: /^Switch audio label to ([^ ]+)$/,
        replacement: '切换音频标签为 $1',
    },
    {
        pattern: /^Change the label to ([^ ]+) for the active audio region$/,
        replacement: '将活动音频区域的标签更改为 $1',
    },
    {
        pattern: /^Items: (\d+)$/,
        replacement: '项目数：$1',
    },
    {
        pattern: /^Change ([^ ]+) color$/,
        replacement: '更改 $1 颜色',
    },
    {
        pattern: /^Save current changes ([^ ]+)$/,
        replacement: '保存当前更改 $1',
    },
    {
        pattern: /^Undo: ([^ ]+) ([^ ]+)$/,
        replacement: '撤销：$1 $2',
    },
    {
        pattern: /^Redo: ([^ ]+) ([^ ]+)$/,
        replacement: '重做：$1 $2',
    },

    // reducers/notifications-reducer.ts
    {
        pattern: /^Export ([\w\s]+) for ([\w#]+) (\d+) is finished\.$/,
        replacement: '$1 导出已完成，针对 $2 $3。',
    },
    {
        pattern: /^Export ([\w\s]+) for ([\w#]+) (\d+) has been uploaded to cloud storage\.$/,
        replacement: '$1 导出已上传到云存储，针对 $2 $3。',
    },
    {
        pattern: /^Could not export the ([\w#]+) №(\d+)$/,
        replacement: '无法导出 $1 №$2',
    },
    {
        pattern: /^Backup for the ([\w#]+) (\d+) is finished\.$/,
        replacement: '$1 $2 的备份已完成。',
    },
    {
        pattern: /^Backup for the ([\w#]+) (\d+) has been uploaded to cloud storage\.$/,
        replacement: '$1 $2 的备份已上传到云存储。',
    },
    {
        pattern: /^The ([\w#]+) has been restored successfully\.$/,
        replacement: '$1 已成功恢复。',
    },
    {
        pattern: /^Could not restore ([\w#]+) backup\.$/,
        replacement: '无法恢复 $1 备份。',
    },
    {
        pattern: /^Could not delete the \[task #(\d+)\]\(\/tasks\/(\d+)\)$/,
        replacement: '无法删除 [任务 #$1](/tasks/$2)',
    },
    {
        pattern: /^Could not update the \[task #(\d+)\]\(\/tasks\/(\d+)\)$/,
        replacement: '无法更新 [任务 #$1](/tasks/$2)',
    },
    {
        pattern: /^Could not transfer the \[task #(\d+)\]\(\/tasks\/(\d+)\) to the new workspace$/,
        replacement: '无法将 [任务 #$1](/tasks/$2) 转移到新的工作区',
    },
    {
        pattern: /^Consensus \[job #(\d+)\]\(\/tasks\/(\d+)\/jobs\/(\d+)\) has been merged$/,
        replacement: '共识 [作业 #$1](/tasks/$2/jobs/$3) 已合并',
    },
    {
        pattern: /^Consensus jobs in the \[task #(\d+)\]\(\/tasks\/(\d+)\) have been merged$/,
        replacement: '共识 [任务 #$1](/tasks/$2) 中的作业已合并',
    },
    {
        pattern: /^Could not merge the \[job #(\d+)\]\(\/tasks\/(\d+)\/jobs\/(\d+)\)$/,
        replacement: '无法合并 [作业 #$1](/tasks/$2/jobs/$3)',
    },
    {
        pattern: /^Could not merge the \[task #(\d+)\]\(\/tasks\/(\d+)\)$/,
        replacement: '无法合并 [任务 #$1](/tasks/$2)',
    },
    {
        pattern: /^Could not delete \[project #(\d+)\]\(\/project\/(\d+)\)$/,
        replacement: '无法删除 [项目 #$1](/project/$2)',
    },
    {
        pattern: /^Could not update the \[project #(\d+)\]\(\/projects\/(\d+)\)$/,
        replacement: '无法更新 [项目 #$1](/projects/$2)',
    },
    {
        pattern: /^Could not transfer the \[project #(\d+)\]\(\/projects\/(\d+)\) to the new workspace$/,
        replacement: '无法将 [项目 #$1](/projects/$2) 转移到新的工作区',
    },
    {
        pattern: /^Fetching inference status for the \[task #(\d+)\]\(\/tasks\/(\d+)\)$/,
        replacement: '正在获取 [任务 #$1](/tasks/$2) 的推理状态',
    },
    {
        pattern: /^Could not infer model for the \[task #(\d+)\]\(\/tasks\/(\d+)\)$/,
        replacement: '无法为 [任务 #$1](/tasks/$2) 推理模型',
    },
    {
        pattern: /^Could not cancel model inference for the \[task #(\d+)\]\(\/tasks\/(\d+)\)$/,
        replacement: '无法取消 [任务 #$1](/tasks/$2) 的模型推理',
    },
    {
        pattern: /^Could not receive frame (\d+)$/,
        replacement: '无法接收帧 $1',
    },
    {
        pattern: /^Could not upload annotations for the \[job (\d+)\]\(\/tasks\/(\d+)\/jobs\/(\d+)\)$/,
        replacement: '无法为 [作业 $1](/tasks/$2/jobs/$3) 上传标注',
    },
    {
        pattern: /^Could not submit review for the job (\d+)$/,
        replacement: '无法为作业 $1 提交审核',
    },
    {
        pattern: /^Could not update cloud storage #(\d+)$/,
        replacement: '无法更新云存储 #$1',
    },
    {
        pattern: /^Could not delete cloud storage (\d+)$/,
        replacement: '无法删除云存储 $1',
    },
    {
        pattern: /^Could not fetch content for cloud storage #(\d+)$/,
        replacement: '无法获取云存储 #$1 的内容',
    },
    {
        pattern: /^Could not fetch cloud storage #(\d+) status$/,
        replacement: '无法获取云存储 #$1 状态',
    },
    {
        pattern: /^Could not fetch preview for cloud storage #(\d+)$/,
        replacement: '无法获取云存储 #$1 的预览',
    },
    {
        pattern: /^Could not create organization ([^ ]+)$/,
        replacement: '无法创建组织 $1',
    },
    {
        pattern: /^Could not update organization "([^"]+)"$/,
        replacement: '无法更新组织 “$1”',
    },
    {
        pattern: /^Could not activate organization ([^ ]+)$/,
        replacement: '无法激活组织 $1',
    },
    {
        pattern: /^Could not remove organization ([^ ]+)$/,
        replacement: '无法移除组织 $1',
    },
    {
        pattern: /^Could not invite this member "([^"]+)" to the organization$/,
        replacement: '无法邀请成员 “$1” 加入组织',
    },
    {
        pattern: /^Could not remove member "([^"]+)" from the organization$/,
        replacement: '无法将成员 “$1” 从组织中移除',
    },
    {
        pattern: /^Could not assign role "([^"]+)" to the user "([^"]+)"$/,
        replacement: '无法将角色 “$1” 分配给用户 “$2”',
    },
    {
        pattern: /^Could not delete the job #(\d+)$/,
        replacement: '无法删除作业 #$1',
    },

    // actions/csv-export-actions.ts
    {
        pattern: /^Exporting ([\w\s]+): (\d+) of (\d+)$/,
        replacement: '正在导出 $1：$2 / $3',
    },

    // actions/models-actions.ts
    {
        pattern: /^Inference status for the task (\d+) is ([^\.]+)\. (.+)$/,
        replacement: '任务 $1 的推理状态为 $2。$3',
    },

    // components/annotation-page/standard-workspace/objects-side-bar/labels-list.tsx
    {
        pattern: /^Label "([^"]+)" cannot be applied to every selected object$/,
        replacement: '标签 “$1” 无法应用到所有选中对象',
    },
    {
        pattern: /^Default label has been changed to "([^"]+)"$/,
        replacement: '默认标签已更改为 “$1”',
    },

    // components/annotation-page/standard-workspace/controls-side-bar/controls-side-bar.tsx
    {
        pattern: /^Select at least two objects to group$/,
        replacement: '至少选择两个对象进行编组',
    },
    {
        pattern: /^Selected objects are already in the same group$/,
        replacement: '选中对象已在同一组中',
    },
    {
        pattern: /^No selected objects are grouped$/,
        replacement: '没有选中对象在编组中',
    },

    // components/annotation-page/canvas/views/context-image/hooks/use-3d-camera-ray.tsx
    {
        pattern: /^The interval is too long to fully fit\. Showing its beginning instead\.$/,
        replacement: '区间太长无法完全显示，仅显示开头部分。',
    },
// ----- 补：CLI 首轮遗漏的高频插值文案（人工审校后追加） -----
    {
        // components/annotation-page/top-bar/player-navigation.tsx:130
        pattern: /^Do you want to delete frame #(\d+)\?$/,
        replacement: '要删除第 $1 帧吗？',
    },
    {
        // components/annotation-page/review/issue-dialog.tsx:102
        pattern: /^The issue\s?(\d+) will be deleted\.$/,
        replacement: '问题 $1 将被删除。',
    },
    {
        // projects/tasks/jobs actions-menu.tsx
        pattern: /^The (project|task|job) (\d+) will be deleted$/,
        replacement: (m) => `${{ project: '项目', task: '任务', job: '作业' }[m[1] as string] || (m[1] as string)} ${m[2]} 将被删除`,
    },
    {
        pattern: /^Deleting (project|task|job) #(\d+) \((\d+)\/(\d+)\)$/,
        replacement: (m) => `正在删除${{ project: '项目', task: '任务', job: '作业' }[m[1] as string] || (m[1] as string)} #${m[2]}（${m[3]}/${m[4]}）`,
    },
    {
        pattern: /^Delete (\d+) selected (projects|tasks|jobs)$/,
        replacement: (m) => `删除选中的 ${m[1]} 个${{ projects: '项目', tasks: '任务', jobs: '作业' }[m[2] as string] || (m[2] as string)}`,
    },
    {
        // actions/annotation-actions.ts:2190
        pattern: /^Required frame (\d+) is out of the current job$/,
        replacement: '所需帧 $1 不在当前作业范围内',
    },
    {
        pattern: /^Label with ID (\d+), was not found$/,
        replacement: '未找到 ID 为 $1 的标签',
    },
    {
        // components/export-csv-button-hoc.tsx:81
        pattern: /^Successfully exported (\d+) (\w+) to (.+)$/,
        replacement: '已成功导出 $1 个 $2 到 $3',
    },
    {
        // components/cvat-app.tsx:258
        pattern: /^The browser you are using is (.+) (.+) based on (.+)\.$/,
        replacement: '你使用的浏览器是 $1 $2，内核为 $3。',
    },
    {
        // components/cvat-app.tsx:266
        pattern: /^The operating system is (.+)$/,
        replacement: '操作系统是 $1',
    },
    {
        // components/import-dataset/import-dataset-modal.tsx:500
        pattern: /^(.+) import was started for (.+)\.$/,
        replacement: (m) => `${m[1]} 的导入已开始，对象为 ${m[2]}。`,
    },
    {
        pattern: /^(.+) import started$/,
        replacement: '导入已开始：$1',
    },
    // ----- 补：任务/请求/组织列表的状态与元信息 -----
    {
        pattern: /^Enqueued by (.+) on (.+)$/,
        replacement: '由 $1 于 $2 提交',
    },
    {
        pattern: /^Created by (.+) on (.+)$/,
        replacement: '由 $1 于 $2 创建',
    },
    {
        pattern: /^Created by (.+)$/,
        replacement: '创建者：$1',
    },
    {
        pattern: /^Last updated (.+)$/,
        replacement: '最后更新：$1',
    },
    {
        pattern: /^Status: (.+)$/,
        replacement: '状态：$1',
    },
    {
        pattern: /^Pending: (\d+) ?$/,
        replacement: '待处理：$1',
    },
    {
        pattern: /^Progress: (\d+) ?$/,
        replacement: '进行中：$1',
    },
    {
        pattern: /^Completed: (\d+) ?$/,
        replacement: '已完成：$1',
    },
    {
        pattern: /^Updating assignee for (project|task|job) #(\d+) \((\d+)\/(\d+)\)$/,
        replacement: (m) => `正在更新${{ project: '项目', task: '任务', job: '作业' }[m[1] as string] || (m[1] as string)} #${m[2]} 的负责人（${m[3]}/${m[4]}）`,
    },
    {
        pattern: /^Suitable tracker with ID (\d+) not found in tracker list$/,
        replacement: '在跟踪器列表中找不到 ID 为 $1 的匹配跟踪器',
    },
    {
        pattern: /^Couldn't fetch the (project|task|job) (\d+) (.+)$/,
        replacement: (m) => `无法获取${{ project: '项目', task: '任务', job: '作业' }[m[1] as string] || (m[1] as string)} ${m[2]}：${m[3]}`,
    },
    {
        pattern: /^Select and press (.+) to reset a group\.$/,
        replacement: '选择并按 $1 重置分组。',
    },
];

export default patterns;
