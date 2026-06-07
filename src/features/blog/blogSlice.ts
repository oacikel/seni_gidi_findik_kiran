import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { BlogPost } from '../../types/blog'

interface BlogState {
  posts: BlogPost[]
  currentPost: BlogPost | null
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: BlogState = {
  posts: [],
  currentPost: null,
  status: 'idle',
  error: null,
}

const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    fetchPostsRequest(state) {
      state.status = 'loading'
      state.error = null
    },
    fetchPostsSuccess(state, action: PayloadAction<BlogPost[]>) {
      state.status = 'succeeded'
      state.posts = action.payload
    },
    fetchPostsFailure(state, action: PayloadAction<string>) {
      state.status = 'failed'
      state.error = action.payload
    },
    fetchPostRequest(state, _action: PayloadAction<string>) {
      state.status = 'loading'
      state.currentPost = null
      state.error = null
    },
    fetchPostSuccess(state, action: PayloadAction<BlogPost>) {
      state.status = 'succeeded'
      state.currentPost = action.payload
    },
    fetchPostFailure(state, action: PayloadAction<string>) {
      state.status = 'failed'
      state.error = action.payload
    },
  },
})

export const {
  fetchPostsRequest,
  fetchPostsSuccess,
  fetchPostsFailure,
  fetchPostRequest,
  fetchPostSuccess,
  fetchPostFailure,
} = blogSlice.actions

export default blogSlice.reducer
