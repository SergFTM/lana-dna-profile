# LANA DNA PROFILE - Technical Specification (TZ)

> Date: 2026-03-10
> Stack: SvelteKit + Node.js + Prisma + SQLite (local) → PostgreSQL (prod)
> Styles: Custom CSS (no Tailwind) — Tiffany-style design system
> AI: Gemini API (server-side)

---

## 1. Design System — "Tiffany DNA"

### 1.1 Colour Palette

```
--tiffany:         #0ABAB5    (primary, акцент, CTA)
--tiffany-light:   #E0F7F6    (фон карточек, hover-подсветка)
--tiffany-dark:    #088F8A    (заголовки на тёмном фоне)
--tiffany-glow:    rgba(10, 186, 181, 0.15)   (свечение, glass-эффект)

--dark:            #1A1A2E    (основной тёмный фон)
--dark-surface:    #16213E    (карточки на тёмном фоне)
--dark-card:       #1E2D4A    (вложенные карточки)

--white:           #FFFFFF
--off-white:       #F8FAFB    (фон секций)
--gray-100:        #F1F3F5
--gray-300:        #CED4DA
--gray-500:        #868E96
--gray-700:        #495057
--gray-900:        #212529

--accent-coral:    #FF6B6B    (алерты, ошибки)
--accent-gold:     #FFD93D    (рейтинги, бейджи)
--accent-indigo:   #6C5CE7    (нейро-секция)
--accent-green:    #00B894    (здоровье, успех)
```

### 1.2 Typography

```
--font-heading:    'Outfit', sans-serif       (заголовки — geometric, modern)
--font-body:       'Inter', sans-serif        (текст — чистый, разборчивый)
--font-mono:       'JetBrains Mono', monospace (коды, ID, данные)

--text-hero:       clamp(3rem, 8vw, 6rem)
--text-h1:         clamp(2rem, 4vw, 3rem)
--text-h2:         clamp(1.5rem, 3vw, 2rem)
--text-h3:         1.25rem
--text-body:       1rem
--text-small:      0.875rem
--text-xs:         0.75rem
```

### 1.3 Design Principles

- **Glass Morphism:** backdrop-filter: blur(20px), полупрозрачные карточки
- **Soft Shadows:** тени с оттенком tiffany (0 8px 32px rgba(10,186,181,0.12))
- **Smooth Radius:** border-radius: 16px-24px для карточек, 50% для аватаров
- **Micro-animations:** все переходы через Svelte transitions (fade, fly, slide)
- **Dark + Light mode:** полная поддержка, переключатель в настройках
- **Mobile-first:** все компоненты адаптивны

### 1.4 Интерактивные элементы

- Кнопки: hover-glow эффект (box-shadow tiffany-glow расширяется)
- Карточки: hover-lift (transform: translateY(-4px) + shadow усиление)
- Табы: нижний индикатор анимируется при переключении
- Input-поля: фокус — tiffany border + subtle glow
- Тоглы: плавная анимация с цветовым градиентом
- Скелетоны: shimmer-анимация при загрузке

---

## 2. DNA Animation System — "Живая ДНК"

### 2.1 Hero Section — 3D DNA Helix

**Концепция:** Полноэкранная интерактивная 3D-спираль ДНК, которая реагирует на мышь/скролл.

**Реализация (Canvas/WebGL через Threlte или ручной Canvas):**
- Двойная спираль с 20+ парами оснований (A-T, C-G)
- Каждое основание — цветовой индикатор:
  - Adenine → Tiffany (#0ABAB5)
  - Thymine → Coral (#FF6B6B)
  - Cytosine → Indigo (#6C5CE7)
  - Guanine → Gold (#FFD93D)
- Вращение спирали: непрерывная анимация (0.5 об/мин)
- Mouse parallax: спираль наклоняется к курсору (transform3d)
- Scroll-linked: при скролле спираль "разматывается" по вертикали
- Частицы: "летающие" нуклеотиды в фоне (30-50 частиц, разный размер/скорость)
- Glow-эффект: каждое основание слегка пульсирует (opacity oscillation)

### 2.2 Dashboard — DNA Micro-Helix

- Маленькая вращающаяся спираль в хедере рядом с логотипом
- При загрузке данных — спираль "раскручивается" (loading indicator)
- При ошибке — спираль мигает красным

### 2.3 Module Headers — Тематическая DNA

Каждый модуль имеет свой "ДНК-фрагмент" в хедере:
- **NutriGenomics:** спираль с иконками еды вместо оснований
- **Neuro:** спираль с электрическими импульсами между связями
- **Beauty:** спираль с коллагеновыми нитями (золотые)
- **Immunity:** спираль с щитами на основаниях
- **Intelligence:** спираль как "нейросеть" — основания соединены дополнительными линиями

### 2.4 Transitions между экранами

- При переходе между модулями: DNA-strand transition — нити ДНК "протягиваются" от одного экрана к другому
- Loading state: ДНК-хеликс вращается в центре
- Page-out: контент "растворяется" в частицы

### 2.5 Radar Chart — "DNA Wheel"

Вместо обычного recharts-радара:
- Кастомный SVG/Canvas радар в форме спирали
- 6 осей (Vitamins, Metabolism, Neuro, Immunity, Anti-Aging, Detox)
- Оси соединены "нитями ДНК"
- Значения показаны как "светящиеся точки" на спирали
- Hover: подсветка конкретного гена с tooltip

---

## 3. Layout System

### 3.1 App Shell

```
┌──────────────────────────────────────────────┐
│                  HEADER                       │
│  Logo(DNA-anim) │ Search │ Notifications │ ☾  │
├──────────────────────────────────────────────┤
│                                              │
│               MAIN CONTENT                   │
│            (SvelteKit <slot/>)               │
│                                              │
├──────────────────────────────────────────────┤
│               FOOTER NAV                     │
│  Home │ Nutri │ Neuro │ Beauty │ Immunity    │
│  AI   │ Book  │ Consult │ Family │ More      │
└──────────────────────────────────────────────┘
```

### 3.2 Footer Navigation (persistent)

Присутствует на ВСЕХ авторизованных экранах.

**Primary row (5 пунктов, всегда видны):**
| Icon | Label | Route |
|------|-------|-------|
| Home icon | Home | /dashboard |
| Fork+Knife | Nutrition | /nutrition |
| Brain | Neuro | /neuro |
| Sparkles | Beauty | /beauty |
| Shield | Immunity | /immunity |

**Secondary row (через "More" или свайп вверх):**
| Icon | Label | Route |
|------|-------|-------|
| Lightbulb | AI Hub | /intelligence |
| Calendar | Booking | /booking |
| Stethoscope | Consultation | /consultation |
| Users | Family | /family |
| MessageCircle | Chat | /chat |
| Video | Telehealth | /telehealth |
| Upload | Data Upload | /uplift |
| FileText | Collection | /collection |
| Settings | Settings | /settings |

**Активный пункт:** tiffany-подсветка + filled icon + dot-индикатор сверху

**Mobile:** Bottom tab bar с 5 основными + "More" меню
**Desktop:** Горизонтальный footer или sidebar (user preference)

### 3.3 Routing Structure (SvelteKit)

```
src/routes/
  ├── +layout.svelte          — App shell (header + footer)
  ├── +page.svelte            — Landing page
  ├── login/+page.svelte      — Auth
  ├── register/+page.svelte   — Registration
  ├── (app)/                   — Protected group (requires auth)
  │   ├── +layout.svelte      — Dashboard layout + footer nav
  │   ├── dashboard/+page.svelte
  │   ├── nutrition/+page.svelte
  │   ├── neuro/+page.svelte
  │   ├── beauty/+page.svelte
  │   ├── immunity/+page.svelte
  │   ├── intelligence/+page.svelte
  │   ├── booking/+page.svelte
  │   ├── consultation/+page.svelte
  │   ├── family/+page.svelte
  │   ├── chat/+page.svelte
  │   ├── telehealth/+page.svelte
  │   ├── uplift/+page.svelte
  │   ├── collection/+page.svelte
  │   ├── settings/+page.svelte
  │   └── profile/+page.svelte
  └── (admin)/
      ├── +layout.svelte       — Admin layout (sidebar)
      └── admin/+page.svelte
```

---

## 4. Screens Specification

### 4.1 Landing Page (/)

**Секции:**
1. **Hero** — полноэкранная, 3D DNA-анимация на фоне, заголовок с gradient-text, CTA "Start Quiz"
2. **Quiz** — пошаговый интерактивный квиз (5-7 вопросов), результат → CTA "Get Your Kit"
3. **Product Showcase** — горизонтальный scroll карточек с hover-анимацией
4. **Trust Signals** — логотипы партнёров, сертификаты, цифры
5. **Footer** — полноценный футер с навигацией, контактами, соцсетями

**Не требует авторизации.**

### 4.2 Dashboard (/dashboard)

**Блоки:**
- Приветствие + Kit ID
- Status Tracker (пайплайн обработки набора)
- DNA Wheel (кастомный радар генетического профиля)
- Genetic Insight (RAG-карточка)
- Lana AI Widget (ежедневный совет)
- Genetic Alerts (непереносимости)
- Quick Actions grid

### 4.3 Booking Hub (/booking)

**3-шаговый визард:**
1. Выбор специалиста (карточки с фото, рейтинг, специальности)
2. Выбор даты/времени (кастомный календарь)
3. Подтверждение (детали + оплата)

**AI-помощник (LanaBot):** анализирует маркеры пользователя → предлагает нужную специальность

### 4.4 Consultation Hub (/consultation) — ВОССТАНОВИТЬ

**4-шаговый flow:**
1. **Expert Directory** — каталог экспертов с выбором
2. **Schedule** — календарь + детали сессии
3. **Pre-Brief** — AI-чатбот готовит медицинский файл для врача:
   - Детектит ключевые слова (fatigue → MTHFR, swelling → Factor V Leiden)
   - Подсвечивает критические генетические риски
4. **Protocol** — итоговый протокол после консультации + PDF-экспорт

**Video Call:** полноэкранный оверлей с видео, таймером, управлением

### 4.5 Data Uplift (/uplift)

**3-шаговый flow:**
1. Upload zone (drag & drop)
2. Genome scanning (анимация обработки)
3. Gap Analysis Report (что покрыто, что нет)

### 4.6 NutriGenomics Hub (/nutrition)

**Компоненты:**
- Fuel Type Card — визуализация идеального соотношения БЖУ
- Intolerance Badges — непереносимости с severity
- Food Database — поиск + фильтрация продуктов с рекомендацией
- Nutrition Tracker — дневной трекер с прогресс-барами
- Meal Generator — AI-генератор меню на неделю
- Shopping List — автосписок покупок (checkbox)
- Supplement Protocol — стек добавок с дозировками и графиком

### 4.7 Neuro Dashboard (/neuro)

**Компоненты:**
- Brain Map — интерактивная SVG-карта мозга (hover по регионам)
- Cognitive Monitor — диаграммы нейромедиаторов (серотонин, дофамин, ГАМК, кортизол)
- Biohacking Schedule — таймлайн дневного протокола
- Brain Shield Protocol — карточки рекомендаций нейропротекции
- Кросс-навигация: кнопка "Consult" → /booking

### 4.8 Beauty Strategist (/beauty)

**Компоненты:**
- Lana Beauty AI — AI-инсайт (персональный анализ кожи)
- Skin Profile Card — коллаген/эластин/меланин визуализация
- Smart Shelf — рекомендации продуктов (с описанием и match-скором)
- Procedure Map — сетка процедур (по инвазивности: лёгкие → средние → тяжёлые)
- Anti-Age Timeline — горизонтальный таймлайн (20-30-40-50-60 лет)

### 4.9 Immunity Guardian (/immunity)

**Компоненты:**
- Health Shield Score — большой круговой скор (0-100)
- Detox Funnel — 3-фазный визуальный пайплайн детоксикации
- Inflammation Monitor — график IL-6/CRP с нормой
- Vitamin Lab — уровни витаминов (D, C, цинк) как "пробирки"
- Metropolis Guide — карточки адаптации к городской среде
- Lung Health Card — респираторные метрики
- Кросс-навигация: кнопка "Consult" → /booking

### 4.10 Intelligence Hub (/intelligence)

**AI-чат с RAG:**
- Полноэкранный чат с Gemini API (server-side)
- Knowledge Cloud — анимированные частицы в фоне
- Source Citation — каждый ответ с цитатами источников
- Cherry-picking logic:
  - VDR → Vitamin D
  - CYP1A2 → Caffeine
  - GLUT2 → Sugar
  - Приоритет: lab procedures из "Imported File 2", Alzheimer из "Case 33"

### 4.11 Telehealth (/telehealth)

**Видеосессия:**
- Dual video layout (врач + пациент)
- Genetic Live Feed — лента маркеров в реальном времени
- Smart Protocol — AI-сайдбар с рекомендациями
- Управление: mute/unmute, video on/off, end call
- Кнопка "Back to Dashboard"

### 4.12 Curator Chat (/chat)

**Чат с переключением AI/куратор:**
- Chat Interface — пузыри сообщений
- Message Input — ввод с send
- Daily Plan Sidebar — выдвижная панель дневного плана
- Goal Tracker — прогресс wellness-целей

### 4.13 Family Dashboard (/family)

**Мульти-профильное управление:**
- Profile Switcher — переключатель членов семьи (аватары)
- Baby Growth Tracker — развитие ребёнка (графики)
- Gerontology Panel — здоровье старших (мониторинг)
- Hereditary Risk Map — генеалогическое дерево рисков
- Family AI Advisor — AI-советы для семьи

### 4.14 Collection Wizard (/collection)

**4-шаговый гид сбора ДНК:**
1. Prep Checklist — чеклист подготовки
2. Swab Timer — таймер мазка (30 сек)
3. Drying Tracker — таймер сушки
4. Logistics Hub — инструкция отправки
- Collection AI — контекстный помощник

### 4.15 Admin Dashboard (/admin)

**BI-панель:**
- Sidebar-навигация (Overview, Patients, Lab, Experts, Settings)
- Revenue Chart — линейный график выручки
- Success Rate Chart — показатели тестов
- High Risk Table — таблица пациентов высокого риска
- Lab Logistics Table — статусы лаборатории
- Expert Efficiency Cards — KPI экспертов

### 4.16 Settings (/settings) — НОВЫЙ

**Страница настроек:**
- Personal info (имя, email, фото)
- Notification preferences
- Dark/Light mode toggle
- Language selector
- Data export (скачать все свои данные)
- Delete account

### 4.17 Profile (/profile) — НОВЫЙ

**Генетический профиль:**
- Все генотипы пользователя
- История результатов
- Загруженные файлы
- Активные протоколы

### 4.18 Auth Pages — НОВЫЕ

- **/login** — email + password, social login (Google)
- **/register** — регистрация + email confirmation
- **/reset-password** — восстановление пароля

---

## 4b. Internationalization (i18n) — RU + EN

### Подход

Использовать **paraglide-sveltekit** (или svelte-i18n) — компилируемая i18n с tree-shaking.

### Языки

| Code | Language | Default |
|------|----------|---------|
| `ru` | Русский | Yes (primary) |
| `en` | English | Fallback |

### Структура переводов

```
src/lib/i18n/
  ├── ru.json     — полный русский перевод
  ├── en.json     — полный английский перевод
  └── index.ts    — инициализация, locale detection
```

### Что переводится

- Все UI-тексты (кнопки, заголовки, плейсхолдеры, подсказки)
- Навигация (header, footer, sidebar)
- Алерты и уведомления
- Quiz (вопросы + варианты)
- Названия генов и описания — билингвальные
- AI-ответы — Gemini system prompt включает язык пользователя
- Admin dashboard — EN only (по желанию)

### Что НЕ переводится

- Научные термины (VDR, CYP1A2, MTHFR) — остаются латинскими
- Gene IDs, Kit IDs
- Названия API-эндпоинтов

### Переключатель языка

- В Settings (/settings) — селектор языка
- В Header — маленький флаг/код (RU/EN)
- Сохраняется в cookie + DB (user preferences)
- SSR-friendly: язык определяется на сервере (Accept-Language → cookie → DB)

### Пример структуры перевода (ru.json)

```json
{
  "nav": {
    "home": "Главная",
    "nutrition": "Нутригеномика",
    "neuro": "Нейро",
    "beauty": "Бьюти",
    "immunity": "Иммунитет",
    "intelligence": "AI Хаб",
    "booking": "Запись",
    "consultation": "Консультация",
    "family": "Семья",
    "chat": "Чат",
    "settings": "Настройки"
  },
  "dashboard": {
    "welcome": "С возвращением",
    "kit_status": "Статус набора",
    "genetic_profile": "Генетический профиль",
    "daily_tip": "Совет дня",
    "alerts": "Предупреждения",
    "quick_actions": "Быстрые действия"
  },
  "auth": {
    "login": "Войти",
    "register": "Регистрация",
    "logout": "Выйти",
    "email": "Email",
    "password": "Пароль",
    "forgot": "Забыли пароль?"
  }
}
```

### AI Prompts Localization

RAG Service system prompt включает:
```
Respond in {user.locale === 'ru' ? 'Russian' : 'English'}.
Use medical terms in their original Latin form with translation in parentheses.
```

---

## 5. Database Schema (Prisma)

### 5.1 Core Models

```
User
  id, email, password_hash, name, avatar_url
  role (USER | EXPERT | ADMIN)
  locale (RU | EN, default: RU)
  theme (LIGHT | DARK, default: LIGHT)
  created_at, updated_at

GeneticProfile
  id, user_id (FK)
  kit_id (unique)
  kit_status (ORDERED | RECEIVED | IN_LAB | RESULTS_READY)
  genotypes (JSON — VDR, CYP1A2, MTHFR, etc.)
  scores (JSON — vitamins, metabolism, neuro, immunity, antiaging, detox)
  alerts (JSON — intolerances array)
  daily_tip
  raw_data_url
  created_at, updated_at

FamilyMember
  id, owner_id (FK → User)
  name, relationship, birth_date, avatar_url
  profile_type (ADULT | CHILD | SENIOR)
  genetic_profile_id (FK, optional)

Booking
  id, user_id (FK)
  expert_id (FK)
  date, time_slot, duration
  status (PENDING | CONFIRMED | COMPLETED | CANCELLED)
  specialty
  notes

Consultation
  id, booking_id (FK)
  pre_brief (JSON — AI chat history)
  video_session_id
  protocol_summary
  recommendations (JSON array)
  next_steps
  pdf_url
  created_at

Expert
  id, user_id (FK)
  name, role, specialties (JSON), diploma
  photo_url, rating
  availability (JSON — days array)

QuizResult
  id, user_id (FK, optional — can be anonymous)
  answers (JSON)
  result_category
  created_at

ChatMessage
  id, user_id (FK)
  session_id
  sender (USER | AI | CURATOR)
  content
  metadata (JSON — risk alerts, citations)
  created_at

RagDocument
  id, source, content, section
  keywords (JSON array)
  embedding_vector (for future vector search)

NutritionPlan
  id, user_id (FK)
  fuel_type (JSON — fat/carb/protein ratio)
  intolerances (JSON)
  meal_plan (JSON — weekly)
  shopping_list (JSON)
  supplement_protocol (JSON)

AdminMetric
  id, metric_type, value, period
  created_at
```

### 5.2 Migration Strategy

**Phase 1 (Dev):** SQLite via Prisma — instant setup, no external deps
**Phase 2 (Prod):** PostgreSQL — change datasource in schema.prisma, run `prisma migrate`
**Phase 3 (Scale):** Add vector extension (pgvector) for RAG embeddings

---

## 6. API Layer (SvelteKit Server Routes)

```
src/routes/api/
  ├── auth/
  │   ├── login/+server.ts
  │   ├── register/+server.ts
  │   ├── logout/+server.ts
  │   └── me/+server.ts
  ├── profile/
  │   ├── +server.ts            — GET/PUT user profile
  │   └── genetic/+server.ts    — GET genetic data
  ├── booking/
  │   ├── +server.ts            — GET/POST bookings
  │   └── [id]/+server.ts       — GET/PUT/DELETE booking
  ├── consultation/
  │   ├── +server.ts            — GET/POST consultations
  │   └── [id]/protocol/+server.ts — GET/POST protocol
  ├── intelligence/
  │   └── chat/+server.ts       — POST (RAG + Gemini API)
  ├── nutrition/
  │   ├── plan/+server.ts       — GET/PUT nutrition plan
  │   └── meals/generate/+server.ts — POST (AI meal generation)
  ├── family/
  │   ├── +server.ts            — GET/POST family members
  │   └── [id]/+server.ts       — GET/PUT/DELETE member
  ├── quiz/
  │   └── +server.ts            — POST quiz result
  ├── uplift/
  │   └── upload/+server.ts     — POST file upload
  └── admin/
      ├── metrics/+server.ts    — GET admin metrics
      ├── patients/+server.ts   — GET patients list
      └── lab/+server.ts        — GET lab logistics
```

---

## 7. Component Architecture (Svelte)

### 7.1 Shared Components

```
src/lib/components/
  ├── layout/
  │   ├── Header.svelte          — DNA micro-helix + search + notifications
  │   ├── FooterNav.svelte       — persistent bottom navigation
  │   ├── Sidebar.svelte         — admin sidebar
  │   └── PageTransition.svelte  — DNA-strand page transition
  ├── ui/
  │   ├── Button.svelte
  │   ├── Card.svelte            — glass-morphism card
  │   ├── Input.svelte
  │   ├── Badge.svelte
  │   ├── Modal.svelte
  │   ├── Tabs.svelte
  │   ├── Toggle.svelte
  │   ├── Skeleton.svelte        — shimmer loading
  │   ├── Toast.svelte
  │   └── Tooltip.svelte
  ├── dna/
  │   ├── DNAHelix3D.svelte      — hero 3D DNA (Canvas/WebGL)
  │   ├── DNAMicroHelix.svelte   — header mini DNA
  │   ├── DNAWheel.svelte        — radar chart as DNA spiral
  │   ├── DNAParticles.svelte    — floating nucleotide particles
  │   └── DNATransition.svelte   — page transition effect
  └── charts/
      ├── RadarChart.svelte
      ├── LineChart.svelte
      ├── BarChart.svelte
      └── ProgressRing.svelte
```

### 7.2 Feature Components (per module, same structure as current)

Каждый модуль сохраняет все существующие компоненты из аудита. Переписываются на Svelte 1:1.

---

## 8. Feature Priority Matrix

### Phase 1 — MVP (launch)

| Feature | Description |
|---------|-------------|
| Landing + Quiz | Hero с живой ДНК, квиз, продукты |
| Auth | Login / Register / Sessions |
| Dashboard | Все виджеты, radar, AI-tip, alerts |
| Footer Nav | Persistent навигация по всем модулям |
| NutriGenomics | Полный модуль (7 компонентов) |
| Beauty Hub | Полный модуль (5 компонентов) |
| Immunity Hub | Полный модуль (6 компонентов) |
| Neuro Hub | Полный модуль (4 компонента) |
| Intelligence Hub | RAG Chat с Gemini |
| Settings / Profile | Базовые настройки |
| DB + API | Prisma + SQLite + все серверные роуты |

### Phase 2 — Extended

| Feature | Description |
|---------|-------------|
| Booking Hub | Полный визард + AI LanaBot |
| Consultation Hub | Восстановленный 4-step flow + видео |
| Telehealth | Видеосессия + genetic live feed |
| Curator Chat | AI/куратор с дневным планом |
| Family Dashboard | Мульти-профиль + наследственные риски |
| Collection Wizard | 4-step гид сбора материала |
| Data Uplift | Загрузка + gap analysis |

### Phase 3 — Scale

| Feature | Description |
|---------|-------------|
| Admin Dashboard | Полная BI-панель |
| PostgreSQL migration | SQLite → PostgreSQL |
| Payments | Подписки, оплата консультаций |
| Notifications | Push/email |
| RBAC | Роли: User, Expert, Admin |
| Vector search | pgvector для RAG embeddings |

---

## 9. Migration Notes (from current prototype)

### Что переносится

- **Бизнес-логика** всех 15 модулей (алгоритмы, data structures, flow)
- **12 data-файлов** → seed data для Prisma
- **RAG Service** → SvelteKit server route (/api/intelligence/chat)
- **Cherry-picking logic** → сохраняется в RAG service
- **Quiz logic** (useQuiz) → Svelte store
- **All component structures** → Svelte components 1:1

### Что меняется

- React → Svelte (компоненты)
- useState routing → SvelteKit file-based routing
- Tailwind → Custom CSS (Tiffany design system)
- Mock data → Prisma + SQLite
- Client-side Gemini → Server-side API route
- No footer → Full footer navigation
- No auth → Full auth system
- Orphan Consultation → Restored and connected

### Что добавляется

- 3D DNA animation system
- Dark/Light mode
- Settings page
- Profile page
- Auth pages (login, register, reset)
- Database with all schemas
- Server-side API layer
- Role-based access control
- Footer navigation on all screens

---

## 10. File Count Estimate (new project)

| Category | Count |
|----------|-------|
| Svelte pages | 18 |
| Svelte layouts | 3 |
| Shared UI components | 15 |
| DNA animation components | 5 |
| Chart components | 4 |
| Feature components (from modules) | ~85 |
| Server routes (API) | ~20 |
| Prisma schema | 1 |
| CSS files (design system) | 3-5 |
| Stores (Svelte) | 8-10 |
| **Total estimated files** | **~165** |
