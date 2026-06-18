<script setup>
import { computed } from 'vue';
import { COMMUNITIES } from '../constants/toolOptions';
import { averageRating } from '../utils/ratings';

const props = defineProps({
  tools: {
    type: Array,
    required: true
  },
  selectedId: {
    type: String,
    default: ''
  }
});

defineEmits(['select']);

function getCommunityLabel(value) {
  const found = COMMUNITIES.find((c) => c.value === value);
  return found ? found.label : value;
}
</script>

<template>
  <section class="tool-list" aria-label="工具列表">
    <button
      v-for="tool in tools"
      :key="tool.id"
      class="tool-card"
      :class="{ active: tool.id === selectedId }"
      type="button"
      @click="$emit('select', tool.id)"
    >
      <img v-if="tool.photo" :src="tool.photo" :alt="tool.name" />
      <div v-else class="photo-placeholder">{{ tool.name.slice(0, 2) }}</div>
      <div class="tool-card-body">
        <div class="card-title-row">
          <h3>{{ tool.name }}</h3>
          <span class="status-pill" :class="`status-${tool.status}`">{{ tool.status }}</span>
        </div>
        <span class="community-pill">{{ getCommunityLabel(tool.community) }}</span>
        <p>{{ tool.category }} · {{ tool.condition }} · {{ tool.location }}</p>
        <div class="meta-row">
          <span>{{ tool.pricing }}</span>
          <span>★ {{ averageRating(tool.ownerReviews) || '暂无' }}</span>
        </div>
      </div>
    </button>
    <div v-if="!tools.length" class="empty-state">没有匹配的共享工具</div>
  </section>
</template>
