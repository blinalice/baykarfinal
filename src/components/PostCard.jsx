import { useDispatch, useSelector } from 'react-redux';
import { postDeleted } from '../features/posts/postsSlice.js';
import { selectCommentGroups } from '../features/comments/commentsSlice.js';
import { commentsToggled, editOpened } from '../features/ui/uiSlice.js';
import CommentsSection from './CommentsSection.jsx';
import Button from '../shared/Button.jsx';

const EMPTY = [];

export default function PostCard({ post }) {
  const dispatch = useDispatch();
  const comments = useSelector((state) => selectCommentGroups(state)[post.id] ?? EMPTY);
  const expanded = useSelector((state) => Boolean(state.ui.openComments[post.id]));

  return (
    <article className={`panel post-card ${expanded ? 'post-card--expanded' : ''}`} aria-label="Пост">
      <p className="post-text">{post.text}</p>
      <div className="divider" />
      {expanded ? (
        <CommentsSection postId={post.id} comments={comments} />
      ) : (
        <div className="post-actions">
          <Button className="comments-button" aria-expanded={false} onClick={() => dispatch(commentsToggled(post.id))}>Комментарии</Button>
          <span className="comment-count">Количество комментарий - {comments.length}</span>
          <div className="post-action-buttons">
            <Button onClick={() => dispatch(editOpened({ id: post.id, text: post.text }))}>Изменить</Button>
            <Button variant="danger" onClick={() => dispatch(postDeleted(post.id))}>Удалить</Button>
          </div>
        </div>
      )}
    </article>
  );
}
