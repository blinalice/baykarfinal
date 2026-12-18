const KEY = 'social-book:v1';

function validEntityState(value) {
  return value && Array.isArray(value.ids) && value.entities &&
    value.ids.every((id) => value.entities[id]?.id === id);
}

// Browser storage является дополнением к Redux, а не вторым источником данных.
export function loadState() {
  try {
    const state = JSON.parse(localStorage.getItem(KEY));
    if (validEntityState(state?.posts) && validEntityState(state?.comments)) {
      return { posts: state.posts, comments: state.comments };
    }
  } catch { /* storage отключено или данные повреждены */ }
  return undefined;
}

export function persistStore(store) {
  let previous = '';
  return store.subscribe(() => {
    const { posts, comments } = store.getState();
    try {
      const serialized = JSON.stringify({ posts, comments });
      if (serialized !== previous) {
        localStorage.setItem(KEY, serialized);
        previous = serialized;
      }
    } catch { /* приложение работает даже без localStorage */ }
  });
}
