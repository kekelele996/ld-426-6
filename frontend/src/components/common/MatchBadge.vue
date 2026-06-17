<template>
  <div class="match-badge" :style="{ background: bgColor }">
    <span class="match-score">{{ score }}%</span>
    <span class="match-label">{{ label }}</span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { MATCH_LEVEL_COLORS } from '../../constants/styleColors';
import { MatchLevel } from '../../utils/styleCalculator';

const props = defineProps<{
  score: number;
  level: MatchLevel;
  label: string;
}>();

const bgColor = computed(() => MATCH_LEVEL_COLORS[props.level]);
</script>

<style scoped>
.match-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 9999px;
  color: white;
  font-size: 11px;
  font-weight: 600;
}

.match-score {
  font-weight: 700;
}

.match-label {
  opacity: 0.9;
}
</style>
