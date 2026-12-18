import { createSlice, createEntityAdapter, nanoid, createSelector } from '@reduxjs/toolkit';
import { seedComments } from '../../entities/seed.js';
import { postDeleted } from '../posts/postsSlice.js';

const commentsAdapter = createEntityAdapter({
  sortComparer: (a, b) => a.createdAt.localeCompare(b.createdAt),
});

const commentsSlice = createSlice({
  name: 'comments',
  initialState: commentsAdapter.setAll(commentsAdapter.getInitialState(), seedComments),
  reducers: {
    commentAdded: {
      prepare(postId, text) {
        return { payload: { id: nanoid(), postId, text: text.trim(), createdAt: new Date().toISOString() } };
      },
      reducer(state, { payload }) {
        if (payload.text && payload.text.length <= 500) commentsAdapter.addOne(state, payload);
      },
    },
    commentDeleted: commentsAdapter.removeOne,
  },
  extraReducers: (builder) => {
    // Одна операция удаления поста обновляет сразу обе сущности.
    builder.addCase(postDeleted, (state, { payload: postId }) => {
      commentsAdapter.removeMany(state, state.ids.filter((id) => state.entities[id].postId === postId));
    });
  },
});

export const { commentAdded, commentDeleted } = commentsSlice.actions;
export const { selectAll: selectComments } = commentsAdapter.getSelectors((state) => state.comments);
export const selectCommentGroups = createSelector([selectComments], (comments) =>
  comments.reduce((groups, comment) => {
    (groups[comment.postId] ??= []).push(comment);
    return groups;
  }, Object.create(null)),
);
export default commentsSlice.reducer;
