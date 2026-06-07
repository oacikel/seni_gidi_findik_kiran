import { RootState } from '../../store/store'

export const selectPosts = (state: RootState) => state.blog.posts
export const selectCurrentPost = (state: RootState) => state.blog.currentPost
export const selectBlogStatus = (state: RootState) => state.blog.status
