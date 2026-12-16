<p align="center">
  <a href="https://slitvin12.github.io/SlimeFPS/"><img src="docs/media/banner.webp" width="100%" alt="SlimeFPS 1.2.0 — нативный HDRP DLSS/FSR 2, отключение 12 проходов RenderGraph и телеметрия 1% Low для Slime Rancher 2"></a>
</p>

<p align="center">
  <a href="https://github.com/slitvin12/SlimeFPS/releases/download/v1.2.0/SlimeFPS-1.2.0.zip"><img src="docs/media/btn-download.png" width="32%" alt="Скачать SlimeFPS v1.2.0"></a>
  <a href="docs/MANUAL.md"><img src="docs/media/btn-manual.png" width="30%" alt="Открыть полное руководство"></a>
  <a href="https://slitvin12.github.io/SlimeFPS/"><img src="docs/media/btn-site.png" width="31%" alt="Открыть веб-страницу мода"></a>
</p>

<p align="center">
  <strong>Ускорь Slime Rancher 2 без читов и лишних модов: нативный DLSS / FSR 2, 12 проходов HDRP и Авто-FPS. Меню по F8.</strong><br>
  <a href="#установка">Установка</a> · <a href="https://github.com/slitvin12/SlimeFPS/releases/tag/v1.2.0">Релиз 1.2.0</a> · <a href="docs/MANUAL.md">Полное руководство</a> · <a href="https://slitvin12.github.io/SlimeFPS/?lang=en" lang="en">English</a>
</p>

## Глубокая оптимизация HDRP в одном окне

Загрузи сохранение и нажми **F8** в игре (клавишу можно сменить в шапке окна или в `hotkey.cfg`) — откроется компактная панель на **9 языках** (`RU`, `EN`, `FR`, `DE`, `ES`, `ZH`, `JA`, `KO`, `PT`), которая сама подстраивается под язык игры и ОС. Мод собран из того же кода, что и [Creator Toolkit](https://github.com/slitvin12/SR2-CreatorToolkit), но работает **полностью самостоятельно** и не содержит игровых читов.

<p align="center">
  <a href="https://slitvin12.github.io/SlimeFPS/#features"><img src="docs/media/showcase-upscale.webp" width="49%" alt="Окно SlimeFPS по F8: нативный HDRP-апскейл DLSS, DLAA, FSR 2 и TAAU"></a>
  <a href="https://slitvin12.github.io/SlimeFPS/#features"><img src="docs/media/showcase-culling.webp" width="49%" alt="Вкладка Сцена / HDRP: 12 проходов RenderGraph и разгрузка ранчо"></a>
</p>

Масштабируй только 3D-камеру при **100% чётком интерфейсе**, отключай тяжёлые проходы **Unity 6 HDRP RenderGraph**, разгружай переполненные загоны и следи за реальной плавностью по **1% Low HUD**. В замерах в Сером Лабиринте (`1080p`, без лимита кадров): **81.9 → 105.9 FPS (+29.3%)** на «Сбалансированном» и **128.7 FPS (+57.1%, 1% Low +48.3%)** на «Максимум FPS».

## Главные возможности

| Модуль | Что умеет | Где найти в меню |
| :--- | :--- | :--- |
| <img src="docs/media/icon-upscale.webp" width="40" alt="" align="absmiddle"> **DLSS / FSR 2 / TAAU апскейл** | Нативные **NVIDIA DLSS / DLAA**, **AMD FSR 2 / Native AA**, **STP** и **TAAU** (`50–100%` + резкость) при 100% чётком UI, честная диагностика GPU и режим **Чистые кадры FG** для Smooth Motion / AFMF 2 / Lossless Scaling. | **F8 → Апскейл** |
| <img src="docs/media/icon-hdrp.webp" width="40" alt="" align="absmiddle"> **12 проходов RenderGraph** | Обратимое отключение 12 тяжёлых проходов камеры HDRP `FrameSettings` (`SSR`, `SSAO`, `SSGI`, `Contact Shadows`, `Volumetrics`, облака, декали, `Bloom` и др.), объёмный туман, каскады теней и тени травы. | **F8 → Сцена / HDRP** |
| <img src="docs/media/icon-ranch.webp" width="40" alt="" align="absmiddle"> **Разгрузка ранчо и актёров** | Плавное замедление скининга и аниматоров вдали (`16–50 м`), сон и снятие теней с дальних плортов, фильтр частиц с защитой эффектов Варров и [Classic Slimes](https://github.com/slitvin12/ClassicSlimes). | **F8 → Сцена / HDRP** |
| <img src="docs/media/icon-autofps.webp" width="40" alt="" align="absmiddle"> **Авто-FPS и HUD 1% Low** | Динамическая цель (`60 / 90 / 120 / 144 FPS`, тиры `T1–T4` с гистерезисом и адаптивным DRS) + нулево-аллокационная телеметрия на 240 кадров: **Avg FPS, 1% Low, P99/Max мс и Tier**. | **F8 → Авто-FPS** · шапка окна |
| <img src="docs/media/icon-lang.webp" width="40" alt="" align="absmiddle"> **9 языков и кооператив** | 9 языков с CJK-типографикой, автоопределение локали ОС/регионов (`en-GB`, `zh-Hans`, [#1](https://github.com/slitvin12/SR2-CreatorToolkit/pull/1), спасибо `@Akiba275`), **кнопка смены языка в 1 клик** в шапке `F8` (`language.cfg`) и официальный SDK **Lycoreia** (≥30 FPS в фоне, защита чата и меню). | Шапка **F8** · **Runtime FPS** |

[Посмотреть все возможности и замеры на сайте →](https://slitvin12.github.io/SlimeFPS/#features)

## Установка

Нужны **Slime Rancher 2 1.3.0** для Windows и [MelonLoader 0.7+](https://github.com/LavaGang/MelonLoader/releases).

1. Закрой игру и сделай резервную копию сохранений.
2. Установи MelonLoader, один раз запусти игру и закрой её, чтобы появилась папка `Mods`.
3. [Скачай SlimeFPS-1.2.0.zip](https://github.com/slitvin12/SlimeFPS/releases/download/v1.2.0/SlimeFPS-1.2.0.zip) (или отдельный `SlimeFPS.dll`) и положи `SlimeFPS.dll` прямо в `Slime Rancher 2\Mods`.
4. Запусти игру, загрузи сейв и нажми **F8** (**Esc** закрывает окно).

```text
Slime Rancher 2/
└── Mods/
    └── SlimeFPS.dll
```

<details>
<summary><b>Как проверить, что мод загрузился (и как сменить F8 на ноутбуке)?</b></summary>

Открой `MelonLoader\Latest.log` и найди строку `SlimeFPS 1.2.0 initialized; optimization only, settings key F8, hooks=1.`. Клавишу можно сменить кнопкой **«изменить…»** в шапке окна или без запуска меню — открой `UserData\SlimeFPS\hotkey.cfg` и замени `menu.key=F8`, например, на `menu.key=Home`. Контрольные суммы лежат в [SHA256SUMS.txt](https://github.com/slitvin12/SlimeFPS/releases/download/v1.2.0/SHA256SUMS.txt).

</details>

<details>
<summary><b>Как работает с Creator Toolkit, Lycoreia 2.2.0-rc1, SlimeMap и Classic Slimes?</b></summary>

- **[Creator Toolkit](https://github.com/slitvin12/SR2-CreatorToolkit):** при совместной установке сам определяет `SlimeFPS.dll` и автоматически уступает ему оптимизацию и счётчик FPS — никаких дублей и конфликтов хуков.
- **Lycoreia `2.0 / 2.1.0-rc4 / 2.2.0-rc1` (кооп):** работает через официальный SDK v1 (без зависимости от `Lycoreia.dll`), удерживает минимум **30 FPS** в фоне в сетевой сессии и не открывает окно по `F8` поверх `ChatHud`, `InputGate`, `LycoreiaMenu`, `CoopWheel` и `WhatsNewPopup`.
- **[Classic Slimes](https://github.com/slitvin12/ClassicSlimes) и [SlimeMap](https://github.com/slitvin12/SlimeMap):** полная совместимость; фильтр частиц защищает ауры, огонь и глитч-эффекты классических слаймов, а `SlimeMap` спокойно работает рядом по `F7`.

</details>

<details>
<summary><b>Меняет ли SlimeFPS сохранения?</b></summary>

Нет. Все настройки графики **временные**: кнопка **«Восстановить всё»**, смена сейва или выход из игры полностью возвращают оригинальные параметры. Выбор клавиши, языка и счётчиков хранится отдельно в `UserData\SlimeFPS\` (`hotkey.cfg`, `language.cfg`, `capture.cfg`, `fps-telemetry.cfg`). Мод не содержит игровых читов.

</details>

## Документация

[Все 7 подвкладок](docs/MANUAL.md#обзор-7-подвкладок-окна-f8) · [Нативный HDRP-апскейл](docs/MANUAL.md#1-нативный-hdrp-апскейл-апскейл) · [Замеры производительности](docs/MANUAL.md#замеры-производительности) · [Новое в 1.2.0](docs/MANUAL.md#новое-в-120) · [Сборка из исходников](docs/MANUAL.md#сборка-из-исходников) · [Сообщить об ошибке](https://github.com/slitvin12/SR2-CreatorToolkit/issues)

---

Автор мода — [slitvin12](https://github.com/slitvin12). Другие моды серии: [Creator Toolkit](https://github.com/slitvin12/SR2-CreatorToolkit) · [SlimeMap](https://github.com/slitvin12/SlimeMap) · [Classic Slimes](https://github.com/slitvin12/ClassicSlimes). SlimeFPS — бесплатный неофициальный фанатский мод под лицензией [MIT](LICENSE). Slime Rancher 2 и игровые материалы © Monomi Park. [Подробнее о материалах](THIRD-PARTY-NOTICES.md).
