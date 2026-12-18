# Social Book

Контрольная работа по дисциплине «Учебная практика».

Выполнила: Байгазиева Карина, группа 4ЭИТ-9.23.  
Преподаватель: Борисов Игорь Олегович.

## О проекте

Social Book — небольшое клиентское приложение для создания постов и комментариев. Интерфейс реализован по предоставленному макету [Social Book](https://www.figma.com/design/p4jDYcwlRsEVihOixcleWQ/Social-Book?node-id=1-4): основной экран с формой, свернутой и раскрытой карточками, а также модальное окно редактирования.

- Создание, изменение и удаление постов.
- Открытие/сворачивание комментариев, их добавление и удаление.
- Автоматический пересчёт количества комментариев.
- Удаление связанных комментариев вместе с постом.
- Сохранение данных в localStorage при изменении Redux-хранилища.
- Адаптивное расположение элементов для мобильного экрана.

## Стек

React, Redux Toolkit, React Redux, Vite, JavaScript (ES modules), CSS, Vitest, Playwright. Шрифт Montserrat подключён локально через Fontsource.

## Запуск

Нужны Node.js 22 (или совместимая версия) и npm.

```bash
npm ci
npm run dev
```

Открыть адрес, указанный Vite (обычно http://localhost:5173).

Сборка и проверка:

```bash
npm test
npm run build
npm run preview
```

E2E-тесты в Chromium:

```bash
npx playwright install chromium
npm run build
npm run test:e2e
```

## Архитектура

```text
src/
  app/
    store.js              конфигурация Redux store
    persistence.js        восстановление и запись localStorage
  entities/
    seed.js               исходные демонстрационные данные
  features/
    posts/postsSlice.js  actions, reducer, селекторы постов
    comments/commentsSlice.js  actions, reducer, селекторы комментариев
    ui/uiSlice.js         состояние форм, карточек, модального окна
  components/
    PostForm.jsx
    PostCard.jsx
    CommentsSection.jsx
    EditPostModal.jsx
  shared/
    Button.jsx
  App.jsx
  main.jsx
  styles.css
tests/                    unit-тесты Redux store
e2e/                      браузерные тесты на desktop и mobile
.github/workflows/        сценарий GitHub Pages
```

Паттерн Redux обеспечивает однонаправленный поток данных: компонент вызывает dispatch(action), соответствующий reducer обновляет состояние, селектор читает актуальные данные, а React автоматически перерисовывает компоненты.

Посты и комментарии хранятся в отдельных нормализованных коллекциях через createEntityAdapter: { ids, entities }. Комментарий содержит ссылку postId на пост. Количество комментариев вычисляется селектором createSelector, а не дублируется в посте. При postDeleted обе коллекции и состояние интерфейса обновляются одним действием через extraReducers; middleware предотвращает создание комментариев для отсутствующего поста. Черновики и состояние модального окна также хранятся в Redux. Пустые записи не добавляются, а пустые изменения не сохраняются.

Применено разделение ответственности: компоненты отображают данные и отправляют actions; slices содержат логику состояния; store объединяет reducers; CSS отвечает за представление. Вёрстка построена с использованием Flexbox, Grid, относительной ширины и media queries.

## Публикация на GitHub Pages

Репозиторий проекта: [blinalice/baykarfinal](https://github.com/blinalice/baykarfinal).

Сценарий `.github/workflows/deploy.yml` автоматически запускает тесты, собирает проект и публикует приложение на GitHub Pages при изменении ветки main. Источник публикации в Settings → Pages должен быть установлен в GitHub Actions.

