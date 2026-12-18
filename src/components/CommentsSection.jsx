import { useDispatch, useSelector } from 'react-redux';
import { commentAdded, commentDeleted } from '../features/comments/commentsSlice.js';
import { commentDraftChanged, commentsToggled } from '../features/ui/uiSlice.js';
import Button from '../shared/Button.jsx';

export default function CommentsSection({ postId, comments }) {
  const dispatch = useDispatch();
  const draft = useSelector((state) => state.ui.commentDrafts[postId] ?? '');

  function submit(event) {
    event.preventDefault();
    if (draft.trim()) dispatch(commentAdded(postId, draft));
  }

  return (
    <section id={`comments-${postId}`} className="comments" aria-label="Комментарии к посту">
      <form className="comment-form" onSubmit={submit} aria-label="Создание комментария">
        <input
          className="input"
          aria-label="Новый комментарий"
          value={draft}
          placeholder="Новый комментарий ..."
          maxLength={500}
          onChange={(event) => dispatch(commentDraftChanged({ postId, text: event.target.value }))}
          required
        />
        <Button type="submit">Добавить</Button>
      </form>
      <ul className="comment-list" aria-live="polite">
        {comments.length === 0 && <li className="empty-comments">Комментариев пока нет.</li>}
        {comments.map((comment) => (
          <li className="comment-item" key={comment.id}>
            <span className="panel comment-text">{comment.text}</span>
            <Button variant="danger" onClick={() => dispatch(commentDeleted(comment.id))} aria-label={`Удалить комментарий: ${comment.text}`}>Удалить</Button>
          </li>
        ))}
      </ul>
      <Button className="hide-button" aria-expanded="true" aria-controls={`comments-${postId}`} onClick={() => dispatch(commentsToggled(postId))}>Спрятать</Button>
    </section>
  );
}
