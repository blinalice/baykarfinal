import { createSlice, createEntityAdapter, nanoid } from '@reduxjs/toolkit';
import { seedPosts } from '../../entities/seed.js';

const postsAdapter = createEntityAdapter({
  sortComparer: (a, b) => b.createdAt.localeCompare(a.createdAt),
});

const postsSlice = createSlice({
  name: 'posts',
  initialState: postsAdapter.setAll(postsAdapter.getInitialState(), seedPosts),
  reducers: {
    postAdded: {
      prepare(text) {
        return { payload: { id: nanoid(), text: text.trim(), createdAt: new Date().toISOString(), updatedAt: null } };
      },
      reducer(state, { payload }) {
        if (payload.text && payload.text.length <= 2000) postsAdapter.addOne(state, payload);
      },
    },
    postEdited: {
      prepare(id, text) {
        return { payload: { id, text: text.trim(), updatedAt: new Date().toISOString() } };
      },
      reducer(state, { payload }) {
        if (state.entities[payload.id] && payload.text && payload.text.length <= 2000) {
          postsAdapter.updateOne(state, { id: payload.id, changes: { text: payload.text, updatedAt: payload.updatedAt } });
        }
      },
    },
    postDeleted: postsAdapter.removeOne,
  },
});

export const { postAdded, postEdited, postDeleted } = postsSlice.actions;
export const { selectAll: selectPosts, selectById: selectPost } =
  postsAdapter.getSelectors((state) => state.posts);
export default postsSlice.reducer;
