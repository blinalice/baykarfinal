import { describe, it, expect } from 'vitest';
import { makeStore } from '../src/app/store.js';
import { postAdded, postEdited, postDeleted, selectPost, selectPosts } from '../src/features/posts/postsSlice.js';
import { commentAdded, commentDeleted, selectComments, selectCommentGroups } from '../src/features/comments/commentsSlice.js';
import { postDraftChanged, commentDraftChanged, commentsToggled, editOpened, editDraftChanged, editClosed } from '../src/features/ui/uiSlice.js';

describe('Redux Toolkit: посты, комментарии, интерфейс', () => {
  it('создаёт пост и очищает форму', () => {
    const store = makeStore();
    store.dispatch(postDraftChanged('  Новый пост  '));
    const action = postAdded(store.getState().ui.postDraft);
    store.dispatch(action);
    expect(selectPost(store.getState(), action.payload.id).text).toBe('Новый пост');
    expect(store.getState().ui.postDraft).toBe('');
    expect(selectPosts(store.getState())[0].id).toBe(action.payload.id);
  });
  it('не добавляет пустой или слишком длинный пост', () => {
    const store = makeStore();
    const count = selectPosts(store.getState()).length;
    store.dispatch(postAdded('   '));
    store.dispatch(postAdded('а'.repeat(2001)));
    expect(selectPosts(store.getState())).toHaveLength(count);
  });
  it('редактирует пост из модального окна', () => {
    const store = makeStore();
    store.dispatch(editOpened({ id: 'p1', text: selectPost(store.getState(), 'p1').text }));
    store.dispatch(editDraftChanged('Изменённый текст'));
    const draft = store.getState().ui.editing;
    store.dispatch(postEdited(draft.id, draft.text));
    expect(selectPost(store.getState(), 'p1').text).toBe('Изменённый текст');
    expect(store.getState().ui.editing).toBeNull();
  });
  it('закрывает модальное окно без изменения данных', () => {
    const store = makeStore();
    const previous = selectPost(store.getState(), 'p1').text;
    store.dispatch(editOpened({ id: 'p1', text: previous }));
    store.dispatch(editDraftChanged('Не сохранять'));
    store.dispatch(editClosed());
    expect(selectPost(store.getState(), 'p1').text).toBe(previous);
    expect(store.getState().ui.editing).toBeNull();
  });
  it('создаёт комментарий и увеличивает вычисляемый счётчик', () => {
    const store = makeStore();
    const previousCount = selectCommentGroups(store.getState()).p1.length;
    store.dispatch(commentDraftChanged({ postId: 'p1', text: '  Комментарий  ' }));
    const action = commentAdded('p1', store.getState().ui.commentDrafts.p1);
    store.dispatch(action);
    expect(selectCommentGroups(store.getState()).p1).toHaveLength(previousCount + 1);
    expect(selectComments(store.getState()).find(c => c.id === action.payload.id).text).toBe('Комментарий');
    expect(store.getState().ui.commentDrafts.p1).toBe('');
  });
  it('удаляет комментарий и пересчитывает количество', () => {
    const store = makeStore();
    const count = selectCommentGroups(store.getState()).p1.length;
    store.dispatch(commentDeleted('p1-c1'));
    expect(selectCommentGroups(store.getState()).p1).toHaveLength(count - 1);
  });
  it('не создаёт комментарий к отсутствующему посту или из пробелов', () => {
    const store = makeStore();
    const count = selectComments(store.getState()).length;
    store.dispatch(commentAdded('missing', 'Комментарий'));
    store.dispatch(commentAdded('p1', ' '));
    expect(selectComments(store.getState())).toHaveLength(count);
  });
  it('удаляет пост и его комментарии одной операцией, сохраняя остальные', () => {
    const store = makeStore();
    store.dispatch(commentDraftChanged({ postId: 'p1', text: 'draft' }));
    store.dispatch(commentsToggled('p1'));
    store.dispatch(postDeleted('p1'));
    expect(selectPost(store.getState(), 'p1')).toBeUndefined();
    expect(selectCommentGroups(store.getState()).p1).toBeUndefined();
    expect(selectCommentGroups(store.getState()).p2).toHaveLength(2);
    expect(store.getState().ui.commentDrafts.p1).toBeUndefined();
    expect(store.getState().ui.openComments.p1).toBeUndefined();
  });
  it('открывает и сворачивает комментарии независимо', () => {
    const store = makeStore();
    store.dispatch(commentsToggled('p1'));
    expect(store.getState().ui.openComments).toEqual({ p1: true, p2: true });
    store.dispatch(commentsToggled('p2'));
    expect(store.getState().ui.openComments).toEqual({ p1: true, p2: false });
  });
});
