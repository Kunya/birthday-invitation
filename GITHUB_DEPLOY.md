# 🚀 Инструкция по загрузке проекта в GitHub

## ⚠️ ВАЖНО: Защита секретов

Перед загрузкой в GitHub убедитесь, что:
- ✅ Файл `env.local` **НЕ** будет закоммичен (уже в `.gitignore`)
- ✅ Файл `env.example` содержит только примеры без реальных ключей
- ✅ Никакие ключи API не находятся в коде

## 📋 Пошаговая инструкция

### 1. Проверка перед загрузкой

Убедитесь, что файл `env.local` не будет закоммичен:

```bash
cd Личное/Invite
git status
```

Файл `env.local` **НЕ должен** появиться в списке файлов для коммита.

### 2. Инициализация Git репозитория

```bash
# Перейдите в директорию проекта
cd Личное/Invite

# Инициализируйте git репозиторий
git init

# Добавьте все файлы (env.local автоматически будет проигнорирован)
git add .

# Проверьте, что env.local НЕ в списке
git status

# Сделайте первый коммит
git commit -m "Initial commit: Birthday invite app"
```

### 3. Создание репозитория на GitHub

1. Перейдите на [github.com](https://github.com)
2. Нажмите **"New repository"** (или **"+"** → **"New repository"**)
3. Заполните:
   - **Repository name**: `birthday-invite` (или любое другое имя)
   - **Description**: "Приглашение на день рождения с RSVP формой"
   - **Visibility**: Public или Private (на ваше усмотрение)
   - **НЕ** добавляйте README, .gitignore или лицензию (они уже есть)
4. Нажмите **"Create repository"**

### 4. Подключение локального репозитория к GitHub

```bash
# Добавьте удаленный репозиторий (замените YOUR_USERNAME на ваш GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/birthday-invite.git

# Или если используете SSH:
# git remote add origin git@github.com:YOUR_USERNAME/birthday-invite.git

# Отправьте код в GitHub
git branch -M main
git push -u origin main
```

### 5. Проверка безопасности

После загрузки проверьте на GitHub:
1. Откройте ваш репозиторий на GitHub
2. Убедитесь, что файл `env.local` **НЕ** виден в репозитории
3. Убедитесь, что файл `env.example` есть и содержит только примеры

## 🔐 Настройка переменных окружения на хостинге

Если вы будете деплоить проект (например, на Vercel, Netlify):

### Для Vercel:
1. Перейдите в настройки проекта
2. **Settings** → **Environment Variables**
3. Добавьте:
   - `NEXT_PUBLIC_SUPABASE_URL` = ваш URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = ваш anon key

### Для Netlify:
1. **Site settings** → **Environment variables**
2. Добавьте те же переменные

## ✅ Чек-лист безопасности

- [ ] `env.local` в `.gitignore`
- [ ] `env.local` не закоммичен (проверьте `git status`)
- [ ] `env.example` содержит только примеры
- [ ] Никакие ключи не в коде
- [ ] После загрузки проверьте, что `env.local` не виден на GitHub

## 🆘 Если случайно закоммитили секреты

Если вы случайно закоммитили `env.local` с реальными ключами:

1. **Немедленно** сгенерируйте новые ключи в Supabase
2. Удалите файл из истории Git:
   ```bash
   git rm --cached env.local
   git commit -m "Remove env.local from tracking"
   git push
   ```
3. Обновите ключи в Supabase (Settings → API → Reset keys)

---

**Готово!** Ваш проект теперь безопасно в GitHub 🎉
