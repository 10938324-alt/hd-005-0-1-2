<script setup>
import { computed } from 'vue';
import CommunitySelector from './components/CommunitySelector.vue';
import Leaderboard from './components/Leaderboard.vue';
import ToolDetail from './components/ToolDetail.vue';
import ToolFilters from './components/ToolFilters.vue';
import ToolForm from './components/ToolForm.vue';
import ToolList from './components/ToolList.vue';
import { useToolBoard } from './composables/useToolBoard';
import { COMMUNITIES } from './constants/toolOptions';

const {
  selectedCommunity,
  filters,
  selectedToolId,
  filteredTools,
  selectedTool,
  stats,
  leaderboard,
  setCommunity,
  addTool,
  updateStatus,
  addReview,
  clearFilters,
  restoreDemoData
} = useToolBoard();

const currentCommunityLabel = computed(() => {
  const found = COMMUNITIES.find((c) => c.value === selectedCommunity.value);
  return found ? found.label : '全部社区';
});

const isGlobalView = computed(() => selectedCommunity.value === 'all');

function handleReview(target, review) {
  if (!selectedTool.value) return;
  addReview(selectedTool.value.id, target, review);
}
</script>

<template>
  <main class="app-shell">
    <header class="hero">
      <div>
        <p>社区共享工具站</p>
        <h1>让闲置工具在邻里之间流动起来</h1>
      </div>
      <div class="header-actions">
        <CommunitySelector v-model="selectedCommunity" />
        <button class="ghost-button" type="button" @click="restoreDemoData">恢复示例数据</button>
      </div>
    </header>

    <div class="community-banner" :class="{ 'global-view': isGlobalView }">
      <span v-if="isGlobalView">🌍 当前查看：<strong>全部社区</strong> · 点击右上角可切换到具体小区</span>
      <span v-else>🏘️ 当前社区：<strong>{{ currentCommunityLabel }}</strong> · 小区内共享更便捷</span>
    </div>

    <section class="stats-bar" aria-label="共享统计">
      <div>
        <span>工具总数</span>
        <strong>{{ stats.total }}</strong>
      </div>
      <div>
        <span>可借用</span>
        <strong>{{ stats.available }}</strong>
      </div>
      <div>
        <span>累计共享</span>
        <strong>{{ stats.shared }}</strong>
      </div>
      <div>
        <span>平均评分</span>
        <strong>{{ stats.average || '暂无' }}</strong>
      </div>
    </section>

    <section class="workspace">
      <div class="left-column">
        <ToolForm @submit="addTool" />
        <Leaderboard :items="leaderboard" />
      </div>

      <div class="middle-column">
        <ToolFilters v-model="filters" :count="filteredTools.length" @clear="clearFilters" />
        <ToolList :tools="filteredTools" :selected-id="selectedToolId" @select="selectedToolId = $event" />
      </div>

      <ToolDetail
        :tool="selectedTool"
        @status-change="updateStatus(selectedTool.id, $event)"
        @review="handleReview"
      />
    </section>
  </main>
</template>

<style scoped>
.header-actions {
  display: flex;
  align-items: flex-end;
  gap: 16px;
}

.community-banner {
  background: linear-gradient(135deg, var(--accent-light, #dbeafe) 0%, var(--accent-soft, #f0f9ff) 100%);
  padding: 12px 24px;
  border-radius: 12px;
  margin: 0 24px 16px;
  font-size: 14px;
  color: var(--text-primary);
  border: 1px solid rgba(59, 130, 246, 0.2);
}

.community-banner.global-view {
  background: linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%);
  border-color: rgba(34, 197, 94, 0.2);
}

.community-banner strong {
  color: var(--accent-color);
  font-weight: 600;
}
</style>
