import { create } from "zustand"
import { persist } from "zustand/middleware"

interface BlogState {
  readingList: string[]
  addToReadingList: (slug: string) => void
  removeFromReadingList: (slug: string) => void
  isInReadingList: (slug: string) => boolean
}

export const useBlogStore = create<BlogState>()(
  persist(
    (set, get) => ({
      readingList: [],
      addToReadingList: (slug) =>
        set((state) => ({
          readingList: [...new Set([...state.readingList, slug])],
        })),
      removeFromReadingList: (slug) =>
        set((state) => ({
          readingList: state.readingList.filter((item) => item !== slug),
        })),
      isInReadingList: (slug) => get().readingList.includes(slug),
    }),
    {
      name: "zencoding-blog-storage",
    }
  )
)
