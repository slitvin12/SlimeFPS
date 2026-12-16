# SlimeFPS для Slime Rancher 2

Оптимизация графики и счётчик FPS как отдельный мод на **MelonLoader**. Собран из того же исходного кода, что и [Creator Toolkit](https://github.com/slitvin12/SR2-CreatorToolkit), и работает **без него**.

> *English:* SlimeFPS is a standalone MelonLoader deep graphics-optimization mod for Slime Rancher 2 (Unity 6 HDRP): native **NVIDIA DLSS / DLAA**, **AMD FSR 2 / Native AA**, and **TAAU** upscaling (HUD stays 100% native sharp), **FG Clean Frames** companion mode for Smooth Motion / AFMF 2 / Lossless Scaling, **12-pass HDRP RenderGraph `FrameSettings`** culling, distant ranch/actor & lighting relief, **Adaptive FPS Target** (`60 / 90 / 120 / 144 FPS`), **1% Low Telemetry HUD**, texture quality/streaming, LOD/decor/shadow controls, two one-click presets (**Balanced** / **Maximum FPS**), and full restoration (**Restore All**). Settings open with **F8** (`1180×720` window with compact `?` hints). Built from the same source as Creator Toolkit without requiring it; when both are installed, Creator Toolkit hands off automatically with zero duplicate counters or hook conflicts.

**Автор:** [slitvin12](https://github.com/slitvin12) · **Версия:** 1.2.0 · Неофициальный фанатский мод, не связан с Monomi Park.

## Требования

- Slime Rancher 2 **1.3.0** (Windows).
- [MelonLoader](https://github.com/LavaGang/MelonLoader) **0.7.x** (проверено на 0.7.3).

## Установка

1. Установите MelonLoader в папку игры и один раз запустите игру.
2. Скачайте `SlimeFPS.dll` со страницы [Releases](https://github.com/slitvin12/SlimeFPS/releases/latest).
3. Положите файл в `<папка игры>\Mods\`.
4. Загрузите сохранение и нажмите **F8** — откроются настройки графики. **Esc** закрывает окно. Клавишу можно переназначить кнопкой «изменить…» в шапке окна (удобно на ноутбуках); выбор хранится в `hotkey.cfg`.

   **Если F8 не нажимается и окно не открывается:** смените клавишу без окна — откройте блокнотом `<папка игры>\UserData\SlimeFPS\hotkey.cfg` (создаётся при первом запуске) и замените `menu.key=F8` на другую клавишу, например `menu.key=Home`, затем перезапустите игру. Подойдут имена клавиш Unity: `F2`–`F12`, буквы, цифры, `Home`, `End`, `PageUp`, `PageDown`, клавиши нумпада (`Keypad0`–`Keypad9`).

Язык интерфейса следует языку игры (9 языков игры: русский, английский, французский, немецкий, испанский, китайский, японский, корейский, португальский). Настройки хранятся в `<папка игры>\UserData\SlimeFPS\` (выбор счётчика FPS — в `capture.cfg`).

## Возможности

- **Нативный HDRP-апскейл (`Апскейл`).** Реальный **NVIDIA DLSS Super Resolution + DLAA**, **AMD FSR 2 + Native AA** и **TAAU** (`Native AA / Quality 67% / Balanced 58% / Perf 50% / Ultra / Свой 50–100%` + резкость). Масштабируется только 3D-камера — HUD, меню и шрифты остаются на 100% нативно чёткими. Встроенная честная диагностика железа (без фейковых тумблеров) и режим **FG Clean Frames** (отключает Motion Blur, DoF, Film Grain, хроматику и блики без просадки очереди кадров) для **NVIDIA Smooth Motion / AMD AFMF 2 / Lossless Scaling**.
- **Глубокая разгрузка HDRP и ранчо (`Сцена / HDRP`).** 12 безопасных и на 100% обратимых переключателей проходов HDRP RenderGraph (`SSR`, `SSAO`, `SSGI`, `Contact Shadows`, `Светопропускание`, `Volumetrics`, `Объёмные облака`, `Decals`, `Искажения`, `PostFX Lite`, `Bloom`, `Reflection Probes`); плавная разгрузка дальних актёров (скининг, аниматоры, частицы с защитой эффектов тарров/Classic Slimes) и сон/тени дальних плортов; отключение объёмного тумана HDRP, лимит каскадов теней, тени дальних ламп и травы, послойное отсечение камеры, рельеф, AA и кости.
- **Адаптивная цель FPS и телеметрия 1% Low (`Авто-FPS`).** Динамическая цель (`Выкл / 60 / 90 / 120 / 144 FPS`, уровни `T1–T4` с гистерезисом и опциональным адаптивным DRS, авто-пауза в меню/загрузках) + кольцевой буфер на 240 кадров без аллокаций: **Avg FPS, честный 1% Low, Avg/P99/Max мс и активный Tier** в шапке окна и компактном HUD.
- **Классические вкладки графики.** «Текстуры», «Дальность», «Эффекты», «Runtime FPS» — всего **7 подвкладок** в расширенном окне `1180×720` с кнопкой компактных подсказок `?`.
- **Пресеты и полный откат.** «Сбалансированный» — мягкая оптимизация, «Максимум FPS» — максимальная. «Восстановить всё» начисто возвращает исходные настройки игры.
- **Счётчик FPS и плавная загрузка.** Базовый счётчик FPS + расширенный Telemetry HUD в выбранном углу экрана; единственный кооперативный Harmony-хук сохраняет бюджет плавной загрузки после быстрой загрузки сцен.

Настройки графики временные: «Восстановить всё», смена сейва или выход из игры возвращают исходное состояние. Мод не содержит игровых читов и не меняет сохранения.

## Новое в 1.2.0

- **Нативный Unity 6 HDRP-апскейл (DLSS / DLAA / FSR 2 / TAAU):** реальный прирост GPU-производительности с сохранением нативной чёткости UI + честная проверка железа и режим **FG Clean Frames** для Smooth Motion / AFMF 2 / Lossless Scaling.
- **12 проходов HDRP RenderGraph `FrameSettings` и разгрузка ранчо:** индивидуальное отключение дорогих GPU-проходов без ошибок RenderGraph, пошаговая разгрузка дальних слаймов/куриц/плортов без пер-кадровых `FindObjectsOfType`, объёмный туман, каскады теней, дальние лампы и тени травы.
- **Адаптивная цель FPS и 1% Low Telemetry HUD:** автоматическое масштабирование нагрузки (`T1–T4`) + расширенный компактный оверлей телеметрии.
- **Обновлённое окно F8 (`1180×720`) и кнопка `?`:** все 7 подвкладок и 9 языков без обрезаний текста, полная совместимость с **Creator Toolkit v0.10.0**.
- **Замеры в живой игре** *(SR2 1.3.0 Unity 6 HDRP DX11, 1920×1080, Grey Labyrinth, без лимита FPS, 0 ошибок и 0 предупреждений Unity)*:
  - Ванилла: **81.9 FPS** (`13.11 мс`, 1% Low `52.6`)
  - **NVIDIA DLSS Quality (67%, 1288×724 → 1080p):** до **+19% FPS** в GPU-тяжёлых сценах; пиковые просадки (`Worst 1s`) снижены почти вдвое (`22.5 мс` вместо `40.1 мс`)
  - **AMD FSR 2 Quality (67%):** **85.6–92.9 FPS** (до **+14.7%**)
  - **12 проходов HDRP FrameSettings OFF:** **87.8–89.3 FPS** (**+9.0%**, `10.60 мс`)
  - Пресет **«Сбалансированный»:** **105.9 FPS (+29.3%)**, `9.18 мс` (`-30.0%`), 1% Low `61`
  - Пресет **«Максимум FPS»:** **128.7 FPS (+57.1%)**, `7.63 мс` (`-41.8%`), **1% Low 78 (+48.3%)**

## Новое в 1.1.1

- **Кооператив Lycoreia 2.0.0 / 2.1.0-rc4.** При активном ограничении FPS в фоне сетевая сессия держит минимум **30 FPS**, чтобы при сворачивании окна не проседал обмен сетевыми пакетами. Отслеживаются как новый `Lycoreia.Owned.Components.UI.ChatHud`, `InputGate`, так и оверлеи `LycoreiaMenu`, колесо кооп-доски `CoopWheel` и `WhatsNewPopup`: клавиша настроек (`F8`) не срабатывает и меню настроек не открывается поверх них.
- **Совместимость со Starlight.** Настройки SlimeFPS автоматически закрываются при открытии меню/консоли Starlight и не перехватывают ввод.
- **Совместимость с Classic Slimes (1.3.5+).** В фильтре оптимизации частиц защищены ауры, блики, огонь и глитч-частицы классических слаймов (а в самом Classic Slimes сканлайны защищены от размытия при низких мип-уровнях текстур).

## Совместимость с другими модами

Если рядом загружен [Creator Toolkit](https://github.com/slitvin12/SR2-CreatorToolkit), он сам отключает свою оптимизацию и счётчик FPS и показывает заметку о передаче управления на странице оптимизации. Двух счётчиков не бывает. Без Creator Toolkit SlimeFPS работает полностью самостоятельно. Также проверена совместимость с **Lycoreia 2.x**, **Starlight**, **[Classic Slimes](https://github.com/slitvin12/ClassicSlimes)** и **[SlimeMap](https://github.com/slitvin12/SlimeMap)**.

## Исходный код

Разработка ведётся в монорепозитории [SR2-CreatorToolkit](https://github.com/slitvin12/SR2-CreatorToolkit): каталог `src/slimefps` (host-класс и окно настроек) линкует общий код `src/creator` без изменений. Сборка — из корня того репозитория после подготовки `refs/` и локального .NET SDK (инструкция в его README):

```powershell
.\_work\dotnet\dotnet.exe build src\slimefps\SlimeFPS.csproj -c Release
```

## Проверено

Сборка: 0 предупреждений / 0 ошибок (`net6.0`). Офлайн-проверки: **5 200 PASS** (`CreatorToolkit.Tests`) + **1 044 PASS** (`FpsDeepPolicyTests` и регрессия оптимизации) + **20 PASS** (`immutable-gate`). Живая проверка в SR2 1.3.0: автономный `SlimeFPS v1.2.0` (`F8`, `hooks=1`), совместная работа с `Creator Toolkit v0.10.0` + `Lycoreia`, полный 8-режимный бенчмарк, визуальная проверка RU/EN/JA с `?` ВКЛ/ВЫКЛ и полный откат «Восстановить всё» — **0 ошибок, 0 исключений RenderGraph, 0 предупреждений Unity**.

## Лицензия

Код мода распространяется по лицензии [MIT](LICENSE). Сторонние материалы под неё не подпадают (подробно — [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)): Slime Rancher 2, её названия и графика принадлежат Monomi Park; значки и часть меток взяты с Fandom-вики ([CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)).