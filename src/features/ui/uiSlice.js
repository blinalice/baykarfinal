import { createSlice } from '@reduxjs/toolkit';
import { postDeleted, postAdded, postEdited } from '../posts/postsSlice.js';
import { commentAdded } from '../comments/commentsSlice.js';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    postDraft: '',
    commentDrafts: {},
    openComments: { p2: true },
    editing: null,
  },
  reducers: {
    postDraftChanged(state, { payload }) { state.postDraft = payload; },
    commentDraftChanged(state, { payload: { postId, text } }) { state.commentDrafts[postId] = text; },
    commentsToggled(state, { payload: postId }) { state.openComments[postId] = !state.openComments[postId]; },
    editOpened(state, { payload: { id, text } }) { state.editing = { id, text }; },
    editDraftChanged(state, { payload }) { if (state.editing) state.editing.text = payload; },
    editClosed(state) { state.editing = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(postAdded, (state, { payload }) => {
        if (payload.text && payload.text.length <= 2000) state.postDraft = '';
      })
      .addCase(commentAdded, (state, { payload }) => {
        if (payload.text && payload.text.length <= 500) state.commentDrafts[payload.postId] = '';
      })
      .addCase(postEdited, (state, { payload }) => {
        if (state.editing?.id === payload.id && payload.text && payload.text.length <= 2000) state.editing = null;
      })
      .addCase(postDeleted, (state, { payload: postId }) => {
        delete state.openComments[postId];
        delete state.commentDrafts[postId];
        if (state.editing?.id === postId) state.editing = null;
      });
  },
});

export const { postDraftChanged, commentDraftChanged, commentsToggled, editOpened, editDraftChanged, editClosed } = uiSlice.actions;
export default uiSlice.reducer;
