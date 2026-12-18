import { useDispatch, useSelector } from 'react-redux';
import { postAdded } from '../features/posts/postsSlice.js';
import { postDraftChanged } from '../features/ui/uiSlice.js';
import Button from '../shared/Button.jsx';

export default function PostForm() {
  const dispatch = useDispatch();
  const draft = useSelector((state) => state.ui.postDraft);

  function submit(event) {
    event.preventDefault();
    if (draft.trim()) dispatch(postAdded(draft));
  }

  return (
    <form className="panel post-form" onSubmit={submit} aria-label="Создание нового поста">
      <input
        className="input post-input"
        aria-label="Новый пост"
        placeholder="Новый пост ..."
        maxLength={2000}
        value={draft}
        onChange={(event) => dispatch(postDraftChanged(event.target.value))}
        required
      />
      <Button className="add-post-button" type="submit" size="large">Добавить</Button>
    </form>
  );
}
