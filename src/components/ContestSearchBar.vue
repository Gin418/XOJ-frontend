<template>
  <!-- 竞赛查询条件：状态筛选 + 名称搜索 + 重置，条件变化即时通知父组件加载 -->
  <div class="contest-search-bar">
    <a-form :model="form" layout="inline">
      <a-form-item field="status">
        <a-select
          v-model="form.status"
          placeholder="竞赛状态"
          :style="{ width: '150px' }"
          allow-clear
        >
          <a-option
            v-for="option in statusOptions"
            :key="option.value"
            :value="option.value"
          >
            {{ option.text }}
          </a-option>
        </a-select>
      </a-form-item>
      <a-form-item field="competitionTitle" style="min-width: 200px">
        <a-input
          v-model="form.competitionTitle"
          placeholder="输入竞赛名称搜索"
          allow-clear
        />
      </a-form-item>
      <a-form-item>
        <a-button @click="doReset"> 重置 </a-button>
      </a-form-item>
    </a-form>
  </div>
</template>

<script setup lang="ts">
import { reactive, watch, defineEmits } from "vue";

const emit = defineEmits<{
  (e: "search", value: { competitionTitle: string; status: string }): void;
}>();

/**
 * 竞赛状态筛选选项
 */
const statusOptions = [
  { value: "NOT_START", text: "待开始" },
  { value: "RUNNING", text: "进行中" },
  { value: "END", text: "已结束" },
];

const form = reactive({
  competitionTitle: "",
  status: "",
});

// 搜索条件变化：即时通知父组件重新加载列表
watch(
  () => [form.competitionTitle, form.status],
  () => {
    emit("search", { ...form });
  }
);

/**
 * 重置查询条件：清空后 watch 同样触发 search，父组件回到第一页加载
 */
const doReset = () => {
  form.competitionTitle = "";
  form.status = "";
};
</script>

<style scoped>
/* 搜索栏容器：与下方表格卡片保持外部间距 */
.contest-search-bar {
  margin-bottom: 16px;
}

/* 搜索控件：白色背景（覆盖 Arco 默认灰色填充，含 hover 态），
   Ant Design outlined 白底风格；背景在内部元素上，需深度选择 */
.contest-search-bar :deep(.arco-input-wrapper),
.contest-search-bar :deep(.arco-input-wrapper:hover),
.contest-search-bar :deep(.arco-select-view),
.contest-search-bar :deep(.arco-select-view:hover),
.contest-search-bar :deep(.arco-btn) {
  background-color: #fff;
}
</style>
