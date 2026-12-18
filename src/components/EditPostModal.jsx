import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { postEdited } from '../features/posts/postsSlice.js';
import { editClosed, editDraftChanged } from '../features/ui/uiSlice.js';
import Button from '../shared/Button.jsx';

export default function EditPostModal() {
  const editor = useSelector((state) => state.ui.editing);
  const dispatch = useDispatch();
  const dialog = useRef(null);
  const textarea = useRef(null);
  const isOpen = editor !== null;

  useEffect(() => {
    const element = dialog.current;
    if (isOpen && !element.open) {
      element.showModal();
      textarea.current?.focus();
    } else if (!isOpen && element.open) {
      element.close();
    }
  }, [isOpen]);

  function close() {
    dispatch(editClosed());
  }

  function submit(event) {
    event.preventDefault();
    if (editor?.text.trim()) dispatch(postEdited(editor.id, editor.text));
  }

  return (
    <dialog
      ref={dialog}
      className="panel edit-dialog"
      aria-label="Изменение поста"
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => {
        const bounds = dialog.current.getBoundingClientRect();
        if (event.target === dialog.current && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) close();
      }}
    >
      {editor && (
        <form className="edit-form" onSubmit={submit}>
          <textarea
            ref={textarea}
            className="input edit-input"
            aria-label="Текст поста"
            maxLength={2000}
            value={editor.text}
            onChange={(event) => dispatch(editDraftChanged(event.target.value))}
            required
          />
          <div className="edit-actions">
            <Button type="submit">Подтвердить</Button>
            <Button variant="danger" onClick={close}>Закрыть</Button>
          </div>
        </form>
      )}
    </dialog>
  );
}
