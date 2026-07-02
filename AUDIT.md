# LANA DNA PROFILE - Audit Report

> Date: 2026-03-10
> Type: Full code audit of existing prototype
> Result: 84 компонента, 15 экранов, 12 data-файлов, 1 сервис

---

## 1. Текущая архитектура

SPA без роутера. Навигация через `useState` на 2 уровнях:

```
App.tsx (уровень 1: 6 вьюх)
  ├── landing      — лэндинг (Hero + Quiz + Products + Trust + Footer)
  ├── dashboard    ──► Dashboard.tsx (уровень 2: 8 вьюх)
  │     ├── dashboard    — основной хаб
  │     ├── booking      — запись к специалисту
  │     ├── uplift       — загрузка внешних ДНК
  │     ├── nutrition     — нутригеномика
  │     ├── neuro        — нейро-хаб
  │     ├── beauty       — бьюти-стратег
  │     ├── immunity     — иммунитет
  │     └── intelligence — RAG AI чат
  ├── telehealth   — телемедицина (видео)
  ├── chat         — чат с куратором / AI
  ├── family       — семейный ДНК-хранилище
  └── admin        — панель администратора
```

---

## 2. Карта экранов (15 штук)

### 2.1 Landing Page
| Компонент | Назначение |
|-----------|-----------|
| Hero | Hero-секция, кнопка "Start Quiz" |
| DNAHelix | SVG-анимация спирали (2 path + 20 частиц, opacity 20%) |
| QuizSection | Диагностический квиз (хук useQuiz) |
| ProductShowcase | Карточки продуктов |
| TrustSignals | Сертификаты, соц. доказательства |

**Footer:** Логотип, копирайт, скрытая кнопка "Admin"

### 2.2 Dashboard (основной хаб)
| Компонент | Назначение |
|-----------|-----------|
| StatusTracker | Трекинг набора: ordered → received → lab → results |
| ResultRadarChart | Радар: Vitamins, Metabolism, Neuro, Immunity, Anti-Aging, Detox |
| GeneticInsight | RAG-карточка анализа гена VDR |
| LanaAIWidget | AI-совет дня (клик → Intelligence Hub) |
| GeneticAlerts | Значки непереносимостей (лактоза, глютен, кофеин) |
| CollectionModal | Управление модалкой CollectionWizard |

**Кнопки хабов (7 шт):** Immunity, Beauty, Neuro, Nutrition, Upload, Book Expert, Collection Guide
**Quick Actions (6 шт):** Telehealth, Family Vault, Chat, Book Consultation, Download VCF, Order Supplements
**Floating Chat:** Круглая кнопка справа внизу

### 2.3 Booking Hub
| Компонент | Назначение |
|-----------|-----------|
| BookingHub | 3-шаговый визард |
| ExpertSelector | Выбор врача с фильтрами специальностей |
| SmartCalendar | Выбор даты/времени |
| LanaBotAdvisor | AI: детектит маркеры воспаления → перенаправляет к иммунологу |

### 2.4 Consultation Hub (ORPHAN - не подключён)
| Компонент | Назначение |
|-----------|-----------|
| ConsultationHub | 4-шаговый flow-оркестратор |
| ExpertDirectory | Каталог экспертов с выбором |
| CustomCalendar | Календарь записи |
| PreConsultationBot | AI пре-бриф: распознаёт симптомы → алерты генетических рисков |
| VideoCallInterface | Оверлей видеозвонка |
| ProtocolSummary | Итоговый протокол + экспорт PDF |

**Отличие от Booking:** Booking = записаться. Consultation = полный путь (AI пре-бриф → видеозвонок → генерация протокола)
**Статус:** Код полностью рабочий, но нигде не импортирован. consultationData.ts тоже не используется.

### 2.5 Data Uplift Module
| Компонент | Назначение |
|-----------|-----------|
| DataUpliftModule | 3-шаговый flow |
| FileUploadZone | Зона загрузки файлов (23andMe, Ancestry) |
| GenomeScanning | Анимация сканирования генома |
| GapAnalysisReport | Отчёт о пробелах в данных |

### 2.6 NutriGenomics Hub (7 компонентов)
| Компонент | Назначение |
|-----------|-----------|
| NutriGenomicsHub | Главный хаб |
| FuelTypeCard | Метаболический профиль (жиры/углеводы/белки) |
| IntoleranceBadges | Маркеры непереносимости |
| FoodDatabaseFilter | Поиск по базе продуктов |
| NutritionTracker | Дневной трекер макро/микро |
| MealGenerator | Генератор недельного меню |
| ShoppingList | Автогенерация списка покупок |
| SupplementProtocol | Персональный стек добавок |

### 2.7 Neuro Dashboard (4 компонента)
| Компонент | Назначение |
|-----------|-----------|
| NeuroDashboard | Главный хаб |
| BrainMap | Интерактивная визуализация мозга |
| CognitiveMonitor | Уровни нейромедиаторов (серотонин, дофамин, ГАМК, кортизол) |
| BiohackingSchedule | Дневной протокол |
| BrainShieldProtocol | Рекомендации нейропротекции |

Кросс-навигация: кнопка "Consult" → Booking Hub

### 2.8 Beauty Strategist Hub (5 компонентов)
| Компонент | Назначение |
|-----------|-----------|
| BeautyStrategistHub | Главный хаб |
| LanaBeautyAI | AI-инсайт по коже |
| SkinProfileCard | Коллаген, эластин, меланин |
| SmartShelf | Рекомендации продуктов |
| ProcedureMap | Процедуры (по инвазивности) |
| AntiAgeTimeline | Возрастная анти-эйдж шкала |

### 2.9 Immunity Guardian Hub (6 компонентов)
| Компонент | Назначение |
|-----------|-----------|
| ImmunityGuardianHub | Главный хаб |
| HealthShieldScore | Композитный иммунный скор |
| DetoxFunnel | 3-фазный детокс-пайплайн |
| InflammationMonitor | Трекинг IL-6/CRP |
| VitaminLab | Уровни витаминов D, C, цинк |
| MetropolisGuide | Адаптация городского образа жизни |
| LungHealthCard | Респираторные маркеры |

Кросс-навигация: кнопка "Consult" → Booking Hub

### 2.10 Intelligence Hub (RAG Chat)
| Компонент | Назначение |
|-----------|-----------|
| IntelligenceHub | Полноэкранный AI-чат |
| KnowledgeCloud | Анимированный фон |
| SourceCitation | Инлайн-цитирование источников |

**Бэкенд:** ragService.ts → Gemini 2.5 Flash API (temperature 0.3)
**Cherry-picking:** VDR→VitD, CYP1A2→Caffeine, GLUT2→Sugar, лабораторные процедуры, кейсы Альцгеймера

### 2.11 Telehealth Session
| Компонент | Назначение |
|-----------|-----------|
| TelehealthSession | Оркестратор сессии |
| VideoInterface | Двойной видеопоток (врач + пациент) |
| GeneticLiveFeed | Лента генетических маркеров в реальном времени |
| SmartProtocol | AI-сайдбар с протоколом |

**Проблема:** Нет onBack, использует window.history.back()

### 2.12 Curator Chat
| Компонент | Назначение |
|-----------|-----------|
| CuratorChat | Оркестратор чата |
| ChatInterface | Список сообщений с переключением AI/куратор |
| MessageInput | Поле ввода |
| DailyPlanSidebar | Выдвижная боковая панель |
| GoalTrackerWidget | Трекер wellness-целей |

### 2.13 Family Dashboard
| Компонент | Назначение |
|-----------|-----------|
| FamilyDashboard | Мульти-профильный дэшборд |
| ProfileSwitcher | Переключатель членов семьи |
| BabyGrowthTracker | Трекинг развития ребёнка |
| GerontologyPanel | Мониторинг здоровья старшего поколения |
| HereditaryRiskMap | Визуализация наследственных рисков (генеалогическое древо) |
| FamilyAiAdvisor | AI-рекомендации для семьи |

**Проблема:** Нет заголовка/back — закрывается через кнопку X в обёртке App.tsx

### 2.14 Admin Dashboard
| Компонент | Назначение |
|-----------|-----------|
| AdminDashboard | Главная панель с sidebar-навигацией |
| RevenueChart | График выручки по месяцам |
| SuccessRateChart | Показатели успешности тестов |
| HighRiskTable | Таблица пациентов с высоким риском |
| LabLogisticsTable | Логистика лаборатории |
| ExpertEfficiencyCards | Метрики эффективности экспертов |

**Проблема:** Нет пути назад в пользовательский дэшборд, нет авторизации

### 2.15 Collection Wizard (модалка)
| Компонент | Назначение |
|-----------|-----------|
| CollectionWizard | 4-шаговый визард (модалка) |
| PrepChecklist | Шаг 1: подготовка |
| SwabTimer | Шаг 2: таймер мазка |
| DryingTracker | Шаг 3: сушка |
| LogisticsHub | Шаг 4: отправка |
| CollectionAI | Контекстный AI-помощник |

---

## 3. Data Layer

| Файл | Используется | Содержимое |
|------|-------------|-----------|
| userProfile.ts | Dashboard, Family | Профиль, статус кита, скоры, генотипы, алерты |
| bookingData.ts | BookingHub | Врачи, пакеты, слоты |
| consultationData.ts | **ORPHAN** | 3 эксперта, критические риски, мок-протокол |
| nutriGenomicsData.ts | NutriGenomicsHub | Метаболизм, рационы, добавки, база продуктов |
| neuroData.ts | NeuroDashboard | Нейромедиаторы, ноотропы, регионы мозга |
| beautyData.ts | BeautyStrategistHub | Типы кожи, процедуры, продукты |
| immunityData.ts | ImmunityGuardianHub | Маркеры воспаления, витамины, фазы детокса |
| familyData.ts | FamilyDashboard | Члены семьи, детские/возрастные профили |
| telehealthData.ts | TelehealthSession | AI-подсказки, ключевые слова генов |
| chatData.ts | CuratorChat | Начальные сообщения, база знаний куратора |
| ragData.ts | IntelligenceHub | RAG-чанки, клинические ссылки |
| businessIntelligence.ts | AdminDashboard | KPI, выручка, лаб-логистика |

---

## 4. Навигационный аудит

### Ни на одном экране кроме лэндинга нет футера

| Экран | Header | Back | Footer | Кросс-навигация |
|-------|--------|------|--------|----------------|
| Landing | Fixed nav | - | Есть (лого + Admin) | Login → Dashboard |
| Dashboard | Есть | Logout | **НЕТ** | 7 хабов + 3 quick actions |
| BookingHub | Есть | Есть | **НЕТ** | Фильтры специальностей |
| ConsultationHub | Есть | Есть | **НЕТ** | Нет |
| DataUpliftModule | Есть | Есть | **НЕТ** | Нет |
| NutriGenomicsHub | Есть | Есть | **НЕТ** | Нет |
| NeuroDashboard | Есть | Есть | **НЕТ** | Consult → Booking |
| BeautyStrategistHub | Есть | Есть | **НЕТ** | Нет |
| ImmunityGuardianHub | Есть | Есть | **НЕТ** | Consult → Booking |
| IntelligenceHub | Есть | Есть | **НЕТ** | Нет |
| TelehealthSession | Есть | **НЕТ** | **НЕТ** | Нет |
| CuratorChat | Есть | Есть | **НЕТ** | Нет |
| FamilyDashboard | **НЕТ** | **НЕТ** | **НЕТ** | Нет |
| AdminDashboard | Sidebar | **НЕТ** | **НЕТ** | Нет |
| CollectionWizard | Модалка | X-close | - | Нет |

---

## 5. Обнаруженные проблемы

| Проблема | Severity | Описание |
|----------|----------|----------|
| Орфанный Consultation модуль | HIGH | 6 готовых компонентов + data-файл не подключены |
| Нет футера нигде кроме лэндинга | HIGH | Навигация между модулями только через Dashboard |
| Нет авторизации | HIGH | Dashboard доступен по клику кнопки, нет auth |
| Нет страницы настроек/профиля | MEDIUM | Нет возможности редактировать профиль пользователя |
| TelehealthSession без back-nav | MEDIUM | Только window.history.back() |
| FamilyDashboard без header | MEDIUM | Закрывается только через X-обёртку |
| AdminDashboard без пути назад | MEDIUM | Нет кнопки возврата в user dashboard |
| Нет RBAC | MEDIUM | Admin доступен всем |
| RAG требует API key | LOW | IntelligenceHub не работает без GEMINI_API_KEY |
| Все данные моковые | LOW | Нет бэкенда кроме ragService |

---

## 6. Итого

| Метрика | Значение |
|---------|----------|
| Активных компонентов | 78 |
| Орфанных компонентов (восстановить) | 6 |
| Data-файлов | 12 (1 орфан) |
| Сервисов | 1 (ragService) |
| Хуков | 1 (useQuiz) |
| Экранов | 15 |
| **Всего исходных файлов** | **99** |
