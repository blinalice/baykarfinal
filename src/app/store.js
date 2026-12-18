import { combineReducers, configureStore } from '@reduxjs/toolkit';
import posts, { postDeleted, postEdited, selectPost } from '../features/posts/postsSlice.js';
import comments, { commentAdded } from '../features/comments/commentsSlice.js';
import ui from '../features/ui/uiSlice.js';

const rootReducer = combineReducers({ posts, comments, ui });

// Не допускаем действий со ссылкой на несуществующую запись.
const checkReferences = (store) => (next) => (action) => {
  const postId = commentAdded.match(action) ? action.payload.postId
    : postEdited.match(action) ? action.payload.id
      : postDeleted.match(action) ? action.payload
        : null;
  if (postId !== null && !selectPost(store.getState(), postId)) return action;
  return next(action);
};

export function makeStore(preloadedState) {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().prepend(checkReferences),
  });
}
