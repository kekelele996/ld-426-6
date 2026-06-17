<template>
  <section class="space-y-7">
    <div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p class="text-sm font-semibold uppercase tracking-[0.25em] text-clay">Gallery</p>
        <h1 class="page-title mt-3">按风格和空间筛选灵感</h1>
      </div>
      <div class="space-y-3">
        <FilterTabs v-model="styleValue" :items="styleItems" />
        <FilterTabs v-model="roomValue" :items="roomItems" />
      </div>
    </div>
    <div class="flex items-center justify-between">
      <div v-if="profileStore.profile && store.sortMode === 'match'" class="text-sm text-ink/60">
        已按与您的风格档案契合度排序
      </div>
      <div v-else></div>
      <div class="flex items-center gap-2">
        <span class="text-xs text-ink/50">排序方式：</span>
        <button
          class="sort-btn"
          :class="{ active: store.sortMode === 'default' }"
          @click="store.setSortMode('default')"
        >
          默认
        </button>
        <button
          class="sort-btn"
          :class="{ active: store.sortMode === 'match', disabled: !profileStore.profile }"
          :disabled="!profileStore.profile"
          @click="store.setSortMode('match')"
        >
          契合度
        </button>
      </div>
    </div>
    <div v-if="store.filteredImages.length" class="columns-1 gap-5 md:columns-2 xl:columns-3">
      <ImageCard v-for="image in store.filteredImages" :key="image.id" :image="image" @collect="collect" />
    </div>
    <EmptyState v-else text="当前筛选下没有灵感图片" />
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import EmptyState from '../components/common/EmptyState.vue';
import FilterTabs from '../components/common/FilterTabs.vue';
import ImageCard from '../components/common/ImageCard.vue';
import { useInspirationStore } from '../stores/inspirationStore';
import { useMoodboardStore } from '../stores/moodboardStore';
import { useProfileStore } from '../stores/profileStore';
import { DecorStyle, InspirationImage, RoomType } from '../types';

const store = useInspirationStore();
const boards = useMoodboardStore();
const profileStore = useProfileStore();
const styleItems = Object.values(DecorStyle);
const roomItems = Object.values(RoomType);
const styleValue = computed({ get: () => store.styleFilter, set: (value) => (store.styleFilter = value as DecorStyle | undefined) });
const roomValue = computed({ get: () => store.roomFilter, set: (value) => (store.roomFilter = value as RoomType | undefined) });

async function collect(image: InspirationImage) {
  await store.collect(image);
  await boards.load();
  await boards.addImage(boards.boards[0].id, image.id);
}

onMounted(async () => {
  await store.seed();
  await boards.load();
  await profileStore.loadProfile();
});
</script>

<style scoped>
.sort-btn {
  padding: 6px 14px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  color: #4a4a4a;
  background: transparent;
  border: 1px solid #e0e0e0;
  cursor: pointer;
  transition: all 0.2s;
}

.sort-btn:hover:not(.disabled) {
  background: #f5f5f5;
  border-color: #d0d0d0;
}

.sort-btn.active {
  background: #202c2f;
  color: white;
  border-color: #202c2f;
}

.sort-btn.disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>
