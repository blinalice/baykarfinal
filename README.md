# Social Book

Учебная практика — Байгазиева Карина, 4ЭИТ-9.23  
Преподаватель: Борисов Игорь Олегович

[Приложение](https://blinalice.github.io/baykarfinal/) · [Макет Figma](https://www.figma.com/design/p4jDYcwlRsEVihOixcleWQ/Social-Book?node-id=1-4)

Приложение для работы с постами и комментариями. Посты можно добавлять, редактировать и удалять. Комментарии отображаются в раскрытой карточке поста. Данные сохраняются в localStorage.

## Технологии

React, Redux Toolkit, Vite, JavaScript, CSS.

## Запуск

```bash
npm ci
npm run dev
```

## Структура проекта

- `src/app` — настройка store и сохранение данных.
- `src/features` — slices постов, комментариев и интерфейса.
- `src/components` — форма, карточка поста, комментарии, окно редактирования.
- `src/shared` — общие компоненты.

Посты и комментарии хранятся отдельно и связаны по postId. Изменения выполняются через Redux actions, количество комментариев рассчитывается селектором. При удалении поста удаляются и его комментарии.

## Проверка и сборка

```bash
npm test
npm run build
```

Браузерные тесты: `npx playwright install chromium`, затем `npm run test:e2e`.

Публикация на GitHub Pages настроена через GitHub Actions.
