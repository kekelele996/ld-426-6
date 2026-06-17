import { defineStore } from 'pinia';
import { mockInspiration } from '../api/mockInspiration';
import { DecorStyle, InspirationImage, RoomType } from '../types';
import { db } from '../utils/db';
import { useProfileStore } from './profileStore';
import { sortImagesByMatch } from '../utils/styleCalculator';

export type SortMode = 'default' | 'match';

export const useInspirationStore = defineStore('inspiration', {
  state: () => ({
    images: [] as InspirationImage[],
    styleFilter: undefined as DecorStyle | undefined,
    roomFilter: undefined as RoomType | undefined,
    sortMode: 'default' as SortMode
  }),
  getters: {
    filteredImages(state): InspirationImage[] {
      let result = state.images.filter(
        (image) =>
          (!state.styleFilter || image.style === state.styleFilter) &&
          (!state.roomFilter || image.roomType === state.roomFilter)
      );
      if (state.sortMode === 'match') {
        const profileStore = useProfileStore();
        if (profileStore.profile) {
          result = sortImagesByMatch(result, profileStore.profile);
        }
      }
      return result;
    }
  },
  actions: {
    async seed() {
      if ((await db.images.count()) === 0) await db.images.bulkPut(mockInspiration);
      this.images = await db.images.toArray();
    },
    async collect(image: InspirationImage) {
      await db.images.put({ ...image, collectedAt: new Date().toISOString() });
      this.images = await db.images.toArray();
    },
    setSortMode(mode: SortMode) {
      this.sortMode = mode;
    }
  }
});
