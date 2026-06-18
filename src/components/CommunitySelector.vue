<script setup>
import { COMMUNITIES } from '../constants/toolOptions';

defineProps({
  modelValue: {
    type: String,
    required: true
  },
  showAll: {
    type: Boolean,
    default: true
  }
});

const emit = defineEmits(['update:modelValue']);

function handleChange(event) {
  emit('update:modelValue', event.target.value);
}
</script>

<template>
  <label class="community-selector">
    <span>所在社区</span>
    <select :value="modelValue" @change="handleChange">
      <template v-for="item in COMMUNITIES" :key="item.value">
        <option v-if="showAll || item.value !== 'all'" :value="item.value">
          {{ item.label }}
        </option>
      </template>
    </select>
  </label>
</template>

<style scoped>
.community-selector {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.community-selector span {
  font-size: 13px;
  color: var(--text-secondary);
  font-weight: 500;
}

.community-selector select {
  padding: 9px 12px;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  background: var(--bg-secondary);
  color: var(--text-primary);
  font-size: 14px;
  cursor: pointer;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.community-selector select:focus {
  outline: none;
  border-color: var(--accent-color);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}
</style>
