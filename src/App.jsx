import { useSelector } from 'react-redux';
import { selectPosts } from './features/posts/postsSlice.js';
import PostForm from './components/PostForm.jsx';
import PostCard from './components/PostCard.jsx';
import EditPostModal from './components/EditPostModal.jsx';

export default function App() {
  const posts = useSelector(selectPosts);

  return (
    <main className="app" aria-label="Social Book">
      <PostForm />
      <section className="post-list" aria-label="Список постов" aria-live="polite">
        {posts.map((post) => <PostCard key={post.id} post={post} />)}
        {posts.length === 0 && <p className="empty-posts">Пока нет постов. Добавьте первый!</p>}
      </section>
      <EditPostModal />
    </main>
  );
}
