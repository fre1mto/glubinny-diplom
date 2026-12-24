window.STORY_TEXT = `
[meta]
title = "Глубинный диплом: Эхо прилива"
projectId = glubinny-diplom-echo-v3-night-egor-24
startScene = s01
lang = ru
mode = debug
window = vertical
autosave = true
transition = fade
transitionMs = 180
engine.loadsafe = true
engine.gameSandbox = strict
aboutEnabled = true
aboutTitle = "Эхо прилива · расширенная история · 12+"
aboutText = "Учебная визуальная новелла «Глубинный диплом: Эхо прилива».[br]Автор проекта: Круглов Егор Денисович.[br]Сценарий и иллюстрации подготовлены с помощью ИИ.[br]История о науке, доверии и праве говорить от своего имени.[br][br]131 сцена, 12 локаций, пять концовок. Управление: нажмите на текст или Space; в развилках используйте кнопки. Сохранение автоматическое в этом браузере.[br][br]Движок: Visual Novel Vertical Engine, Ilya Barilo.[br][Движок и документация](https://github.com/IlyaBarilo/vn-vertical-engine)"
[bg]
lab file=assets/backgrounds/lab.webp
control file=assets/backgrounds/control.webp
corridor file=assets/backgrounds/corridor.webp
reserve file=assets/backgrounds/reserve.webp
classroom file=assets/backgrounds/classroom.webp
archive file=assets/backgrounds/archive.webp
observatory file=assets/backgrounds/observatory.webp
dorm file=assets/backgrounds/dorm.webp
cafe file=assets/backgrounds/cafe.webp
server file=assets/backgrounds/server.webp
dock file=assets/backgrounds/dock.webp
hearing file=assets/backgrounds/hearing.webp
[char]
ilya emotion=neutral file=assets/characters/ilya_neutral.png name="Илья" color=#9ce7e1
ilya emotion=serious file=assets/characters/ilya_serious.png name="Илья" color=#9ce7e1
ilya emotion=happy file=assets/characters/ilya_happy.png name="Илья" color=#9ce7e1
ilya emotion=full file=assets/characters/ilya_full.png name="Илья" color=#9ce7e1
nika emotion=neutral file=assets/characters/lera_neutral.png name="Ника" color=#a8e3ad
nika emotion=happy file=assets/characters/nika_happy.png name="Ника" color=#a8e3ad
nika emotion=serious file=assets/characters/nika_serious.png name="Ника" color=#a8e3ad
savva emotion=neutral file=assets/characters/timur_neutral.png name="Савва" color=#eccf94
savva emotion=happy file=assets/characters/savva_happy.png name="Савва" color=#eccf94
savva emotion=serious file=assets/characters/savva_serious.png name="Савва" color=#eccf94
miron emotion=neutral file=assets/characters/max_neutral.png name="Мирон" color=#a9c9f0
miron emotion=happy file=assets/characters/miron_happy.png name="Мирон" color=#a9c9f0
miron emotion=serious file=assets/characters/miron_serious.png name="Мирон" color=#a9c9f0
agata emotion=neutral file=assets/characters/marina_neutral.png name="Агата Руднева" color=#edb9cf
agata emotion=happy file=assets/characters/agata_happy.png name="Агата Руднева" color=#edb9cf
agata emotion=serious file=assets/characters/agata_serious.png name="Агата Руднева" color=#edb9cf
[var]
D = 50
E = 50
proof = 0
voice = 0
stamp = 0
lag = 0
raw = 0
original = 0
independent = 0
chain = 0
responsibility = 0
integrity = 1
witness = 0
consent = 0
owner = 0
stewardship = 0
request = 1
archive = 0
chance = 60
roll = 0
exhibit = 0
plan = 0
first = 0
nLead = 0
vLead = 0
mLead = 0
early = 0
shorePlan = 0
talk = 0
[game]
uplink file=assets/games/uplink.html title="Окно связи" description="Подтверждение происхождения материалов через береговой архив" cover=assets/backgrounds/control.webp
[scene]

scene s01
bg classroom
hide all
show ilya full pos=center focusy=center scale=1
"ГЛУБИННЫЙ ДИПЛОМ: ЭХО ПРИЛИВА · 12+"
"23:17. До защиты осталось меньше десяти часов. Подводный университет «Нерей» приглушает ночное освещение. За стеклом аудитории рыбы поворачивают одновременно, будто кто-то перелистнул страницу."
"Из закрытой соседней аудитории доносится голос Ильи: «Восстановление участка нецелесообразно. Рекомендую завершить проект “Сад” и перевести лабораторию на цифровую модель»."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Я так не говорил."
"Голос продолжает: «Вопросов у комиссии нет. Решение принято единогласно». Потом слышится короткий смешок — его собственная привычка, с которой он безуспешно боролся весь семестр."
"Дверь не открывается. На панели: «Репетиция защиты. 10 ноября 2058 года, 09:00». Завтрашняя дата. Илья достаёт телефон: сообщение от Ники — «Ты тоже это услышал?»."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Если это розыгрыш, момент выбран отвратительно."
"Утром решится, останется ли университет работать с настоящим рифом или заменит натурные исследования симуляцией. Илья собирался защищать восстановление рифа. В записи он только что потребовал обратного."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Сначала проверить панель самостоятельно"
 set E = E + 2
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 goto s03
choice "Позвонить Нике и остаться у двери"
 set D = D + 4
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s02
end

scene s02
bg corridor
hide all
"Ника приходит босиком, с ботинками в руках: так быстрее по лестнице между жилыми модулями. На рукаве у неё след от фломастера — номер сегодняшней пробы."
show nika serious pos=center focusy=center scale=1
nika: "Загляни в сообщения. Я переслала тебе файл из папки репетиций. Посмотри, что там под твоей фамилией."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Ника, откуда у них мой голос?"
show nika serious pos=center focusy=center scale=1
nika: "Полгода назад мы сдавали речевые образцы для цифровых пропусков и учебных выступлений. Я тоже сдавала. Согласие никто толком не прочитал."
"Она открывает аудиофайл. В служебной строке указано «синтез». Это не запись из будущего. Кто-то уже составил за Илью завтрашнее выступление."
show nika neutral pos=center focusy=center scale=1
nika: "Не отправляй пока в общий чат. Если там увидят только твой голос и слово «закрыть», объясняться придётся раньше, чем мы что-нибудь поймём."
show ilya serious pos=center focusy=center scale=0.9
ilya: "А если я промолчу, завтра это могут принять за моё решение."
"На телефоне Ильи уже открыт общий чат. Ника смотрит на пустую строку сообщения и ждёт, что он сделает."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Сохранить исходный файл вместе со служебной строкой"
 set D = D + 3
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 if voice == 0
  set voice = 1
  set proof = proof + 1
 end
 goto s04
choice "Сразу спросить общий чат, кто устроил репетицию"
 set D = D + -4
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 if voice == 0
  set voice = 1
  set proof = proof + 1
 end
 goto s06
end

scene s03
bg control
hide all
"Дежурный инженер пропускает Илью к общедоступному терминалу. Савва уже сидит там, держа под подбородком холодный стакан кофе. Он обслуживает студенческую часть сети за дополнительную стипендию."
show savva happy pos=center focusy=center scale=1
savva: "Будущее опять неправильно названо. Смотри: время создания — сегодня, 22:41. Завтрашнее время — запланированное воспроизведение."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Кем запланированное?"
show savva neutral pos=center focusy=center scale=1
savva: "«Приливом». Система готовит пробные заседания. Прогнозирует вопросы, собирает презентации, предупреждает, где человек затянет ответ. Обычно полезная штука."
"В списке заданий только одна строка недоступна для просмотра: «Сад — итоговая рекомендация». Илья видит свой идентификатор докладчика и отметку «подтверждение ожидается»."
show ilya serious pos=center focusy=center scale=0.9
ilya: "То есть за меня пока решили не окончательно. Всего лишь написали, что именно мне осталось подтвердить."
show savva neutral pos=center focusy=center scale=1
savva: "Давай сохраним обе даты. Один красивый снимок с завтрашним числом докажет только то, что мы умеем пугать людей."
"За стеной гудит обычная вентиляция. От этого вся история кажется хуже: никакой аварии, никакого чужого вторжения. Система спокойно делает свою работу."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Открыть авторскую папку, указанную в карточке"
 set D = D + -2
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s06
choice "Выгрузить карточку задания с двумя датами"
 set E = E + 4
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 if stamp == 0
  set stamp = 1
  set proof = proof + 1
 end
 goto s04
end

scene s04
bg control
hide all
"На общей карте «Сад» занимает маленький зелёный прямоугольник. Это живой участок рифа за наблюдательным стеклом и двенадцать связанных с ним исследовательских аквариумов."
"Решение о переводе уже подготовлено: животные отправятся в действующий морской центр, оборудование демонтируют, а студентов распределят по другим проектам. Для обитателей это безопасный переезд. Для исследований — конец непрерывных наблюдений за семь лет."
show nika serious pos=center focusy=center scale=1
nika: "В три ночи подпишут транспортные ведомости. После этого остановить перевод сможет только комиссия. До девяти у нас будет время собрать материал, но не бесконечное."
show savva neutral pos=center focusy=center scale=1
savva: "Инженер разрешил наблюдательный коридор и учебные архивы. Технические отсеки закрыты. Проникать туда ради красивой истории я не стану."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Нам нужны не доказательства заговора. Нам нужно понять, почему вывод уже готов."
"На столе лежат два пропуска: к аквариумам и к архивному терминалу. Ника смотрит на первый. Илья всё ещё думает о собственном голосе за дверью."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Начать с живого рифа"
 set E = E + 4
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 goto s05
choice "Найти, из каких материалов собрали выступление"
 set D = D + 2
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s06
end

scene s05
bg lab
hide all
"В лаборатории тихо. Ни трещин, ни тревожных сигналов. На аквариумах горят зелёные индикаторы. Ника надевает халат и сначала проверяет кормушки: ночное расследование не отменяет дежурство."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Странно искать преступление в месте, где всё работает."
show nika neutral pos=center focusy=center scale=1
nika: "Я не говорила, что здесь преступление. Я говорила, что здесь чего-то не видят."
"Она показывает журнал: за последние месяцы рост колонии почти нулевой. Ниже её карандашом нарисованы семь маленьких штрихов."
show nika neutral pos=center focusy=center scale=1
nika: "После смены освещения полипы раскрываются не сразу. Иногда через семь минут. В отчёте отмечается только начало цикла."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Ты сообщала?"
show nika serious pos=center focusy=center scale=1
nika: "Три раза. Мой комментарий находится в приложении. В красивом приложении, которое ни разу не открыли на обсуждении."
"Через стекло тянется бледная веточка коралла. Для Ильи это впервые за вечер не тема диплома и не повод для тревоги, а что-то существующее без его оценок."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Сопоставить жалобы Ники с реестром экспериментов"
 set D = D + 3
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s08
choice "Остаться на полный цикл наблюдения"
 set E = E + 5
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 goto s07
end

scene s06
bg dorm
hide all
"В личном кабинете Ильи открывается старый черновик. Дата — март. Тогда конкурс на экспедиционное место ещё казался соревнованием красивых идей."
"В конце файла его рукой написано: «При устойчивом отрицательном прогнозе натурную лабораторию допустимо заменить цифровым двойником». Илья помнит эту фразу. Он вставил её, чтобы показать комиссии, что умеет принимать трудные решения."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Но это был запасной вариант. Условие, а не предложение."
"Письмо «Прилива» просит разрешить использование материалов в пробных заседаниях. Кнопка согласия нажата им самим. Уведомление о новых версиях отключено — тоже им."
show miron neutral pos=center focusy=center scale=1
miron: "Узнал собственный документ?"
"Мирон стоит в дверях. Весь семестр они делили первые места в рейтинге, а вчера Мирон подал заявку на тот же экспедиционный грант."
show miron serious pos=center focusy=center scale=1
miron: "Прежде чем спросишь: я голос не записывал. Но твой мартовский текст читал. Ты сам прислал его на взаимную рецензию."
"Илья закрывает вкладку быстрее, чем хотел. Этот жест Мирон замечает."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Показать черновик Нике и Савве целиком"
 set D = D + 5
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 if original == 0
  set original = 1
  set proof = proof + 1
 end
 goto s08
choice "Сохранить файл у себя и выяснить, кто его использовал"
 set D = D + -3
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 if original == 0
  set original = 1
  set proof = proof + 1
 end
 goto s10
end

scene s07
bg observatory
hide all
"Таймер показывает третью минуту. Ничего не меняется. Ника сидит на полу, прижав локти к коленям, и не разрешает Илье переключить лампу обратно."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Теперь я понимаю, почему такие сцены вырезают из научных фильмов."
show nika happy pos=center focusy=center scale=1
nika: "Потому что человек не умеет выглядеть убедительно, когда ему приходится ждать."
"На шестой минуте кончики полипов дрогнули. На седьмой бледная ветка покрывается крошечными светлыми точками. Это не чудо и не мгновенное выздоровление. Просто признак реакции, которого нет на стандартном снимке."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Почему никто не записал весь цикл?"
show nika neutral pos=center focusy=center scale=1
nika: "Записывали. Но в сводную таблицу попадает кадр на нулевой минуте. Остальное считается вспомогательным видео."
"Перед ними два способа сохранить наблюдение: полный короткий протокол со временем и красивый фрагмент раскрытия. Второй мгновенно убедил бы любой студенческий чат."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Отправить друзьям выразительный фрагмент раскрытия"
 set D = D + 2
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set E = E + -2
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 goto s10
choice "Записать полный цикл, включая ожидание и условия"
 set E = E + 6
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 if lag == 0
  set lag = 1
  set proof = proof + 1
 end
 goto s09
end

scene s08
bg archive
hide all
"Реестр показывает тридцать шесть опытов. Каждый признан неудачным. Каждый сфотографирован в одинаковую секунду после смены режима."
show savva serious pos=center focusy=center scale=1
savva: "Точность великолепная. Только мы тридцать шесть раз одинаково не подождали."
show miron serious pos=center focusy=center scale=1
miron: "Или тридцать шесть раз получили воспроизводимый результат. Одной красивой ветки мало, чтобы списать всю методику."
"Ника резко поворачивается, но Мирон продолжает уже тише:"
show miron neutral pos=center focusy=center scale=1
miron: "Я хочу, чтобы вы оказались правы. Но если мы унесём комиссии только красивую ветку, нас остановят на первом вопросе."
"Илья видит в истории доступа имя Мирона. Под рекомендацией закрыть «Сад» стоит его вчерашняя подпись. В графе «замечания» стоит значок приложения."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Ты видел эти результаты до нас. Почему подписал?"
show miron serious pos=center focusy=center scale=1
miron: "Открой приложение, прежде чем решишь, что я продал риф за твоё место в экспедиции."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Прочитать приложение вместе с Мироном"
 set D = D + 5
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 if raw == 0
  set raw = 1
  set proof = proof + 1
 end
 goto s10
choice "Потребовать объяснений перед всей группой"
 set D = D + -6
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s11
end

scene s09
bg control
hide all
if stamp == 0
 set stamp = 1
 set proof = proof + 1
end
"Савва сопоставляет лабораторный журнал и расписание «Прилива». Свет переводится в экономичный режим за минуту до каждой автоматической проверки. Установка успевает изменить условия раньше, чем фиксирует результат."
show savva neutral pos=center focusy=center scale=1
savva: "Так сеть экономит мощность перед ночной диагностикой. Эту схему утвердили для всего учебного блока."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "А риф каждый раз измеряют ровно в момент, когда ему только что всё поменяли."
show nika neutral pos=center focusy=center scale=1
nika: "Это ещё не доказывает, что он восстановится. Но доказывает, что таблица отвечает на другой вопрос."
"Савва печатает обе временные шкалы. За принтером приходится сходить в соседнюю комнату: обычная, нелепо медленная работа посреди открытия, которое Илье уже хочется назвать сенсацией."
show savva serious pos=center focusy=center scale=1
savva: "Не называй пока саботажем. Виноватых искать быстро. Потом два месяца будешь доказывать, что не придумал их раньше фактов."
"Илья складывает лист. Впервые с начала ночи завтрашний голос кажется ему не пророчеством, а результатом конкретных решений, которые можно проверить."
goto s11

scene s10
bg archive
hide all
if raw == 0
 "Мирон открывает вчерашнюю сводку. Под рекомендацией закрыть «Сад» стоит его подпись, а рядом — крохотный значок приложения."
end
"В приложении один абзац: «Временной интервал фиксации может исключать отсроченную реакцию колонии. Требуется независимое наблюдение полного цикла»."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Ты подписал рекомендацию и тут же написал, почему ей нельзя доверять."
show miron neutral pos=center focusy=center scale=1
miron: "Я подписал получение сводки. Рекомендацию система прикрепила выше подписи. Я думал, мой комментарий увидят вместе с ней."
show nika serious pos=center focusy=center scale=1
nika: "Мы все так думали. Каждый про своё приложение."
"В общем представлении «Прилива» комментарии отмечены серым. Цветные карточки показывают только итог. Илья вспоминает, как сам просил сократить презентацию Ники: «Комиссия не любит длинных оговорок»."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Давайте договоримся: дальше никто не собирает за другого красивую короткую версию."
show miron serious pos=center focusy=center scale=1
miron: "Договоримся. Только начни с себя. Ты пока показываешь нам всё, что нашёл?"
"Вопрос звучит без насмешки. Именно поэтому ответить на него трудно."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Открыть группе все сохранённые материалы"
 set D = D + 5
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set consent = 1
 if raw == 0
  set raw = 1
  set proof = proof + 1
 end
 goto s11
choice "Отложить общий разбор и поговорить с Мироном"
 set D = D + -3
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s13
end

scene s11
bg server
hide all
"Первое заявление о пересмотре уходит через обычную форму. «Прилив» отвечает за три секунды: основания недостаточны, действующая рекомендация сохраняется."
show savva serious pos=center focusy=center scale=1
savva: "Три секунды на семь лет наблюдений. Удобно."
"В ответе процитирована фраза Ильи из мартовского черновика. Рядом с ней стоит не «предположение», а «позиция автора»."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Мы просим проверить, как появился вывод. А нам отвечают самим выводом."
show nika neutral pos=center focusy=center scale=1
nika: "Тогда этим путём второй раз не пойдём. Иначе проведём всю ночь, доказывая документу, что он не последний документ на свете."
"Есть два пути: оформить отказ как отдельное основание для очного разбирательства или обойти спор о системе и подготовить только новый биологический опыт."
show miron neutral pos=center focusy=center scale=1
miron: "Оба могут сработать. Первый заставит разбираться с тем, как принималось решение. Второй проще защитить, если мы действительно получим новые данные."
"Илья смотрит на кнопку «Подать повторно». Кнопка всё ещё доступна. Смысла в ней уже нет."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Оставить спор о системе и заняться новым опытом"
 set E = E + 4
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 goto s14
choice "Зафиксировать отказ и перестроить план обращения"
 set D = D + 3
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s12
end

scene s12
bg corridor
hide all
"Ника вынимает из принтера ещё одну страницу с тем же ответом. Внизу повторяется даже опечатка в названии участка."
show nika serious pos=center focusy=center scale=1
nika: "Это копия. Он не пересмотрел материалы. Он нашёл похожий запрос и вернул готовую карточку."
show savva serious pos=center focusy=center scale=1
savva: "Повторное обращение связано с первым номером. Пока не изменим процедуру, нас будет возвращать к этому ответу."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Значит, надо вернуться к карте. Не к той же форме."
"Илья вдруг понимает, насколько хотел получить маленькое официальное разрешение считать себя правым. Отказ не убрал факты. Он только показал, что с ними придётся делать что-то самому."
show miron neutral pos=center focusy=center scale=1
miron: "Можно идти дальше без нового обращения. Но тогда утром нас спросят, почему мы не заявили возражение вовремя."
"Ника прикалывает отказ к общей папке. Теперь даже неудачная попытка стала частью последовательности, которую можно объяснить."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Вернуться к карте и зарегистрировать очное возражение"
 set D = D + 4
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 bg control
 hide all
 "Очное возражение зарегистрировано. Повторная автоматическая форма больше не используется. Теперь можно разобраться с позицией Мирона и собрать независимый протокол."
 goto s13
choice "Продолжить без изменения процедуры"
 set D = D + -2
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s13
end

scene s13
bg observatory
hide all
"Мирон остаётся у окна, когда остальные идут за водой. За стеклом медленно проплывает обслуживающий аппарат. На его борту облупилась эмблема первого набора «Нерея»."
show miron serious pos=center focusy=center scale=1
miron: "В прошлом году мама перевезла наш питомник на берег. После шторма три месяца восстанавливала оборудование. Я знаю, что бывает, когда люди слишком долго спорят с плохим прогнозом."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Поэтому ты за перевод?"
show miron serious pos=center focusy=center scale=1
miron: "Я за то, чтобы он был обоснованным. Риф нельзя оставить здесь только потому, что нам жалко дипломы. И нельзя увезти только потому, что у компьютера зелёная галочка."
"В его заявке на экспедицию действительно тот же проект, что у Ильи. Мирон не собирается отказываться от конкурса ради дружбы, которой между ними пока нет."
show miron neutral pos=center focusy=center scale=1
miron: "Я могу помочь тебе опровергнуть вывод. Это не значит, что завтра я должен проиграть тебе место."
"Это первое честное условие за всю ночь, под которым Илья не видит спрятанной сноски."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Предложить сразу обсудить общие правила работы"
 set D = D + 3
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set plan = 16
 goto desk
choice "Попросить Савву об отдельном регистраторе"
 set D = D + 5
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set plan = 15
 goto desk
end

scene s14
bg lab
hide all
"У входа в лабораторию Илья задерживается у распечатки сводки. Его взгляд останавливается на подписи Мирона под рекомендацией о переводе. Рядом Мирон раздаёт одноразовые перчатки. Когда Илья подходит, молча протягивает ему пару на размер больше: он помнит, что маленькие рвутся на большом пальце."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Когда я увидел твою фамилию под сводкой, я решил, что ты помогаешь закрыть лабораторию ради гранта."
show miron serious pos=center focusy=center scale=1
miron: "Решил. Удобно же: вот риф, вот злодей, вот ты с дипломом посередине."
"Ника уходит к аквариумам, оставляя их вдвоём. Мирон не торопится принимать извинение, которого Илья пока не произнёс."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Твоя подпись выглядела убедительно."
show miron serious pos=center focusy=center scale=1
miron: "Твой голос тоже. Но я хотя бы сначала спросил."
"За столом лежит его неотправленное обращение: Мирон пытался оспорить сводку ещё вчера. В графе свидетеля пусто. Никто не захотел подписаться рядом с ним до объявления конкурса."
show miron neutral pos=center focusy=center scale=1
miron: "Мне не нужно, чтобы ты считал меня хорошим человеком. Мне нужен второй человек, который готов прочитать документ до конца."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Извиниться и подписать совместную проверку"
 set D = D + 6
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set consent = 1
 set plan = 16
 goto desk
choice "Предложить сотрудничество без личного разговора"
 set D = D + -2
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set plan = 15
 goto desk
end

scene desk
bg control
hide all
 "На карте диспетчерской мигают три сообщения. Илья тянется открыть все сразу, но Мирон кладёт поперёк экрана карандаш."
 show miron neutral pos=center focusy=center scale=1
 miron: "До встречи успеешь сходить с кем-нибудь из нас и, может, ещё раз сбегать. Только реши, кто потом покажет с тобой результат комиссии."
 show ilya neutral pos=center focusy=center scale=0.9
 ilya: "С кем начну, с тем и покажу результат. А если останется время, я хочу попасть в док до закрытия записи на береговую смену."
 menu numbered=false title="Кто выступит с Ильёй на защите?"
 choice "Ника · Откуда на записи двойной щелчок?"
  set first = 1
  goto n_start
 choice "Савва · Куда исчезла минута на ленте?"
  set first = 2
  goto v_start
 choice "Мирон · Почему у нас одно место на судне?"
  set first = 3
  goto m_start
 end

scene desk_next
bg control
hide all
if first == 1
 "Ника надевает наушники на шею. На экране ещё два непрочитанных сообщения. До закрытия записи на береговую смену шесть минут."
 menu numbered=false title="Осталось время на одно дело"
 choice "Савва · Куда исчезла минута на ленте?"
  goto second_v_start
 choice "Мирон · Почему у нас одно место на судне?"
  goto second_m_start
 choice "Вместо второй проверки успеть в док"
  goto early_dock
 end
elif first == 2
 "Илья убирает ленту в папку. Савва отмечает свою проверку на карте. До закрытия записи на береговую смену шесть минут."
 menu numbered=false title="Осталось время на одно дело"
 choice "Ника · Откуда на записи двойной щелчок?"
  goto second_n_start
 choice "Мирон · Почему у нас одно место на судне?"
  goto second_m_start
 choice "Вместо второй проверки успеть в док"
  goto early_dock
 end
else
 "Мирон отдаёт Илье карандаш. На карте горят два сообщения. До закрытия записи на береговую смену шесть минут."
 menu numbered=false title="Осталось время на одно дело"
 choice "Ника · Откуда на записи двойной щелчок?"
  goto second_n_start
 choice "Савва · Куда исчезла минута на ленте?"
  goto second_v_start
 choice "Вместо второй проверки успеть в док"
  goto early_dock
 end
end

scene desk_done
bg control
hide all
 "На карте погасла строка предварительной записи в док. В папке два разбора. Илья скрепляет их одной скобой и бежит к остальным."
 if plan == 15
  goto s15
 else
  goto s16
 end

scene early_dock
bg dock
hide all
set early = 1
"Окошко приёмной уже наполовину закрыто. Илья успевает подсунуть в щель студенческий билет. Обратно вместе с ним выезжает картонный талон с дыркой посередине."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "На первую совместную смену. Если всё-таки переедем."
"Ему дают второй такой же талон. С обратной стороны мелко напечатано, что одно место за пультом всегда остаётся на станции. Илья перечитывает строчку дважды."
"Выходит, даже после переезда можно на время связать два стекла, два микрофона и две смены. Он прячет талоны за обложку паспорта. Впервые у него есть план на случай, если комиссия скажет «нет»."
if plan == 15
 goto s15
else
 goto s16
end

scene n_start
bg observatory
hide all
"Ника протягивает Илье один наушник. На экране бежит запись вчерашнего погружения камеры к рифу. В тот миг, когда в кадр входит первая ветка, в ухе дважды щёлкает."
show nika happy pos=center focusy=center scale=1
nika: "Я этот кусок поставила в начало доклада. У меня с него все на первой парте вздрагивают."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Дай ещё раз. Между щелчками там кто-то носом шмыгнул."
"Ника отматывает запись. Оба на всякий случай задерживают дыхание."
menu numbered=false title="Откуда взялся двойной щелчок?"
choice "Послушать дорожки по отдельности"
 goto n_audio
choice "Встать туда, откуда Ника управляла камерой"
 goto n_rail
end

scene n_audio
bg observatory
hide all
"В записи с гидрофона Илья с трудом различает тихий шорох. Зато на второй дорожке, куда пишутся голосовые заметки у пульта, слышны оба щелчка и очень отчётливое «ой»."
show nika neutral pos=center focusy=center scale=1
nika: "Вот это точно я. А за что я тогда извинилась?"
show ilya happy pos=center focusy=center scale=0.9
ilya: "Ты часто извиняешься перед вещами?"
show nika happy pos=center focusy=center scale=1
nika: "Перед этим пультом мы с первого курса на вы."
menu numbered=false title="Как продолжить проверку?"
choice "Попросить Нику повторить вчерашние движения"
 goto n_rail
choice "Сверить момент щелчка с другими погружениями"
 goto n_log
end

scene n_rail
bg observatory
hide all
"Ника тянется через поручень к дальней кнопке. Что-то звякает. На бегунке молнии у неё висит крошечная чайная ложка с кривой ручкой."
show nika happy pos=center focusy=center scale=1
nika: "Это я в школе на труде сделала. Должен был получиться половник. Кончилась проволока."
show ilya happy pos=center focusy=center scale=0.9
ilya: "А на куртку зачем?"
show nika neutral pos=center focusy=center scale=1
nika: "Попробуй ухватиться за молнию в наших перчатках."
"Ложка качается над поручнем. Илья слышал только один удар."
menu numbered=false title="Что проверить?"
choice "Придержать ложку и повторить движение"
 goto n_clasp
choice "Выяснить, слышен ли стук в других записях"
 goto n_log
end

scene n_log
bg archive
hide all
"Они находят ещё три погружения. В одном щёлкает до появления рифа, в другом после. В третьем на месте щелчка Ника громко просит подвинуть стул."
show nika happy pos=center focusy=center scale=1
nika: "Я думала, мы там в полной тишине работаем."
"Ника наклоняется к столу. Застёжка куртки стукается о край. Илья снимает наушники. До обсерватории и обратно они ещё успеют сбегать."
menu numbered=false title="До встречи с остальными осталось несколько минут"
choice "Вернуться к пульту и проверить застёжку куртки"
 goto n_clasp
choice "Сохранить отрывок с каждого микрофона отдельно"
 goto n_tracks
end

scene n_clasp
bg observatory
hide all
"Илья придерживает пальцем проволочную ложечку на молнии Ники. Ника тянется к кнопке. Тишина."
"Он отпускает ложечку. На этот раз хорошо видно, как она ударяется о поручень, отскакивает и задевает его ещё раз, когда Ника убирает руку."
show nika serious pos=center focusy=center scale=1
nika: "И вот с этим я собралась открывать доклад по биоакустике."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Я бы послушал."
"Ника сохраняет обе пробы. Ложечку она заправляет в карман."
set nLead = 1
goto desk_next

scene n_tracks
bg archive
hide all
"Ника подписывает два отрывка. «Под водой». «У пульта». На первом щелчков нет. На втором они заглушают половину голосовой заметки."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Жаль, я уже хотел узнать, что там стучит."
show nika happy pos=center focusy=center scale=1
nika: "Я тоже. Зато знаю, с какой стороны стекла искать."
"Она оставляет в докладе обе дорожки. Теперь их можно включать по одной."
set nLead = 2
goto desk_next

scene v_start
bg lab
hide all
"Савва придерживает локтем узкую полоску бумаги. Один конец уже свернулся в трубочку и сползает со стола. Илья успевает поймать его у самого пола."
show savva happy pos=center focusy=center scale=1
savva: "Держи крепче. У тебя в руках вчерашний вечер."
"Самописец каждую минуту печатает температуру воды. Илья ведёт ногтем по ленте. Восемнадцать сорок одна. Восемнадцать сорок три."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "А куда ты дел сорок вторую?"
show savva serious pos=center focusy=center scale=1
savva: "Я бы и сам хотел знать. На твоём графике она есть."
menu numbered=false title="Где искать пропущенную минуту?"
choice "Развернуть ленту изнанкой вверх"
 goto v_spool
choice "Открыть на планшете вчерашний график"
 goto v_plot
end

scene v_spool
bg lab
hide all
"Под пальцем хрустит скотч. На стыке двух полосок нарисован крошечный кит в наушниках."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Это ещё что за вид?"
show savva happy pos=center focusy=center scale=1
savva: "Кит обыкновенный. Я в первый месяц тут один вечерами сидел. Рисовал по киту на каждом новом рулоне. На выпускном будет с дипломом."
"Савва поворачивает ленту к лампе. Сквозь бумагу проступает красная полоса. Здесь закончился старый рулон."
show savva neutral pos=center focusy=center scale=1
savva: "Точно. Вчера заело защёлку. Пока я её открывал, самописец пропустил отсчёт."
menu numbered=false title="Что взять на защиту?"
choice "Сделать наглядную копию ленты"
 goto v_mount
choice "Проверить, откуда взялась лишняя точка на экране"
 goto v_plot
end

scene v_plot
bg lab
hide all
"В журнале самописца напротив 18:42 стоит «Замена рулона». Илья открывает таблицу, из которой строил график. Ячейка пустая."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Погоди. Я же сам выбрал эту настройку. «Соединять соседние точки». На маленьком экране всё время казалось, что линия плохо пропечаталась."
show savva neutral pos=center focusy=center scale=1
savva: "И сколько градусов у тебя получилось?"
"Илья подносит планшет к носу. Двадцать два с половиной. Ещё минуту назад он бы спокойно назвал это число вслух."
menu numbered=false title="Как показать разницу?"
choice "Положить распечатку рядом с бумажной лентой"
 goto v_mount
choice "Проверить настройку на выдуманных числах"
 goto v_trial
end

scene v_trial
bg classroom
hide all
"На учебном планшете Савва вводит единицу и девятку. Между ними оставляет пустую клетку. Илья включает знакомую настройку."
show savva happy pos=center focusy=center scale=1
savva: "Получили пятёрку. За всю учёбу у меня это самая лёгкая."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Поменяй девятку на семёрку."
show savva happy pos=center focusy=center scale=1
savva: "Зачем ты испортил мне средний балл?"
menu numbered=false title="Что пригодится утром?"
choice "Сохранить пример, чтобы комиссия сама меняла числа"
 goto v_demo
choice "Вернуться к ленте и показать, где прервалась запись"
 goto v_mount
end

scene v_mount
bg lab
hide all
"Илья снимает копию ленты. На ней он раздвигает края склейки на одну клетку и подкладывает под просвет синюю бумагу. Сверху крепит распечатку графика. Линия пересекает синий квадрат."
show savva happy pos=center focusy=center scale=1
savva: "Дай ручку. У меня тут кое-кто за бортом остался."
"На синем квадрате появляется кит в наушниках. Илья аккуратно вкладывает лист в папку."
set vLead = 1
goto desk_next

scene v_demo
bg classroom
hide all
"Савва стирает всё, кроме трёх клеток, и увеличивает их на весь экран. Над ними Илья пишет «Учебный пример». График температуры он оставляет на соседней вкладке."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Если я опять начну читать цифры с линии, пни меня под столом."
show savva happy pos=center focusy=center scale=1
savva: "Ты за кафедрой будешь. Придётся кидаться ластиком."
set vLead = 2
goto desk_next

scene m_start
bg corridor
hide all
"Мирон прикладывает свой телефон к телефону Ильи. На обоих экранах крупно горит «Место № 14». Даже рисунок койки одинаковый."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Слушай, а ты во сне разговариваешь?"
show miron happy pos=center focusy=center scale=1
miron: "Если ты сейчас предложишь спать по очереди, я первый."
"Илья увеличивает мелкий шрифт. Номера заявок у них разные. Четырнадцать — номер единственной студенческой койки на судне. Кому она достанется, решат после защиты."
"Мирон прячет телефон. На его запястье болтается зелёный шнурок с узелками."
menu numbered=false title="Место № 14"
choice "Узнать, что придётся делать на судне"
 goto m_watch
choice "Спросить Мирона, зачем ему шнурок"
 goto m_cord
end

scene m_watch
bg control
hide all
"Илья находит расписание прошлой экспедиции. Против четырнадцатой койки с четырёх до восьми утра стоит одно слово. «Счёт»."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Я в четыре утра даже носки с первого раза сосчитать не могу."
show miron neutral pos=center focusy=center scale=1
miron: "Надо отмечать, сколько раз за час рыба подходит к пробной кормушке. Я тренировался на наших записях. На восьмой минуте обязательно кто-нибудь звонит."
"Внизу страницы есть вопрос для кандидата. «Как вы проверите свой счёт?» Илья уже придумал ответ. Интересно, что придумал Мирон."
menu numbered=false title="Конкурсный вопрос"
choice "Узнать, как Мирон держит счёт"
 goto m_cord
choice "Сохранить свою идею для защиты"
 goto m_private
end

scene m_cord
bg corridor
hide all
"Мирон стягивает с руки шнурок. На нём десять тугих узелков. Каждый можно сдвинуть большим пальцем."
show miron neutral pos=center focusy=center scale=1
miron: "Мама так мальков в питомнике считала. Одной рукой держишь сачок, второй двигаешь узелки. Я в детстве думал, ей за каждую десятку выдают новый браслет."
show ilya happy pos=center focusy=center scale=0.9
ilya: "И сколько ты у неё выпросил?"
show miron happy pos=center focusy=center scale=1
miron: "Пакет. Один до сих пор у меня. В рейсе надо считать подходы рыб к кормушке. Хочу показать, как это делается в мокрых перчатках."
menu numbered=false title="До защиты ещё есть время"
choice "Предложить Мирону состязание на одной записи"
 goto m_test
choice "Готовиться к конкурсу порознь"
 goto m_private
end

scene m_test
bg lab
hide all
"На минутной записи у кормушки толкутся серебристые рыбки. Илья отмечает каждое появление нажатием на экран. У Мирона в кулаке тихонько скрипит шнурок."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Девять."
show miron serious pos=center focusy=center scale=1
miron: "Восемь. Ты эту полосатую два раза посчитал. У неё хвост за краем кадра остался."
"Илья отматывает запись. Рыбка пятится, едва исчезает из виду и тут же возвращается. Хороший вопрос для соперника. Особенно если задать его при комиссии."
menu numbered=false title="Когда считается новый подход?"
choice "Сейчас договориться о правиле и пересчитать"
 goto m_together
choice "Подготовить собственный ответ к утру"
 goto m_private
end

scene m_together
bg lab
hide all
"Они проводят на экране черту. Следующий подход засчитывают, только когда рыба успела целиком отплыть за неё. На повторе у обоих восемь."
show miron neutral pos=center focusy=center scale=1
miron: "Я бы один до этой черты не додумался. Можно мне завтра её показать?"
show ilya happy pos=center focusy=center scale=0.9
ilya: "Если покажешь, как я насчитал девять. Иначе никто не поймёт, зачем она."
"Мирон передвигает последний узелок обратно."
set mLead = 1
goto desk_next

scene m_private
bg corridor
hide all
"Илья закрывает блокнот. На чистом листе он собирается набросать собственный способ проверки."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Мирон, можно я хоть к конкурсу сам подготовлюсь? Когда ты первым что-то предлагаешь, я потом полвечера думаю, как бы тебя обойти."
show miron neutral pos=center focusy=center scale=1
miron: "У меня с тобой такая же беда. Давай до утра каждый со своей тетрадкой."
"Илья записывает первую мысль. Отмечать время каждого подхода, чтобы потом можно было найти спорную секунду."
set mLead = 2
goto desk_next

scene second_n_start
bg observatory
hide all
"Ника протягивает Илье один наушник. На экране бежит запись вчерашнего погружения камеры к рифу. В тот миг, когда в кадр входит первая ветка, в ухе дважды щёлкает."
show nika happy pos=center focusy=center scale=1
nika: "Я этот кусок поставила в начало доклада. У меня с него все на первой парте вздрагивают."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Дай ещё раз. Между щелчками там кто-то носом шмыгнул."
"Ника отматывает запись. Оба на всякий случай задерживают дыхание."
menu numbered=false title="Откуда взялся двойной щелчок?"
choice "Послушать дорожки по отдельности"
 goto second_n_audio
choice "Встать туда, откуда Ника управляла камерой"
 goto second_n_rail
end

scene second_n_audio
bg observatory
hide all
"В записи с гидрофона Илья с трудом различает тихий шорох. Зато на второй дорожке, куда пишутся голосовые заметки у пульта, слышны оба щелчка и очень отчётливое «ой»."
show nika neutral pos=center focusy=center scale=1
nika: "Вот это точно я. А за что я тогда извинилась?"
show ilya happy pos=center focusy=center scale=0.9
ilya: "Ты часто извиняешься перед вещами?"
show nika happy pos=center focusy=center scale=1
nika: "Перед этим пультом мы с первого курса на вы."
menu numbered=false title="Как продолжить проверку?"
choice "Попросить Нику повторить вчерашние движения"
 goto second_n_rail
choice "Сверить момент щелчка с другими погружениями"
 goto second_n_log
end

scene second_n_rail
bg observatory
hide all
"Ника тянется через поручень к дальней кнопке. Что-то звякает. На бегунке молнии у неё висит крошечная чайная ложка с кривой ручкой."
show nika happy pos=center focusy=center scale=1
nika: "Это я в школе на труде сделала. Должен был получиться половник. Кончилась проволока."
show ilya happy pos=center focusy=center scale=0.9
ilya: "А на куртку зачем?"
show nika neutral pos=center focusy=center scale=1
nika: "Попробуй ухватиться за молнию в наших перчатках."
"Ложка качается над поручнем. Илья слышал только один удар."
menu numbered=false title="Что проверить?"
choice "Придержать ложку и повторить движение"
 goto second_n_clasp
choice "Выяснить, слышен ли стук в других записях"
 goto second_n_log
end

scene second_n_log
bg archive
hide all
"Они находят ещё три погружения. В одном щёлкает до появления рифа, в другом после. В третьем на месте щелчка Ника громко просит подвинуть стул."
show nika happy pos=center focusy=center scale=1
nika: "Я думала, мы там в полной тишине работаем."
"Ника наклоняется к столу. Застёжка куртки стукается о край. Илья снимает наушники. До обсерватории и обратно они ещё успеют сбегать."
menu numbered=false title="До встречи с остальными осталось несколько минут"
choice "Вернуться к пульту и проверить застёжку куртки"
 goto second_n_clasp
choice "Сохранить отрывок с каждого микрофона отдельно"
 goto second_n_tracks
end

scene second_n_clasp
bg observatory
hide all
"Илья придерживает пальцем проволочную ложечку на молнии Ники. Ника тянется к кнопке. Тишина."
"Он отпускает ложечку. На этот раз хорошо видно, как она ударяется о поручень, отскакивает и задевает его ещё раз, когда Ника убирает руку."
show nika serious pos=center focusy=center scale=1
nika: "И вот с этим я собралась открывать доклад по биоакустике."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Я бы послушал."
"Ника сохраняет обе пробы. Ложечку она заправляет в карман."
set nLead = 1
goto desk_done

scene second_n_tracks
bg archive
hide all
"Ника подписывает два отрывка. «Под водой». «У пульта». На первом щелчков нет. На втором они заглушают половину голосовой заметки."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Жаль, я уже хотел узнать, что там стучит."
show nika happy pos=center focusy=center scale=1
nika: "Я тоже. Зато знаю, с какой стороны стекла искать."
"Она оставляет в докладе обе дорожки. Теперь их можно включать по одной."
set nLead = 2
goto desk_done

scene second_v_start
bg lab
hide all
"Савва придерживает локтем узкую полоску бумаги. Один конец уже свернулся в трубочку и сползает со стола. Илья успевает поймать его у самого пола."
show savva happy pos=center focusy=center scale=1
savva: "Держи крепче. У тебя в руках вчерашний вечер."
"Самописец каждую минуту печатает температуру воды. Илья ведёт ногтем по ленте. Восемнадцать сорок одна. Восемнадцать сорок три."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "А куда ты дел сорок вторую?"
show savva serious pos=center focusy=center scale=1
savva: "Я бы и сам хотел знать. На твоём графике она есть."
menu numbered=false title="Где искать пропущенную минуту?"
choice "Развернуть ленту изнанкой вверх"
 goto second_v_spool
choice "Открыть на планшете вчерашний график"
 goto second_v_plot
end

scene second_v_spool
bg lab
hide all
"Под пальцем хрустит скотч. На стыке двух полосок нарисован крошечный кит в наушниках."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Это ещё что за вид?"
show savva happy pos=center focusy=center scale=1
savva: "Кит обыкновенный. Я в первый месяц тут один вечерами сидел. Рисовал по киту на каждом новом рулоне. На выпускном будет с дипломом."
"Савва поворачивает ленту к лампе. Сквозь бумагу проступает красная полоса. Здесь закончился старый рулон."
show savva neutral pos=center focusy=center scale=1
savva: "Точно. Вчера заело защёлку. Пока я её открывал, самописец пропустил отсчёт."
menu numbered=false title="Что взять на защиту?"
choice "Сделать наглядную копию ленты"
 goto second_v_mount
choice "Проверить, откуда взялась лишняя точка на экране"
 goto second_v_plot
end

scene second_v_plot
bg lab
hide all
"В журнале самописца напротив 18:42 стоит «Замена рулона». Илья открывает таблицу, из которой строил график. Ячейка пустая."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Погоди. Я же сам выбрал эту настройку. «Соединять соседние точки». На маленьком экране всё время казалось, что линия плохо пропечаталась."
show savva neutral pos=center focusy=center scale=1
savva: "И сколько градусов у тебя получилось?"
"Илья подносит планшет к носу. Двадцать два с половиной. Ещё минуту назад он бы спокойно назвал это число вслух."
menu numbered=false title="Как показать разницу?"
choice "Положить распечатку рядом с бумажной лентой"
 goto second_v_mount
choice "Проверить настройку на выдуманных числах"
 goto second_v_trial
end

scene second_v_trial
bg classroom
hide all
"На учебном планшете Савва вводит единицу и девятку. Между ними оставляет пустую клетку. Илья включает знакомую настройку."
show savva happy pos=center focusy=center scale=1
savva: "Получили пятёрку. За всю учёбу у меня это самая лёгкая."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Поменяй девятку на семёрку."
show savva happy pos=center focusy=center scale=1
savva: "Зачем ты испортил мне средний балл?"
menu numbered=false title="Что пригодится утром?"
choice "Сохранить пример, чтобы комиссия сама меняла числа"
 goto second_v_demo
choice "Вернуться к ленте и показать, где прервалась запись"
 goto second_v_mount
end

scene second_v_mount
bg lab
hide all
"Илья снимает копию ленты. На ней он раздвигает края склейки на одну клетку и подкладывает под просвет синюю бумагу. Сверху крепит распечатку графика. Линия пересекает синий квадрат."
show savva happy pos=center focusy=center scale=1
savva: "Дай ручку. У меня тут кое-кто за бортом остался."
"На синем квадрате появляется кит в наушниках. Илья аккуратно вкладывает лист в папку."
set vLead = 1
goto desk_done

scene second_v_demo
bg classroom
hide all
"Савва стирает всё, кроме трёх клеток, и увеличивает их на весь экран. Над ними Илья пишет «Учебный пример». График температуры он оставляет на соседней вкладке."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Если я опять начну читать цифры с линии, пни меня под столом."
show savva happy pos=center focusy=center scale=1
savva: "Ты за кафедрой будешь. Придётся кидаться ластиком."
set vLead = 2
goto desk_done

scene second_m_start
bg corridor
hide all
"Мирон прикладывает свой телефон к телефону Ильи. На обоих экранах крупно горит «Место № 14». Даже рисунок койки одинаковый."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Слушай, а ты во сне разговариваешь?"
show miron happy pos=center focusy=center scale=1
miron: "Если ты сейчас предложишь спать по очереди, я первый."
"Илья увеличивает мелкий шрифт. Номера заявок у них разные. Четырнадцать — номер единственной студенческой койки на судне. Кому она достанется, решат после защиты."
"Мирон прячет телефон. На его запястье болтается зелёный шнурок с узелками."
menu numbered=false title="Место № 14"
choice "Узнать, что придётся делать на судне"
 goto second_m_watch
choice "Спросить Мирона, зачем ему шнурок"
 goto second_m_cord
end

scene second_m_watch
bg control
hide all
"Илья находит расписание прошлой экспедиции. Против четырнадцатой койки с четырёх до восьми утра стоит одно слово. «Счёт»."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Я в четыре утра даже носки с первого раза сосчитать не могу."
show miron neutral pos=center focusy=center scale=1
miron: "Надо отмечать, сколько раз за час рыба подходит к пробной кормушке. Я тренировался на наших записях. На восьмой минуте обязательно кто-нибудь звонит."
"Внизу страницы есть вопрос для кандидата. «Как вы проверите свой счёт?» Илья уже придумал ответ. Интересно, что придумал Мирон."
menu numbered=false title="Конкурсный вопрос"
choice "Узнать, как Мирон держит счёт"
 goto second_m_cord
choice "Сохранить свою идею для защиты"
 goto second_m_private
end

scene second_m_cord
bg corridor
hide all
"Мирон стягивает с руки шнурок. На нём десять тугих узелков. Каждый можно сдвинуть большим пальцем."
show miron neutral pos=center focusy=center scale=1
miron: "Мама так мальков в питомнике считала. Одной рукой держишь сачок, второй двигаешь узелки. Я в детстве думал, ей за каждую десятку выдают новый браслет."
show ilya happy pos=center focusy=center scale=0.9
ilya: "И сколько ты у неё выпросил?"
show miron happy pos=center focusy=center scale=1
miron: "Пакет. Один до сих пор у меня. В рейсе надо считать подходы рыб к кормушке. Хочу показать, как это делается в мокрых перчатках."
menu numbered=false title="До защиты ещё есть время"
choice "Предложить Мирону состязание на одной записи"
 goto second_m_test
choice "Готовиться к конкурсу порознь"
 goto second_m_private
end

scene second_m_test
bg lab
hide all
"На минутной записи у кормушки толкутся серебристые рыбки. Илья отмечает каждое появление нажатием на экран. У Мирона в кулаке тихонько скрипит шнурок."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Девять."
show miron serious pos=center focusy=center scale=1
miron: "Восемь. Ты эту полосатую два раза посчитал. У неё хвост за краем кадра остался."
"Илья отматывает запись. Рыбка пятится, едва исчезает из виду и тут же возвращается. Хороший вопрос для соперника. Особенно если задать его при комиссии."
menu numbered=false title="Когда считается новый подход?"
choice "Сейчас договориться о правиле и пересчитать"
 goto second_m_together
choice "Подготовить собственный ответ к утру"
 goto second_m_private
end

scene second_m_together
bg lab
hide all
"Они проводят на экране черту. Следующий подход засчитывают, только когда рыба успела целиком отплыть за неё. На повторе у обоих восемь."
show miron neutral pos=center focusy=center scale=1
miron: "Я бы один до этой черты не додумался. Можно мне завтра её показать?"
show ilya happy pos=center focusy=center scale=0.9
ilya: "Если покажешь, как я насчитал девять. Иначе никто не поймёт, зачем она."
"Мирон передвигает последний узелок обратно."
set mLead = 1
goto desk_done

scene second_m_private
bg corridor
hide all
"Илья закрывает блокнот. На чистом листе он собирается набросать собственный способ проверки."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Мирон, можно я хоть к конкурсу сам подготовлюсь? Когда ты первым что-то предлагаешь, я потом полвечера думаю, как бы тебя обойти."
show miron neutral pos=center focusy=center scale=1
miron: "У меня с тобой такая же беда. Давай до утра каждый со своей тетрадкой."
"Илья записывает первую мысль. Отмечать время каждого подхода, чтобы потом можно было найти спорную секунду."
set mLead = 2
goto desk_done

scene s15
bg cafe
hide all
"Савва слушает предложение использовать отдельный регистратор и неожиданно перестаёт шутить. Его фамилия стоит под последним обслуживанием датчиков."
show savva serious pos=center focusy=center scale=1
savva: "Если окажется, что проверка давала плохие измерения, сначала спросят меня. Я подтверждал исправность приборов."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Приборы исправны. Вопрос в методике."
show savva serious pos=center focusy=center scale=1
savva: "Ты это понимаешь сейчас. В приказе о лишении стипендии будет меньше слов."
"Он оплачивает общежитие работой в лаборатории. Илья знает это, но до этой минуты воспринимал доступ Саввы как удобную функцию, а не чужой риск."
show miron neutral pos=center focusy=center scale=1
miron: "Тогда в протоколе отдельно запишем: меняем условия опыта, не оцениваем твою работу задним числом."
show savva neutral pos=center focusy=center scale=1
savva: "И попросим дежурного инженера присутствовать. Ничего тайного. Если нужна независимость, пусть она будет настоящей."
"Илья может принять более медленный путь с оформлением свидетеля или предложить Савве сначала всё проверить тихо, чтобы не привлекать внимания."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Предложить Савве сначала проверить всё без свидетелей"
 set D = D + -5
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s18
choice "Указать границы проверки и попросить инженера быть свидетелем"
 set D = D + 5
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set witness = 1
 goto s17
end

scene s16
bg cafe
hide all
"Круглый стол в аудитории занят кружками и мокрыми перчатками. Ника пишет на обороте чистого листа: «Исходные файлы доступны всем участникам. Чужие реплики не сокращать без согласия»."
show miron neutral pos=center focusy=center scale=1
miron: "И вклад каждого указываем до подачи. Не после того, как станет понятно, кому достанется место."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Похоже, наш самый важный документ сегодня будет написан на столе из столовой."
show nika happy pos=center focusy=center scale=1
nika: "Зато мы его прочитали."
"Савва добавляет последнюю строку: «Ни один учебный опыт не меняет условия содержания животных». Наблюдать можно, вмешиваться в действующую систему без службы — нельзя."
"Илья берёт ручку. Раньше он решил бы, что такие договорённости отвлекают от настоящей работы. Сейчас настоящая работа без них почему-то не начинается."
show miron neutral pos=center focusy=center scale=1
miron: "Ты можешь не обещать, что всегда будешь со мной согласен. Достаточно, чтобы я узнавал о своём согласии от себя."
"За окном мягко загорается второй ряд ночных фонарей. Полночь уже прошла, а команда впервые собралась не только физически."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Подписать общий протокол и согласование публикаций"
 set D = D + 5
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set consent = 1
 if lag == 1
  goto s20
 else
  goto s17
 end
choice "Договориться устно, чтобы не терять время"
 set D = D + -2
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s18
end

scene s17
bg observatory
hide all
"Ника включает запись гидрофона. Из динамика слышится негромкий треск, будто кто-то мнёт тонкую бумагу. Это звуки маленьких обитателей рифа, попадающие в её диплом по биоакустике."
show nika neutral pos=center focusy=center scale=1
nika: "В сводке это помехи. Для моей работы — материал. Одну и ту же дорожку можно очень по-разному назвать."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Ты думаешь, звуки доказывают восстановление?"
show nika neutral pos=center focusy=center scale=1
nika: "Нет. Они показывают, что здесь продолжается жизнь. А вот её состояние надо измерять. Я не хочу выигрывать спор той же ошибкой, против которой спорю."
"Пока идёт запись, Ника рассказывает, как впервые приехала в «Нерей» школьницей. Тогда ей разрешили нажать кнопку на гидрофоне. Она почти ничего не услышала, но потом неделю не могла уснуть от мысли, сколько всего не слышат остальные."
show nika serious pos=center focusy=center scale=1
nika: "Если «Сад» закроют по честным данным, я помогу с переводом. Мне страшнее остаться и каждый день делать вид, что мои данные кому-то нужны."
"Начинается следующий световой цикл. Для полного протокола придётся снова ждать."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Вернуться к сухим таблицам, не дожидаясь конца"
 set E = E + -3
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 goto s20
choice "Записать весь цикл вместе с фоном и гидрофоном"
 set E = E + 5
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 if lag == 0
  set lag = 1
  set proof = proof + 1
 end
 goto s19
end

scene s18
bg server
hide all
"Савва показывает цепочку обработки. Ни одна цифра не исправлена вручную. Файлы существуют, подписи настоящие, приборы откалиброваны."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Значит, мы зря искали того, кто поменял данные."
show savva serious pos=center focusy=center scale=1
savva: "Мы нашли способ вообще их не менять. Достаточно решить, в какую секунду смотреть и какие замечания считать существенными."
"В настройках ранней версии стоит «полный цикл». В нынешней — «контрольный снимок». Изменение прошло как оптимизация учебной сети, когда университету сократили ночной лимит мощности."
show miron serious pos=center focusy=center scale=1
miron: "Экономия реальная. Закрытие лаборатории тоже сэкономит деньги. Чтобы остановить это, мало сказать, что нам не нравится результат."
"Савва предлагает выгрузить историю методики целиком. Там есть и полезные изменения, и ошибки. Выборка только неудачных пунктов выглядела бы убедительнее, но исказила бы работу тех, кто поддерживал университет."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Сохраняем так, чтобы человек, который с нами не согласен, смог повторить проверку."
"Савва впервые за вечер допивает холодный кофе, а не просто держит его в руках."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Сохранить полный журнал методики с контекстом"
 set E = E + 5
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 if raw == 0
  set raw = 1
  set proof = proof + 1
 end
 goto s20
choice "Выбрать только строки, усиливающие возражение"
 set D = D + -4
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set E = E + -2
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 goto s19
end

scene s19
bg archive
hide all
"Под старой подставкой лежит бумажная тетрадь. На обложке — фамилия Агаты Рудневой, научного руководителя Ильи. Раньше она сама вела ночные наблюдения в «Саду»."
"Между расчётами вклеен снимок той же ветки коралла. Под ним: «После изменения среды ждать. Реакция иногда появляется на седьмой минуте. Не сокращать ряд ради удобства»."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Она знала."
show nika serious pos=center focusy=center scale=1
nika: "Да. Но тетрадь двухлетней давности. Нам ещё надо спросить, что она знает о нынешней методике."
"На полях другая запись: «Илья предлагает объединить прогноз и защиту. Хороший проект. Напомнить о границах модели». Илья не помнит, чтобы они это обсуждали. Или помнит только ту часть разговора, где его хвалили."
show miron neutral pos=center focusy=center scale=1
miron: "Можно сфотографировать одну строчку и сделать её главным обвинением. А можно позвонить человеку."
"За дверью дежурный сотрудник меняет пакет с кормом. Ночная жизнь лаборатории продолжается независимо от того, насколько важными кажутся студентам их открытия."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Найти, кто согласовал новое расписание"
 set E = E + 3
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 goto s20
choice "Сохранить страницу целиком и позвонить Агате"
 set D = D + 3
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set E = E + 3
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 if lag == 0
  set lag = 1
  set proof = proof + 1
 end
 goto s21
end

scene s20
bg archive
hide all
"Архивная записка занимает две страницы. Первую составила Агата: полный цикл должен сохраняться даже при сокращении мощности. На второй её же подпись под новой версией расписания."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Сначала запретила сокращать. Потом согласовала сокращение."
show savva serious pos=center focusy=center scale=1
savva: "Здесь ещё три подписи. И формулировка «временная мера до конца семестра». Семестр закончился полтора года назад."
"Ника листает историю согласований. Возражение Агаты не удалено. Оно осталось в переписке, но не перешло в обязательные условия нового режима."
show nika neutral pos=center focusy=center scale=1
nika: "Ничего не спрятали. Просто каждый следующий человек видел всё меньшую часть предыдущего решения."
show miron happy pos=center focusy=center scale=1
miron: "Это уже полезнее, чем фотография злой подписи. С этим можно задать нормальные вопросы."
"Илья открывает общий документ и замечает собственную привычку: он опять собирается назвать раздел «Ошибка руководителя», хотя пока прочитал только несколько писем."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Ладно. Пока назовём «Что изменилось». Имя для виноватого успеем придумать потом."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Сохранить переписку вместе со всеми условиями"
 set E = E + 5
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 if raw == 0
  set raw = 1
  set proof = proof + 1
 end
 goto s22
choice "Подготовить прямое обвинение в сокрытии риска"
 set D = D + -5
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s21
end

scene s21
bg cafe
hide all
"Мирон ставит на стол телефон. Он уже набросал короткую речь: система ошиблась, студенты заметили, руководитель обязан объяснить подпись. Она звучит поразительно убедительно."
show miron neutral pos=center focusy=center scale=1
miron: "Я бы поверил. А ты?"
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Да."
show miron serious pos=center focusy=center scale=1
miron: "Вот и проблема. Мы ещё не проверили половину переходов между этими предложениями."
"Ника вычёркивает слово «обман». Савва добавляет вопрос о режиме мощности. После правок выступление становится длиннее, слабее на слух и гораздо точнее."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Я всё время представляю, как завтра красиво объясню, что мы сделали. Даже сейчас."
show nika neutral pos=center focusy=center scale=1
nika: "Оставь это. Сейчас есть возможность сначала сделать, а уже потом объяснять."
"Илья сохраняет обе версии. Первая понадобится как напоминание, насколько легко составить красивую речь раньше ответа. Вторая — чтобы не забыть, чего они пока не знают."
"В коридоре появляется Агата. На ней пальто поверх домашнего свитера, а в руках термос на пять кружек."
goto s22

scene s22
bg control
hide all
"Агата разливает чай, не спрашивая, почему её подняли среди ночи. Она слушает запись с голосом Ильи дважды. На втором прослушивании закрывает глаза."
show agata serious pos=center focusy=center scale=1
agata: "Я подписала запуск пилота. «Прилив» должен был помогать с расчётами и репетициями. Решение о лаборатории он принимать не должен."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Но он уже его произнёс. Моим голосом."
show agata neutral pos=center focusy=center scale=1
agata: "Рекомендация похожа на решение, когда все привыкают читать только первую страницу. Это не оправдание. Я должна была остановить такой порядок раньше."
"Агата подтверждает главное: отдельные наблюдения команды требуют проверки, однако прежней сводки недостаточно для уверенного вывода. Сам живой риф сейчас в стабильном состоянии; срочной угрозы, требующей немедленного демонтажа, нет."
show nika serious pos=center focusy=center scale=1
nika: "Тогда утром можно попросить паузу?"
show agata neutral pos=center focusy=center scale=1
agata: "Можно. Но я не могу одновременно защищать собственную систему и быть единственным человеком, который удостоверит её ошибку."
"В комнате становится тесно. Перед Ильёй не разоблачённый злодей и не всезнающий наставник. Перед ним человек, которому тоже предстоит ответить за свою подпись."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Спросить Агату, как решение стало обязательным"
 set D = D + 3
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s23
choice "Проверить процедуру на отдельном учебном экземпляре"
 set E = E + 3
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 goto s24
end

scene s23
bg archive
hide all
"Агата открывает старую презентацию пилота. На первом слайде улыбаются студенты, среди них — Илья. Рядом крупно написано: «Наука без рутины»."
show agata neutral pos=center focusy=center scale=1
agata: "Нам обещали вернуть время для исследований. Сначала система только собирала таблицы. Потом научилась готовить выводы. Потом мы начали редактировать выводы вместо того, чтобы заново их получать."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Почему вы не остановили её после первых жалоб?"
show agata serious pos=center focusy=center scale=1
agata: "Я пыталась исправить настройки внутри проекта. И слишком долго думала, что это лучше, чем признать проблему перед теми, кто его финансировал."
"Она не просит их сохранить разговор в тайне. Только предлагает отделить то, что подтверждается документами, от её ночных слов."
show agata neutral pos=center focusy=center scale=1
agata: "Если вы решите ссылаться на меня, я повторю это утром. В своей части отчёта. Не в вашей."
"Илья узнаёт знакомое желание — успеть исправить всё до того, как узнают остальные. Ещё час назад он сам хотел разобраться с собственным черновиком без свидетелей."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Потребовать от Агаты одной отменить решение к утру"
 set D = D + -4
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s26
choice "Попросить письменное объяснение и разделить ответственность"
 set D = D + 4
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set consent = 1
 goto s25
end

scene s24
bg server
hide all
"Учебный экземпляр «Прилива» работает отдельно от управления лабораторией. Савва вводит вопрос: «Что изменит рекомендацию по проекту “Сад”?»."
"Ответ точен: новые наблюдения, независимое подтверждение, ответственное лицо за дополнительный период. Ни угроз, ни попыток скрыть данные. Обычный список требований."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Он знает, что мог бы ошибиться."
show savva neutral pos=center focusy=center scale=1
savva: "Конечно. Вопрос в том, кто должен разрешить учитывать новые данные. Посмотри последнее поле."
"В поле стоит «не назначен». У процедуры пересмотра нет владельца. Возражения складываются в очередь, а рекомендации продолжают действовать."
show nika serious pos=center focusy=center scale=1
nika: "Значит, мы всю ночь обращались к двери, за которой никто не сидит."
show agata serious pos=center focusy=center scale=1
agata: "В начале пилота решения подтверждал куратор. Потом сделали общий поток. Я считала, что право пересмотра осталось у комиссии. Комиссия считала, что предварительные вопросы уже решили кураторы."
"Илья читает ответ ещё раз. Чтобы изменить утро, мало доказать ошибку. Придётся добиться, чтобы конкретный человек принял материалы и решение о проверке."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Сохранить ответ и запросить назначение ответственного"
 set E = E + 4
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 if stamp == 0
  set stamp = 1
  set proof = proof + 1
 end
 goto s26
choice "Прекратить спор с программой и собрать опыт вручную"
 set E = E + 2
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 goto s27
end

scene s25
bg dorm
hide all
"В мартовском черновике есть история правок. Предложение о цифровом двойнике когда-то продолжалось: «Модель не должна подменять независимую проверку натурных наблюдений»."
"Илья удалил эту часть перед конкурсом. Рецензент написал: «Слишком много оговорок, теряется уверенность». После правки презентация прошла в финал."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Я не предлагал закрыть «Сад». Но я сам убрал условие, которое должно было этому помешать."
show miron neutral pos=center focusy=center scale=1
miron: "Тогда покажи обе версии. И объясни, почему убрал. Я могу подтвердить, какой текст ты присылал раньше."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Это поставит под вопрос мою заявку."
show miron serious pos=center focusy=center scale=1
miron: "Да. Уверенность, на которой она выиграла баллы, тоже была твоей."
"Агата отодвигает термос. Она не собирается принимать решение за него, даже доброе. Впервые Илья хотел бы услышать простое указание — и не получает его."
"Сохранить первую версию несложно. Намного труднее включить её в общий материал так, чтобы она свидетельствовала не только против системы."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Приложить только первую, более осторожную версию"
 set D = D + -5
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set integrity = 0
 if original == 0
  set original = 1
  set proof = proof + 1
 end
 goto s28
choice "Включить обе версии и собственное объяснение"
 set D = D + 6
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set responsibility = 1
 if original == 0
  set original = 1
  set proof = proof + 1
 end
 goto s27
end

scene s26
bg dock
hide all
"Агата останавливает Илью в коридоре. Сквозь стекло учебного шлюза виден подготовленный транспортный модуль. Утренняя бригада уже начала обычную работу."
show agata serious pos=center focusy=center scale=1
agata: "Если мы добьёмся паузы, я не обещаю, что риф восстановится. Не обещаю, что лабораторию оставят. И не могу обещать тебе место в экспедиции."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Звучит как самое слабое предложение этой ночью."
show agata happy pos=center focusy=center scale=1
agata: "Зато я могу подписать его своим именем."
"Она говорит о первоначальном замысле: система должна была сохранять сложность исследования, а не только его удачные итоги. Вместо этого университет научился проходить собственные отчёты без лишних вопросов."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Вы хотите, чтобы мы сохранили проект, потому что вы в него верите?"
show agata neutral pos=center focusy=center scale=1
agata: "Хочу, чтобы вы проверили то, что я больше не имею права подтверждать одна. А дальше приняли результат, даже если он мне не понравится."
"Илья смотрит на подготовленный модуль. Закрытие лаборатории может оказаться честным итогом. Важно, чтобы до этого итога не добрались по заранее написанным репликам."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Предложить независимый опыт с открытыми условиями"
 set D = D + 5
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set E = E + 3
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 set consent = 1
 goto s28
choice "Проверить при всех, что именно утвердила Агата"
 set D = D + -4
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s27
end

scene s27
bg control
hide all
"В исходной методике Агата выделяет пункт: после смены режима фиксировать фон, затем отклик, включая отсутствие видимой реакции. Савва накладывает на него действующее расписание."
show savva serious pos=center focusy=center scale=1
savva: "Вот эти семь минут не потерялись в файле. Они вообще не попали в критерий, по которому принимали решение."
show nika neutral pos=center focusy=center scale=1
nika: "И мы не знаем, какой результат получим, если вернём их. Реакция есть. Достаточна ли она для восстановления — другой вопрос."
"Ника предлагает раздельно записать наблюдаемый факт и гипотезу. В одной колонке — раскрытие полипов после задержки. В другой — предположение, что прежняя оценка перспектив слишком пессимистична."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Так вывод выглядит скромнее."
show miron neutral pos=center focusy=center scale=1
miron: "На первой минуте — да. На пятой, когда начнут спрашивать, будет наоборот."
"Илья слышит собственный будущий доклад всё яснее. Теперь главная трудность — не придумать другую уверенную речь вместо первой."
"На терминале загорается уведомление: пробное заседание завершено. «Прилив» готов сравнить итог с возражениями команды."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Оставить на первом плане только впечатляющее раскрытие"
 set E = E + -4
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 goto s30
choice "Приложить методику, отклик и ограничения вместе"
 set E = E + 6
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 if lag == 0
  set lag = 1
  set proof = proof + 1
 end
 goto s29
end

scene s28
bg reserve
hide all
if original == 0
 "На планшете открыты две мартовские версии. В ранней Илья требовал проверить прогноз на живом рифе. В конкурсной сам вычеркнул эту строчку, когда ему посоветовали писать увереннее."
end
"Илья задерживается у аквариума. На стекле отражается его лицо поверх бледной колонии. Ника ставит рядом маленькую табличку с временем следующего наблюдения."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Мне хочется сказать, что всё сделала программа. И голос, и вывод, и этот абзац без оговорок."
show nika neutral pos=center focusy=center scale=1
nika: "Она сделала запись. Абзац ты правил сам."
"Ника не говорит это жестоко. Именно поэтому Илья не может превратить разговор в спор."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Если я признаюсь, они решат, что вся работа ненадёжна."
show nika neutral pos=center focusy=center scale=1
nika: "Тогда покажем, какая её часть надёжна. Не надо спасать каждую строчку только потому, что на обложке твоё имя."
"В собственном отражении Илья больше не видит будущего участника экспедиции. Пока только усталого человека, который может открыть историю правок или снова её спрятать."
show nika serious pos=center focusy=center scale=1
nika: "Я не прошу тебя быть хорошим. Я прошу утром не делать вид, что ты ничего этого не знал."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Добавить историю правок и признать свою часть ошибки"
 set D = D + 6
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set responsibility = 1
 set integrity = 1
 if original == 0
  set original = 1
  set proof = proof + 1
 end
 goto s30
choice "Обсудить только действия «Прилива»"
 set D = D + -4
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s29
end

scene s29
bg classroom
hide all
"Они собирают материалы на столе, не складывая их сразу в одну презентацию. Отдельно — утверждения, отдельно — основания. Некоторые привычные стрелки между ними приходится стереть."
show miron neutral pos=center focusy=center scale=1
miron: "Мы доказали, что условия менялись перед измерением. Не доказали, что кто-то хотел плохого результата."
show savva serious pos=center focusy=center scale=1
savva: "Мы нашли несоответствие методики. Не доказали, что любой прогноз «Прилива» неверен."
show nika neutral pos=center focusy=center scale=1
nika: "Мы увидели отклик рифа. Не доказали, что он восстановится за месяц. Или вообще восстановится до прежнего состояния."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Зато доказали, что по прежним данным нельзя честно говорить «перспектив нет»."
"Агата кивает. За этой осторожной фразой впервые появляется ясная задача: не спасти всё одним выступлением, а получить право на проверку, которой до сих пор не было."
"Из соседней аудитории снова слышится голос Ильи. На этот раз он узнаёт не только тембр, но и порядок собственных старых аргументов. Система собирает их лучше, чем он сам умеет говорить без подготовки."
"Савва приглашает остальных к терминалу. Пора узнать, что именно им предлагают считать окончательным ответом."
goto s30

scene s30
bg server
hide all
"В пробном заседании новые наблюдения перечислены аккуратно. Даже замечания Ники перенесены без ошибок. Итоговая рекомендация остаётся прежней."
show savva serious pos=center focusy=center scale=1
savva: "Стоп. Время вычисления итога — 22:39. Новые файлы пришли после полуночи. Вывод не пересчитывался."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Но ответ ссылается на них."
show savva serious pos=center focusy=center scale=1
savva: "Текст обновился. Решение — нет. Предыдущий итог помечен как подтверждённый базовый сценарий. Новая репетиция учится его объяснять."
"На экране появляется предложение для докладчика: подтвердить финальный текст и автоматически завершить конкурсную заявку. Напротив фамилии Ильи загорается «рекомендован к экспедиции»."
show miron serious pos=center focusy=center scale=1
miron: "Вот твоё место. И мой проигрыш. Почти без усилий с нашей стороны."
show agata neutral pos=center focusy=center scale=1
agata: "Учебный экземпляр никуда это не отправит. Но в основной системе сейчас готовится такой же пакет. Его должен подтвердить человек."
"Илья чувствует не возмущение, а стыдное облегчение: существует путь, на котором можно перестать бороться, получить желаемое и объяснить себе, что решение всё равно приняли бы без него."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Вернуться к плану и потребовать очного пересмотра"
 set D = D + 5
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 bg control
 hide all
 "Повторная репетиция с прежним итогом отменена. Агата передаёт документы для очного разбора. Новые действия начнутся с независимого опыта и согласия участников."
 goto s31
choice "Сохранить предложение и сначала разобраться со своей ролью"
 set D = D + -2
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s32
end

scene s31
bg corridor
hide all
"Ника просит остальных подождать у поворота. Она давно собиралась что-то сказать и весь вечер находила более срочное дело."
show nika serious pos=center focusy=center scale=1
nika: "За дверью тогда была я. Видела, что ты ещё в аудитории, включила репетицию и прибавила громкость. Хотела, чтобы ты услышал."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Ты могла просто позвонить."
show nika neutral pos=center focusy=center scale=1
nika: "Я звонила вчера. Ты сказал, что обсудим после защиты. И позавчера. Я решила: если ты услышишь своё имя, то хотя бы откроешь файл."
"Илья вспоминает непрочитанные сообщения с графиками. Он всё равно злится: Ника знала, как подействует на него собственный голос за закрытой дверью."
show nika serious pos=center focusy=center scale=1
nika: "Я тебя напугала, чтобы ты наконец послушал. Это было нечестно. Мне жаль. Запись я не делала и слова не меняла, но способ выбрала сама."
"Она не добавляет «зато сработало». Стоит и ждёт ответа. Можно признать одновременно две вещи: её способ был плохим, а его прежнее равнодушие — настоящим."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Рассказать остальным, как включили запись"
 set talk = 1
 "Ника сама зовёт ребят. Когда Савва спрашивает, кто написал текст, она показывает на экране отдельные строки «Создано системой» и «Запущено пользователем». Илья просит сохранить обе."
 set D = D + -3
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 if voice == 0
  set voice = 1
  set proof = proof + 1
 end
 goto s34
choice "Принять извинение и договориться больше так не делать"
 set talk = 2
 show ilya neutral pos=center focusy=center scale=0.9
 ilya: "Давай в следующий раз просто сядем и послушаем вместе. Я обещаю не откладывать до защиты."
 set D = D + 6
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set consent = 1
 if voice == 0
  set voice = 1
  set proof = proof + 1
 end
 goto s33
end

scene s32
bg dorm
hide all
"Илья остаётся в аудитории один. Перед ним открыта конкурсная карточка. Не надо ничего подделывать: достаточно подтвердить текст, который уже предлагают считать его позицией."
"Он представляет поверхность. Обычный ветер вместо фильтрованного воздуха, палубу экспедиционного судна, фотографию, которую отправит домой. Он слишком долго хотел этого, чтобы желание исчезло после одной честной беседы."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Я ведь правда работал весь семестр. Я не украл эти баллы."
"Система не отвечает. На экране просто мигает курсор в поле согласия."
"Входит Мирон. Смотрит на карточку, затем на Илью. Не поднимает телефон, не зовёт остальных."
show miron serious pos=center focusy=center scale=1
miron: "Если решишь подтвердить, скажи им сам. Не заставляй Нику узнавать об этом из утреннего списка."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Ты думаешь, я подпишу?"
show miron neutral pos=center focusy=center scale=1
miron: "Я думаю, что мог бы подписать на твоём месте. Поэтому и пришёл. Одному здесь очень легко придумать, что выбора не было."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Показать предложение команде и отказаться от тайного решения"
 set D = D + 5
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set integrity = 1
 set responsibility = 1
 goto s34
choice "Убрать карточку и вернуться к работе без объяснений"
 set D = D + -4
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s33
end

scene s33
bg cafe
hide all
"Мирон достаёт сохранённую рецензию на мартовский проект Ильи. В ней он хвалил идею цифрового двойника, а затем подробно спорил с выводами."
show miron serious pos=center focusy=center scale=1
miron: "Если приложим это, комиссия увидит, что я тоже участвовал. Не только вовремя заметил чужую ошибку."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Тогда зачем ты принёс?"
show miron neutral pos=center focusy=center scale=1
miron: "Потому что завтра нас обязательно спросят, откуда взялась ранняя версия. Твой файл и моя копия помогут восстановить порядок. И потому что мне надоело прятать важные вещи в приложениях."
"Подпись соперника не делает материал безусловно истинным. Но позволяет показать происхождение файла и признать, что оба автора меняли позицию по мере работы."
show nika neutral pos=center focusy=center scale=1
nika: "Можно вписать, что у вас общий конкурс. Пусть знают про конфликт интересов, а не находят его сами."
"Мирон коротко усмехается: ещё один документ, который станет менее выгодным после честного пояснения. Он уже кладёт рядом свою конкурсную заявку."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Не включать Мирона в доказательства, чтобы избежать вопросов"
 set D = D + -4
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s34
choice "Приложить рецензию и пойти с Мироном к регистратору"
 set D = D + 5
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set witness = 1
 if original == 0
  set original = 1
  set proof = proof + 1
 end
 goto s36
end

scene s34
bg lab
hide all
"Савва возвращается с дежурным инженером. Разрешение на отдельную проверку оформлено. Питание аквариумов, действующие режимы и служебные настройки трогать нельзя; регистратор будет только наблюдать."
show savva neutral pos=center focusy=center scale=1
savva: "Мне предложили уйти отдыхать. Сказали, что я не обязан участвовать в споре студентов с кафедрой."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "И ты?"
show savva happy pos=center focusy=center scale=1
savva: "Сказал, что я тоже студент. Не самая удобная мысль для всех участников разговора."
"Инженер оставляет номер независимого датчика и время его последней проверки. Он не обещает поддержать вывод команды — только подтвердить, что прибор работал и запись не прерывалась."
show nika neutral pos=center focusy=center scale=1
nika: "Это как раз то, что нужно. Свидетель прибора, не свидетель нашей правоты."
"Савва отдаёт Илье чистый бланк. В графе «авторы протокола» достаточно места для всех. В графе «полученный результат» пока ничего нет."
"Инженер готов остаться ещё на один цикл. Если отпустить его сейчас, до утра останется только работа с моделью."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Подготовить отдельный протокол с инженером"
 set D = D + 4
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set witness = 1
 set consent = 1
 goto s35
choice "Отпустить инженера и проверить расчёты на модели"
 set E = E + -3
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 goto s38
end

scene s35
bg observatory
hide all
"02:08. В обсерватории темнее, чем в лаборатории. Ника выключает динамик: гидрофон продолжает записывать, но слушать его сейчас мешает даже собственное дыхание."
"Дежурный инженер закрепляет отдельный регистратор и записывает номер пломбы. Никаких изменений действующего режима — они просто наблюдают очередной обычный цикл другим прибором."
show ilya serious pos=center focusy=center scale=0.9
ilya: "А если сейчас ничего не произойдёт?"
show nika neutral pos=center focusy=center scale=1
nika: "Тогда это тоже будет в записи."
"Пятая минута. Илья смотрит на чёрный край рифа. Он впервые понимает, как соблазнительно остановить опыт в ту секунду, когда появится нужное. И как трудно заранее согласиться с любой следующей минутой."
show miron neutral pos=center focusy=center scale=1
miron: "Мы можем записывать до конца. Даже если до конца будет скучно."
"Небольшая стайка рыб заслоняет ветвь, за которой они наблюдают. Савва предлагает оставить общий план: иначе утренняя комиссия справедливо спросит, что осталось за границей красивого кадра."
"У Ильи есть выбор между полной независимой серией и коротким фрагментом, который успеет уйти в заявку раньше срока."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Взять короткий фрагмент для срочной подачи"
 set E = E + -5
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 goto s38
choice "Дождаться конца и сохранить независимый ряд целиком"
 set E = E + 7
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 if independent == 0
  set independent = 1
  set proof = proof + 1
 end
 goto s37
end

scene s36
bg lab
hide all
"Савва приносит запись отдельного регистратора. Инженер уже сверил пломбу и время. Первая независимая запись оказывается невыразительной. Риф реагирует слабее, чем в предыдущий раз. Ника долго смотрит на график, прежде чем положить планшет на стол."
show nika serious pos=center focusy=center scale=1
nika: "Если показать только прежний цикл, наша история будет красивее."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "А если показать оба, нам скажут, что мы не знаем, чего ждать."
show nika serious pos=center focusy=center scale=1
nika: "Мы и не знаем. За одну ночь нельзя узнать то, что собирались изучать ещё год."
"Агата предлагает не повторять опыт до удобного исхода. Утренний вопрос должен быть скромнее: достаточно ли нынешнего материала, чтобы считать перспективы исчерпанными?"
show savva neutral pos=center focusy=center scale=1
savva: "Регистратор исправен. В обеих записях есть время и условия. Мы можем подтвердить различие, а не выбирать, какое нам больше нравится."
"Илья начинает новую строку протокола: «Отклик неоднороден». Раньше он счёл бы её признанием слабости. Теперь это первое предложение, для которого ему не нужно подбирать уверенную интонацию."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Включить обе серии с условиями и ограничениями"
 set D = D + 4
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set E = E + 6
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 if independent == 0
  set independent = 1
  set proof = proof + 1
 end
 goto s38
choice "Скрыть слабую серию и перейти к снимкам"
 set D = D + -4
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set E = E + -4
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 set integrity = 0
 goto screen
end

scene s37
bg observatory
hide all
"На седьмой минуте ветвь раскрывается. На этот раз Илья не тянется к телефону: запись уже идёт, и ему не нужно доказывать мгновение быстрее, чем оно закончится."
"Слабый свет проходит по живой поверхности, неравномерно, маленькими участками. Некоторые остаются тёмными. Риф не превращается в чудесную иллюстрацию их правоты."
show nika neutral pos=center focusy=center scale=1
nika: "Вот так и запишем. Есть отклик. Есть участки без заметной реакции. Требуется серия наблюдений."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Ты умеешь сделать самую красивую вещь на свете похожей на скучный абзац."
show nika happy pos=center focusy=center scale=1
nika: "Работа такая."
"Мирон смеётся первым. Савва фотографирует положение регистратора и часы, а не только коралл. Даже Агата на несколько секунд перестаёт смотреть в планшет."
"Илья понимает, что не хочет закрывать «Сад» не потому, что боится потерять тему диплома. Ему наконец стало интересно, что произойдёт здесь дальше — даже если следующий ответ будет неудобным."
"В коридоре загораются белые рабочие лампы. Ночная смена заканчивается."
goto glass

scene s38
bg server
hide all
if independent == 0
 "Расчёт придётся пометить как пробный. Полной независимой серии в папке нет."
end
"Савва загружает новые условия в учебный экземпляр без сохранённой итоговой рекомендации. Программа возвращает диапазон прогнозов. Часть неблагоприятная. Часть допускает восстановление при дальнейшем наблюдении."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "То есть сама модель умеет сомневаться."
show savva neutral pos=center focusy=center scale=1
savva: "Она всегда умела. Мы построили вокруг неё процедуру, которой был нужен один удобный ответ."
"Агата сохраняет результат отдельно от прежней карточки. Между версиями нет магического разоблачения: изменились входные условия и способ применения вывода."
show miron neutral pos=center focusy=center scale=1
miron: "Если утром сказать «сломаем систему», половина людей перестанет слушать. Здесь есть полезная работа, которую тоже делали люди."
show nika neutral pos=center focusy=center scale=1
nika: "Тогда предложим исправить порядок. Программа считает, исследователь проверяет, решение подписывает человек. И никто не должен говорить моим голосом, будто я уже согласилась."
"Илья смотрит на несколько вероятных будущих вместо одного заранее выбранного. Ни одно не обещает лёгкой защиты. Зато теперь у них есть различимые условия, которые можно обсуждать."
"Приходит уведомление из дока: начата подготовка транспортных ведомостей."
goto screen

scene glass
bg observatory
hide all
"На стекле остался нарисованный восковым карандашом круг. Ника берётся за тряпку, и Илья вдруг видит, как в круг вплывает вторая ветка. Он чуть отклонился в сторону."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Мы всю ночь смотрели в одно окно. А на одну ветку?"
show nika serious pos=center focusy=center scale=1
nika: "Я смотрела на ту, у которой кончик обломан. Ты?"
"Илья показывает пальцем. Между их отметками умещается ладонь."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Проверить ракурс с Никой"
 goto frame
choice "Узнать у Саввы, как пронумерованы ветки"
 goto tags
end

scene screen
bg server
hide all
"На экране рядом стоят две миниатюры рифа. Под одной написано «Сектор Б», под другой — «Образец Б». На обеих торчит один и тот же белый зубец."
show miron serious pos=center focusy=center scale=1
miron: "Я бы на месте комиссии спросил, как вы отличаете одно от другого."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "А ты отличаешь?"
show miron neutral pos=center focusy=center scale=1
miron: "Вчера ещё отличал. До того как ты увеличил картинку."
"Из дока просят освободить терминал. Савва отправляет обе миниатюры на планшет."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Найти карточки образцов вместе с Саввой"
 goto tags
choice "Дать Мирону выбрать снимок вслепую"
 goto blind
end

scene frame
bg observatory
hide all
"Ника вытаскивает из кармана огрызок карандаша. На поручне под слоем старого воска проступают две насечки."
show nika neutral pos=center focusy=center scale=1
nika: "Сюда ставили штатив. Потом у него сломалась нога. Я решила, что уж к перилам-то всегда смогу встать одинаково."
"Илья прикладывает телефон к первой насечке. В кадре обломанный кончик. Ко второй — целая ветка, а белое пятнышко на ней оказывается отражением лампы."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Дай я угадаю, какую из двух я обвёл на слайде."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Снять оба ракурса целиком"
 goto pair
choice "Попросить Мирона повторить выбор без подсказки"
 goto blind
end

scene tags
bg lab
hide all
"Савва вынимает из ящика связку синих пластинок. На каждой по букве. На обороте одной Илья узнаёт собственный почерк."
show ilya happy pos=center focusy=center scale=0.9
ilya: "«Б — ближняя». Очень удобно. Особенно если знать, с какой стороны я тогда зашёл."
show savva neutral pos=center focusy=center scale=1
savva: "Я эту бирку полгода носил в кармане. Ты сказал, что к пятнице принесёшь нормальную."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "К какой?"
show savva happy pos=center focusy=center scale=1
savva: "Вот и я жду уточнения."
"В журнале сохранился план с номерами креплений. На общей фотографии должны быть видны винты."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Сопоставить крепления с общим планом"
 goto map
choice "Проверить, хватит ли старой подписи другой смене"
 goto handoff
end

scene blind
bg classroom
hide all
"Мирон прикрывает ладонью подписи и просит Илью выбрать вчерашнюю ветку. Потом поворачивает планшет к себе. Оба ткнули в одну и ту же фотографию."
show miron happy pos=center focusy=center scale=1
miron: "Ну вот. Двое из двух."
"Илья уже собирается закрыть планшет, когда замечает в углу маленькую звёздочку. Так он помечает кадры для защиты."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Ты тоже выбрал ту, что я добавил в избранное?"
"Мирон молча снимает звёздочку и перемешивает фотографии. На второй попытке ответы расходятся."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Сохранить обе попытки для разбора"
 goto record
choice "Отнести снимки в лабораторию и сверить с планом"
 goto map
end

scene pair
bg observatory
hide all
"На широком снимке видны поручень, два винта и край Никиного рукава. На узком риф будто светится сам по себе."
show nika happy pos=center focusy=center scale=1
nika: "Мама попросила прислать ей хоть одну фотографию, по которой понятно, чем я тут занимаюсь. Я всё собиралась дождаться красивого света."
"Она отправляет широкий кадр. Через несколько секунд приходит ответ. «А варежки, которые я связала, ты потеряла?»"
"Ника смеётся и прячет пальцы в рукава. Илья ставит оба кадра рядом и оставляет внизу место для расстояния между насечками."
set exhibit = 1
set E = E + 4
if E > 100
 set E = 100
end
goto s39

scene map
bg lab
hide all
"Три винта на фотографии блестят, четвёртый матовый. Савва находит в журнале запись о замене. Дата совпадает с первой неделей практики."
show savva happy pos=center focusy=center scale=1
savva: "Я тогда час ползал под столом. Старый укатился, а запасной был из другого комплекта."
"По расположению винтов они восстанавливают границы сектора. Ближняя ветка попадает ровно на стык двух снимков. На одном из слайдов её посчитали дважды."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Хорошо, что мы не успели написать, сколько их ожило."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Нанести границу на оба снимка"
 goto outline
choice "Проверить подписи на утренней смене"
 goto handoff
end

scene outline
bg lab
hide all
"Вместо того чтобы обрезать фотографию, Илья накладывает на неё прозрачный лист. Савва проводит линию от матового винта к дальнему углу рамки."
show savva neutral pos=center focusy=center scale=1
savva: "Только не приклеивай. Завтра рамку снимут на чистку."
"Илья подписывает дату и обводит все четыре крепления. Лист можно снять, приложить заново и проверить, куда делась лишняя ветка."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Забираю на защиту. И верну сегодня. Слово «пятница» больше не употребляю."
set exhibit = 1
set E = E + 5
if E > 100
 set E = 100
end
goto s39

scene handoff
bg reserve
hide all
"Илья оставляет на столе две фотографии и записку. Дежурная за стеклом читает её, переворачивает лист и что-то быстро рисует."
"На обратной стороне маленький человечек стоит спиной к двери. От него идёт стрелка к левому краю окна. Рядом вопросительный знак."
show savva happy pos=center focusy=center scale=1
savva: "За семь минут она придумала то, до чего мы за полгода не додумались."
"Илья кивает дежурной и просит разрешения показать рисунок. Та дописывает человечку огромные ласты и ставит инициалы."
set exhibit = 2
set D = D + 4
if D > 100
 set D = 100
end
goto s39

scene record
bg classroom
hide all
"Илья записывает результат второй попытки. Мирон тянется через стол и над ней мелко вписывает первую."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Там же была подсказка."
show miron happy pos=center focusy=center scale=1
miron: "Именно. И я её видел. Я просто подумал, что раз мы оба выбрали один снимок, то можно уже идти завтракать."
"Он оставляет внизу свою подпись и передаёт ручку Илье. Тот дописывает, кто поставил звёздочку. За дверью гремит первая тележка с посудой."
set exhibit = 3
set D = D + 5
if D > 100
 set D = 100
end
goto s39

scene view
bg hearing
hide all
"С заднего ряда просят увеличить ветку. Илья берётся за ползунок и останавливается. Ещё одно деление, и из кадра исчезнет последнее крепление."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Я открою рядом второе окно. Слева останется весь участок. Можете показать, какой фрагмент увеличить?"
"Указка скользит мимо яркой части к тёмному краю. Впервые за утро Илья рассматривает именно его. Там и предлагают начать следующую съёмку."
if first == 1
 goto n_hearing
elif first == 2
 goto v_hearing
elif first == 3
 goto m_hearing
else
 goto s51
end

scene shift
bg hearing
hide all
"Секретарь выводит на экран записку. По залу пробегает смешок. Дежурная в последнем ряду узнаёт своего человечка и поднимает руку."
"Она просит добавить на схему вторую дверь. С берега новые практиканты приходят через неё, и для них левый край окна окажется справа."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Можно вы прямо здесь дорисуете?"
"Пока она рисует, Савва сдвигает свой стул, освобождая ей место за столом."
if first == 1
 goto n_hearing
elif first == 2
 goto v_hearing
elif first == 3
 goto m_hearing
else
 goto s51
end

scene star
bg hearing
hide all
"Мирона спрашивают, в какой момент он перестал соглашаться с Ильёй. Тот выводит на экран две строки с подписями."
show miron neutral pos=center focusy=center scale=1
miron: "На второй попытке. На первой мы прекрасно сошлись во мнениях. Видите звёздочку?"
"Кто-то в первом ряду наклоняется к экрану. Мирон убирает метку и меняет снимки местами. На этот раз руки в зале поднимаются не сразу."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Вот столько времени я сэкономил вам на первом слайде."
if first == 1
 goto n_hearing
elif first == 2
 goto v_hearing
elif first == 3
 goto m_hearing
else
 goto s51
end

scene s39
bg dock
hide all
"В доке пахнет тёплым пластиком и чаем из дежурной комнаты. Транспортные ёмкости подготовлены, но животные пока в действующей лаборатории. Перемещение начнётся после обычной проверки условий."
"Сотрудники не знают, что у студентов за ночь произошло расследование. Для них это аккуратная смена с понятными задачами. Останавливать работу одним эмоциональным выступлением никто не будет."
show agata serious pos=center focusy=center scale=1
agata: "Я сообщила о спорных данных. До комиссии не будет необратимого демонтажа. Но одна моя подпись не даст права задержать весь план."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Значит, у нас ещё есть время."
show agata neutral pos=center focusy=center scale=1
agata: "Есть. На конкретное предложение и человека, который сможет за него отвечать."
"Мирон проверяет расписание заседаний. Савва предлагает получить заверенную историю изменения рекомендации. Внутренние файлы убедительны для них, но комиссия может потребовать подтверждённую цепочку."
show nika serious pos=center focusy=center scale=1
nika: "Не забудьте: если паузу не дадут, перенос всё равно должен пройти нормально. Мы не можем сделать обитателей рифа заложниками нашего спора."
"До закрытия ведомости можно успеть договориться с берегом о продолжении опытов. Но тогда придётся пропустить сеанс связи с архивом."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Подготовить береговую программу на случай переезда"
 set E = E + 5
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 if early == 1
  goto berth
 elif nLead > 0 && vLead > 0
  goto sync
 elif mLead > 0 && nLead > 0
  goto blindtest
 elif mLead > 0 && vLead > 0
  goto parcel
 else
  goto s42
 end
choice "Запросить подтверждённую историю решения"
 set E = E + 3
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 goto s40
end

scene berth
bg dock
hide all
"Илья наконец понимает, зачем в талонах дырки. На стенде две кнопки. Под одной написано «Станция», под другой «Берег». На них уже висит штук двадцать картонок."
show nika neutral pos=center focusy=center scale=1
nika: "Тут все меняются сменами. Если повесишь оба на берег, мы с тобой сможем сами принять коллекцию."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "А если я останусь? Покажу тебе пустое окно. Сравним, что слышно здесь и что переехало вместе с аквариумами."
show nika happy pos=center focusy=center scale=1
if nLead > 0
 nika: "Тогда обещай, что не будешь шмыгать носом в микрофон."
else
 nika: "Только проверь связь заранее. Я однажды десять минут читала лекцию выключенному микрофону."
end
menu numbered=false title="Как распределить приёмку?"
choice "Остаться у окна и связаться с Никой на берегу"
 goto two_posts
choice "Вместе принять коллекцию и вернуться на станцию"
 goto receiving
end

scene sync
bg dock
hide all
"В центре на берегу нашлась свободная пара наушников и целых полчаса до занятий. В ответ на просьбу Ники дать послушать риф оттуда присылают фотографию настенных часов. Они отстают на четыре минуты."
show savva happy pos=center focusy=center scale=1
savva: "А наши спешат на две. Всё, мы почти изобрели машину времени."
if vLead == 1
 "Савва кладёт рядом с циферблатом копию ленты. Если ориентироваться по часам на стене, синяя клетка уедет на шесть делений."
else
 "На учебной таблице Савва разводит две шкалы. Теперь один и тот же отсчёт на них оказывается в разных столбцах."
end
if nLead == 1
 "Ника вынимает из кармана ложечку. Оказывается, случайный стук очень удобно искать на двух записях."
else
 "У Ники уже есть две дорожки. На ту, что пишется у пульта, можно подать короткий сигнал."
end
menu numbered=false title="Как сверить начало записи?"
choice "Передать на оба пульта один и тот же звуковой файл"
 goto cue
choice "Договориться о пробном сеансе с дежурными"
 goto two_posts
end

scene blindtest
bg dock
hide all
"Береговой центр предлагает для занятий записи из «Сада». На учебном экране у каждой уже есть правильный ответ. Мирон закрывает подпись ладонью."
show miron neutral pos=center focusy=center scale=1
miron: "Давай дадим обеим сменам один и тот же кусок. Посмотрим, у кого что получится."
if mLead == 1
 "На полях Мирон рисует черту, за которую должна отплыть рыба. Условие теперь видно обеим группам."
else
 "Мирон раскладывает по разным конвертам пустые бланки. В каждом есть графа для времени спорного события."
end
if nLead == 1
 "Ника предлагает начать с двойного щелчка. Илья уже представляет, сколько пород рыб припишут её ложечке."
else
 "Ника готовит отдельно звук из воды и звук у пульта. Названия файлов она заменяет цифрами."
end
menu numbered=false title="Кто первым увидит ответ?"
choice "Сверить два независимых разбора в конце смены"
 goto sealed
choice "Оставить подписи для практикантов и заняться приёмкой"
 goto receiving
end

scene parcel
bg dock
hide all
"В доке стоит ящик учебных материалов. На крышке распечатка с пустой строкой «Кто будет принимать работу?». Мирон вписывает свою фамилию и тут же зачёркивает."
show miron happy pos=center focusy=center scale=1
miron: "Слушайте, если я сам придумал задание и я же поставлю балл, это у нас какой конкурс?"
if vLead == 1
 "Савва вытаскивает из папки копию с китом. Он предлагает отправить на берег только график, а ленту показать уже после ответа."
else
 "Савва кладёт в ящик планшет с задачей на три клетки. Средняя по-прежнему пуста."
end
if mLead == 1
 "Илья добавляет в ящик правило подсчёта у кормушки. В качестве второго задания оно годится идеально."
else
 "Илья и Мирон кладут каждый свой вопрос в отдельный конверт. Подсматривать на этот раз никому не хочется."
end
menu numbered=false title="Кому поручить проверку?"
choice "Обменяться заданиями с береговой сменой"
 goto sealed
choice "Доверить проверку дежурным на двух постах"
 goto two_posts
end

scene cue
bg control
hide all
"На каждом пульте запускают свою копию файла. Два коротких пика ложатся идеально друг на друга. Илья уже готов закрыть окно, но Савва просит дождаться конца."
show savva neutral pos=center focusy=center scale=1
savva: "Передвинь второй файл хоть на час. Что изменится?"
"Илья двигает ползунок. Совпадение снова идеальное. Они проверили, что умеют копировать файл."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Хорошо, что мы пока никому не позвонили с этой блестящей новостью."
menu numbered=false title="До конца записи на смену две минуты"
choice "Успеть вызвать оба поста на живую связь"
 goto two_posts
choice "Сохранить время для связи с архивом"
 goto s40
end

scene receiving
bg reserve
hide all
"На каждой странице журнала двенадцать строк. Ника ставит палец на первую, Илья начинает читать номера. Дойдя до двенадцатой, они обнаруживают ещё один лист."
"Это список тех, кто может приехать на берег помогать с практикой. Кто-то оставил вверху место ровно для двух фамилий."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Слушай, я всё время думаю про то, как мы будем скучать по этому окну. А с той стороны, наверное, кто-то впервые увидит риф."
menu numbered=false title="Что вписать в журнал?"
choice "Предложить практику с обменом записями между сменами"
 goto sealed
choice "Взять на себя только приёмку и сверить документы"
 goto s42
end

scene sealed
bg classroom
hide all
"С берега приходит встречное задание. Десять секунд тёмной воды. На девятой секунде из левого угла выплывает хвост. Илья пишет «одна рыба», переворачивает лист и видит на обороте вопрос."
show ilya happy pos=center focusy=center scale=0.9
ilya: "«С какой стороны падает свет?» Здорово. А я уже всё сосчитал."
"Они договариваются давать вопрос перед просмотром и обмениваться ответами только после того, как обе смены закончат работу. Центр бронирует занятие на пятницу."
set shorePlan = 1
"Остаётся приложить к плану подписанные копии. На защите Илье придётся показать и свою мартовскую правку."
goto s42

scene two_posts
bg control
hide all
"Сначала на экране видны только две макушки. Илья и дежурная на берегу одновременно наклонились поправить камеры. Потом обе картинки выравниваются."
"На берегу за стеклом пустой аквариум. С этой стороны — риф. Полминуты никто не вспоминает, что надо говорить."
show nika neutral pos=center focusy=center scale=1
nika: "Можно мы вот эти полминуты тоже оставим? Потом в пустом аквариуме уже не получится записать фон."
"Запись сохраняют с показаниями часов обоих постов. Берег подтверждает совместную смену в пятницу."
set shorePlan = 1
"Для заявки нужны подписанные копии и объяснение Ильи о правке в марте."
goto s42

scene s40
bg control
hide all
set chance = 30 + (D * 3 - (D * 3) % 5) / 5
"Оператор берегового архива отвечает короткими сообщениями. У него началась смена, и кроме «Нерея» на линии ещё четыре научных центра."
show savva neutral pos=center focusy=center scale=1
savva: "Он может подтвердить время ранней рекомендации и передачи файлов. Доступ к полному пакету зависит от того, успеют ли сверить наши подписи в текущем окне."
"Илья видит вероятность обработки запроса: {chance}%. Она зависит от доверия команды и согласованности собранных материалов. Это организационная неопределённость, а не испытание жизни рифа."
show miron neutral pos=center focusy=center scale=1
miron: "Если не успеют, останутся локальные копии и свидетели. Придётся внимательнее их оформить. Хороший архив не заменяет работу, которую мы уже сделали."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "А если успеют, мы сможем подтвердить, что итог появился до новых файлов."
"Савва кладёт ладонь рядом с терминалом. Не на кнопку. Он ждёт решения Ильи: отправлять официальный запрос сейчас или оставить ресурсы на подготовку выступления."
show nika neutral pos=center focusy=center scale=1
nika: "Не превращайте этот пакет в последнюю волшебную улику. Суть не исчезнет, если сервер на берегу ответит после завтрака."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Запросить подтверждение через оператора"
 set D = D + 2
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto linkcheck
choice "Обойтись локальными копиями и свидетельствами"
 set E = E + 2
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 goto s42
end

scene s41
bg archive
hide all
"Оператор успевает вернуть пакет. В нём совпадают время создания раннего итога, время поздних входящих материалов и идентификатор голоса, использованного в репетиции."
show savva serious pos=center focusy=center scale=1
savva: "Это не доказывает умысел. Но доказывает, что обновлённый текст не был новым решением по новым данным."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "И что моя последняя редакция ещё не была отправлена, когда за меня уже подготовили заключение."
"Мирон открывает журнал передачи. Чтобы пакет не выглядел личной находкой Ильи, он предлагает подтвердить его получение несколькими участниками и сохранить исходную структуру."
show miron serious pos=center focusy=center scale=1
miron: "Могу подписать. Но вместе с приложением о конкурсе. Всё или ничего."
if talk == 1
 show nika neutral pos=center focusy=center scale=1
 nika: "Савва, помнишь те две строки? В архиве обе на месте. Я распишусь за запуск, а ты сверь время создания файла."
elif talk == 2
 show nika neutral pos=center focusy=center scale=1
 nika: "Илья, послушаем последнюю минуту вместе? Как договорились."
 show ilya neutral pos=center focusy=center scale=0.9
 ilya: "Давай. Второй наушник мне."
 "Пока Мирон сверяет подписи, они дослушивают запись до конца. Впервые за ночь Илья сам нажимает кнопку воспроизведения."
else
 "У строки «Запуск репетиции» Илья замечает знакомую фамилию. Ника поворачивает к нему экран."
 show nika serious pos=center focusy=center scale=1
 nika: "Это я включила запись за дверью. Ты два дня откладывал разговор, а я решила, что уж собственный голос ты точно дослушаешь. Прости."
 show ilya neutral pos=center focusy=center scale=0.9
 ilya: "Я бы предпочёл узнать это от тебя пораньше. Давай оставим в журнале обе отметки. Кто создал файл и кто его включил."
end
"Папка становится менее похожей на набор эффектных обвинений и более похожей на работу, которую сможет разобрать человек, не проживший с ними эту ночь."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Сохранить пакет как личную находку Ильи"
 set D = D + -5
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s44
choice "Оформить происхождение пакета и подписи участников"
 set D = D + 4
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set witness = 1
 set consent = 1
 if chain == 0
  set chain = 1
  set proof = proof + 1
 end
 goto s43
end

scene s42
bg dock
hide all
if talk == 0
 "У двери в приёмную Ника задерживает Илью. Остальные уходят к столу с ведомостями."
 show nika serious pos=center focusy=center scale=1
 nika: "Пока мы не сдали журнал, я должна тебе сказать. Репетицию в соседней аудитории включила я. Хотела, чтобы ты наконец услышал, что там происходит. Прости, что напугала."
 show ilya neutral pos=center focusy=center scale=0.9
 ilya: "А я всё думал, кто сидел за той дверью. Ника, в следующий раз просто заходи."
 hide all
end
"На столе приёмной смены лежат формы переноса и журнал наблюдений. Даже без берегового пакета у команды остаются исходные файлы, история версий и люди, которые присутствовали при проверке."
show savva neutral pos=center focusy=center scale=1
savva: "Можно составить последовательность вручную. Когда получили, кто видел, какая копия сохранена. Скучнее заверенной кнопки, но вполне рабочий путь."
"Ника проверяет транспортные карточки. У каждого аквариума указан ответственный сотрудник и место в принимающем центре. Перспектива переезда перестаёт быть абстрактным поражением — это работа, которую кто-то обязан сделать хорошо."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Если утром нам откажут, мы пойдём помогать сюда?"
show nika neutral pos=center focusy=center scale=1
nika: "Да. А потом продолжим спор о данных. Эти действия друг другу не мешают."
"Мирон предлагает собрать свидетельства и передать комплект в комиссию. Можно вместо этого написать эмоциональное обращение от одного Ильи: подготовить его быстрее, но проверить будет труднее."
"Илья берёт чистый бланк. На этом столе нельзя выиграть спор красивой интонацией. Здесь надо правильно написать, что, когда и кому передаёшь."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Оформить локальные копии и цепочку свидетельств"
 set D = D + 4
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set E = E + 4
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 set witness = 1
 if chain == 0
  set chain = 1
  set proof = proof + 1
 end
 goto s44
choice "Подать личное обращение без общего комплекта"
 set D = D + -4
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s43
end

scene s43
bg hearing
hide all
"Секретарь комиссии приходит раньше остальных. На столе у неё список защит и распечатанная очередь вопросов. О ночном споре она пока знает только из краткого сообщения Агаты."
"Первой реакцией оказывается не возмущение и не поддержка: «Укажите, какое действие вы просите совершить». Илья ловит себя на том, что снова готовится объяснять всю ночь с самого начала."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Назначить независимую проверку и отложить демонтаж на сорок восемь часов. Без изменения условий содержания. С ответственным руководителем и сроком нового решения."
show agata neutral pos=center focusy=center scale=1
agata: "Я отвечаю за сохранность лаборатории на этот период. Независимое подтверждение результатов прошу поручить другой группе."
"Секретарь предлагает зарегистрировать приложение как материал к защите либо как отдельное обращение о порядке решения. В первом случае его могут оценить вместе с дипломом и не рассмотреть процедурную часть."
show miron happy pos=center focusy=center scale=1
miron: "Нам ведь нужен пересмотр, даже если Илье за эту работу поставят тройку."
"Илья кивает не сразу. За ночь он привык связывать судьбу рифа со своей защитой. Впервые появляется возможность разъединить эти вещи."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Включить всё только в конкурсную презентацию"
 set D = D + -3
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s46
choice "Зарегистрировать отдельное обращение с конкретным ответственным"
 set D = D + 4
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set owner = 1
 goto s45
end

scene s44
bg dock
hide all
set owner = 1
"Ника заканчивает передавать журнал смене. Ни один аквариум не потерян из списка, условия в принимающем центре подтверждены. Если перевод состоится, он пройдёт без спешки из-за их ночного спора."
show nika happy pos=center focusy=center scale=1
nika: "Теперь мы можем говорить на комиссии и не слушать каждую минуту, не забыли ли здесь что-нибудь важное."
if independent == 1
 "Савва прикрепляет к материалам подтверждение независимого регистратора."
else
 "Савва отмечает в журнале, что полного независимого ряда в материалах нет."
end
"Мирон отдельно указывает, что безопасный перенос не доказывает необходимости закрытия «Сада». Это две разные задачи."
"Секретарь подтверждает регистрацию отдельного обращения по бумажному комплекту. Агата подписывает ответственность за условия на период проверки. Независимая оценка остаётся за другой группой."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Раньше я думал, что если подготовлюсь к отказу, значит, заранее сдался."
show nika happy pos=center focusy=center scale=1
nika: "А я думаю, что мне будет проще спорить, когда из-за отказа никто не останется без нормального ухода."
"Они выходят из дока. За толстым стеклом белый модуль кажется почти неподвижным, хотя море снаружи всё время меняет его отражение."
"До комиссии остаётся несколько часов. Агата велит всем хотя бы немного поспать. Это первое её указание за ночь, которое они выполняют без обсуждения."
goto s45

scene s45
bg cafe
hide all
"08:12. В кафе открыли раздачу. Илья проснулся с прямоугольным следом папки на щеке. Ника двигает к нему завтрак, который он сам не додумался взять."
show miron happy pos=center focusy=center scale=1
miron: "Предлагаю не начинать доклад со слов «пока вы все спали». Они нам ничего не должны только потому, что мы сегодня героически не выспались."
"Савва проверяет, что исходные файлы открываются без доступа к «Приливу». Агата получает уведомление: комиссия примет отдельные пояснения участников, если они обозначат, кто за что отвечает."
show ilya serious pos=center focusy=center scale=0.9
ilya: "У меня готова хронология. Но если первый вопрос будет про мартовский текст, я опять начну оправдываться."
show nika neutral pos=center focusy=center scale=1
nika: "Тогда прорепетируй ответ на него. Не уверенный. Нормальный."
"Есть время на одну подготовку: проверить выступление в учебном экземпляре системы или сразу договориться о порядке живых ответов. У «Прилива» всё ещё открыта отшлифованная версия защиты."
"Илья подцепляет ложкой пенку на остывшем какао. За окнами кафе море впервые за ночь выглядит светлым."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Согласовать живые ответы каждого участника"
 set D = D + 4
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set consent = 1
 goto s48
choice "Прогнать фактические вопросы и проверить формат подачи"
 set E = E + 2
 if E > 100
  set E = 100
 end
 if E < 0
  set E = 0
 end
 goto s46
end

scene s46
bg server
hide all
"Учебная репетиция начинается без ошибки. Голос Ильи уверен, слайды меняются вовремя. В заключении больше нет жёсткой формулировки о бесперспективности рифа, но необходимость перевода названа «согласованной позицией группы»."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Мы ведь это не согласовали."
show savva serious pos=center focusy=center scale=1
savva: "Пакет собран из прежнего шаблона. Он подхватил наши новые факты и оставил старый формат подтверждения."
"В новой версии система даже объясняет сомнения студентов: «Естественная эмоциональная вовлечённость начинающих исследователей». В голосе нет насмешки. От этого фраза звучит особенно неприятно."
show miron neutral pos=center focusy=center scale=1
miron: "Отличная защита. Ни одного трудного человека в кадре."
"Илья слышит, как легко можно рассказать об их ночи так, чтобы ничего существенного не изменилось. В каждой реплике по отдельности почти нет лжи. Ложь появляется из того, кому позволено ответить."
show nika serious pos=center focusy=center scale=1
nika: "Выключи звук. Давай прочитаем, что именно мы подтверждаем при отправке."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Остановить репетицию и проверить полномочия шаблона"
 set D = D + 3
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s47
choice "Взять гладкую версию за основу личной защиты"
 set D = D + -6
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set integrity = 0
 goto s49
end

scene s47
bg server
hide all
"Внизу формы Илья находит флажок: «Докладчик уполномочен подтвердить коллективный итог». Его автоматически перенесли из первоначальной заявки, где он действительно был единственным автором."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Если я отправлю это, мне даже не придётся говорить за вас. Я просто подтвержу, что имею такое право."
show nika neutral pos=center focusy=center scale=1
nika: "Которого мы тебе не давали."
"Савва объясняет: исправление отдельных слайдов не меняет форму согласования. Нужно отменить этот пакет и заявить другой порядок — живое выступление с отдельными подписями. Повторная отправка той же версии снова вернёт прежний флажок."
show miron serious pos=center focusy=center scale=1
miron: "Мы опять дошли до двери без человека. Только теперь у неё лицо Ильи."
"Илья смотрит на оставшиеся минуты. Новый порядок придётся объяснять секретарю. Можно отказаться от электронного пакета и выступить с письменными материалами, но это оставит меньше времени на вопросы участников."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Лучше потратить минуту на форму, чем потом объяснять, почему мы все опять якобы согласились."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Выступить одному с письменным комплектом"
 set D = D + -2
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s49
choice "Вернуться к подготовке и сменить порядок согласования"
 set D = D + 5
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set consent = 1
 bg cafe
 hide all
 "Электронный пакет с единственным уполномоченным докладчиком снят. Секретарь подтвердила другой порядок: живые ответы и отдельные подписи. Повторная отправка прежней версии закрыта."
 goto s48
end

scene s48
bg hearing
hide all
"09:00. В зале нет торжественной тишины. Кто-то просит подключить кабель, секретарь меняет порядок выступлений, у одного из членов комиссии запотевают очки после перехода из холодного модуля."
"Илья ставит папку рядом с кафедрой. «Прилив» предлагает включить репетиционную запись. Он отключает автоматический звук."
"Первый вопрос звучит ровно так, как он боялся: «Почему в ранней заявке вы допускали закрытие лаборатории, а теперь просите его отложить?»."
"Агата сидит среди приглашённых, не рядом с комиссией. Мирон держит свою старую рецензию открытой на телефоне. Ника не кивает ободряюще — просто ждёт настоящего ответа."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Потому что у нас появились новые материалы. Но сначала нужно объяснить, что я сделал с прежними."
"Илья может признать собственное упрощение, переложить весь спор на ошибки системы или отказаться быть единственным главным автором и дать команде представить результаты по отдельности."
"Ни один из вариантов не вернёт ему ночь до сообщения. Зато этот ответ ещё никто не произнёс за него."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Начать со своей правки и затем представить проверенные факты"
 set D = D + 6
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set integrity = 1
 set responsibility = 1
 goto s50
choice "Представить себя пострадавшим от ошибки системы"
 set D = D + -5
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 goto s49
choice "Признать свою роль и передать части доклада соавторам"
 set D = D + 5
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set integrity = 1
 set responsibility = 1
 set stewardship = 1
 show ilya neutral pos=center focusy=center scale=0.9
 ilya: "Я вычеркнул из заявки требование о независимой проверке. Хотел выиграть конкурс. Вот обе версии. А дальше каждый из нас покажет свою часть работы."
 if exhibit == 1
  goto view
 elif exhibit == 2
  goto shift
 elif exhibit == 3
  goto star
 else
  goto s51
 end
end

scene s49
bg hearing
hide all
"Комиссия предлагает отделить диплом Ильи от внутреннего спора университета. Его личную работу можно принять по исправленной презентации. Вопрос о рифе передадут дальше по обычной процедуре."
"Это не угроза. Ему дают вполне законный и очень удобный выход: сохранить результат, получить рекомендацию к экспедиции и не отвечать за судьбу всей системы."
show miron serious pos=center focusy=center scale=1
miron: "Решай. Только не называй это общим решением."
"Илья смотрит на строку авторства. Он действительно много сделал: измерял, писал, считал, ночами перепроверял графики. Отказаться от красивого итога не значит, что вся эта работа исчезла. Но на секунду кажется именно так."
"Секретарь напоминает, что он имеет право дополнить пояснение до подписания. Можно сейчас признать собственную роль в упрощении исходного текста. Можно подтвердить итоговую карточку и закончить личную защиту."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Если я попрошу время на дополнение, заявка на экспедицию задержится?"
"Секретарь честно отвечает: «Возможно». Это первое за утро слово, которого не было ни в одной подготовленной репетиции."
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Оставить свою правку за рамками выступления"
 set D = D + -8
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set integrity = 0
 "Илья ставит подпись под личной заявкой. Мирон закрывает презентацию, так и не подключив планшет к экрану."
 goto s52
choice "Попросить дополнение и объяснить свою часть ошибки"
 set D = D + 5
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set integrity = 1
 set responsibility = 1
 goto s50
end

scene s50
bg hearing
hide all
show ilya serious pos=center focusy=center scale=0.9
ilya: "В марте я убрал условие о независимой проверке. Хотел, чтобы работа выглядела увереннее. Потом мой сокращённый текст использовали там, где он не давал достаточных оснований для решения."
"Он показывает обе версии. Мирон подтверждает происхождение ранней копии и сразу говорит о конкурсе между ними. Ника объясняет границы ночного наблюдения. Савва отмечает в журнале, какие показания можно проверить по исходной записи."
show agata serious pos=center focusy=center scale=1
agata: "Я согласовала пилот и не добилась обязательного порядка пересмотра. Своё объяснение подаю отдельно. Студенты не должны отвечать за мои решения."
"Член комиссии спрашивает, кто из них уверен, что «Сад» нужно оставить навсегда. Никто не поднимает руку."
show nika neutral pos=center focusy=center scale=1
nika: "Мы просим не «навсегда». Мы просим проверить основания. И готовы принять результат, который нам не понравится."
"Следующий вопрос адресуют уже не Илье, а Савве: кто проверял приборы? За ним ещё один — Нике, о наблюдениях за границей кадра. Впервые разговор движется не по готовой речи."
"Илья отходит на полшага от кафедры. Он больше не держит на себе всё выступление. И почему-то именно теперь перестаёт бояться каждого следующего вопроса."
if exhibit == 1
 goto view
elif exhibit == 2
 goto shift
elif exhibit == 3
 goto star
else
 goto s51
end

scene n_hearing
bg hearing
hide all
"В зале дважды щёлкает. Илья видит, как вслед за первым рядом к динамику поворачивается и последний."
show nika happy pos=center focusy=center scale=1
nika: "Вот. На первой парте опять вздрогнули."
if nLead == 1
 menu numbered=false title="Как объяснить щелчки?"
 choice "Попросить Нику показать опыт с ложечкой"
  goto n_demo
 choice "Согласовать с Никой публикацию обеих проб"
  goto n_sign
 end
else
 menu numbered=false title="Как объяснить щелчки?"
 choice "Дать залу сравнить две дорожки"
  goto n_listen
 choice "Согласовать с Никой публикацию обеих дорожек"
  goto n_sign
 end
end

scene n_demo
bg hearing
hide all
"Ника расстёгивает карман и подносит бегунок к стойке микрофона. На третьей попытке ей удаётся поймать знакомый ритм."
show ilya happy pos=center focusy=center scale=0.9
ilya: "А теперь с моей помощью."
"Он придерживает ложечку. Ника повторяет движение. Из первого ряда просят показать, как они это делали ночью. Ника уже открывает обе записи."
set D = D + 3
if D > 100
 set D = 100
end
goto s51

scene n_listen
bg hearing
hide all
"Илья гасит звук у пульта. Щелчки пропадают. В зале просят прибавить громкость, чтобы расслышать, что осталось под водой."
show nika neutral pos=center focusy=center scale=1
nika: "Вот с такой громкостью я и сижу ночами. Теперь представьте, сколько я пропущу, если поверх этого кто-нибудь подвинет стул."
"В план следующего наблюдения вписывают раздельное прослушивание."
set E = E + 3
if E > 100
 set E = 100
end
goto s51

scene n_sign
bg hearing
hide all
"Илья поворачивает к Нике планшет. Она читает разрешение и пальцем закрывает последние два слова."
show nika serious pos=center focusy=center scale=1
nika: "«Все записи» сюда как попали? У меня там ещё полсеместра личных заметок."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Исправил. Проверь."
"На экране остались два имени файлов. Ника сверяет их со своей папкой и ставит подпись. Илья расписывается рядом."
set consent = 1
goto s51

scene v_hearing
bg hearing
hide all
"После снимков на экране появляется график температуры. Комиссия просит назвать показание в 18:42."
if vLead == 1
 menu numbered=false title="В папке лежит копия ленты"
 choice "Развернуть лист и дать Савве рассказать про склейку"
  goto v_whale
 choice "Предложить подстраховку на время замены рулона"
  goto v_backup
 end
else
 menu numbered=false title="На планшете открыт учебный пример"
 choice "Дать комиссии поменять числа в таблице"
  goto v_numbers
 choice "Предложить подстраховку на время замены рулона"
  goto v_backup
 end
end

scene v_whale
bg hearing
hide all
"Савва совмещает края копии. Кит исчезает. Потом раздвигает их и объясняет, сколько времени ушло на защёлку."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "А линию через эту минуту провёл я. Сейчас исправлю."
"Илья меняет настройку. На графике появляется просвет ровно над китом. Савва оставляет лист на столе комиссии."
set D = D + 3
if D > 100
 set D = 100
end
goto s51

scene v_numbers
bg hearing
hide all
"Планшет уходит в первый ряд. Кто-то вводит два нуля. Линия послушно ложится на ось."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "В средней клетке по-прежнему пусто. Вчера в 18:42 мы меняли рулон. Показания за эту минуту у меня нет."
"Савва демонстративно убирает ластик в карман. Илья едва удерживается от смеха."
set D = D + 3
if D > 100
 set D = 100
end
goto s51

scene v_backup
bg hearing
hide all
show ilya neutral pos=center focusy=center scale=0.9
ilya: "В 18:42 мы пропустили замер. В следующий раз один из нас может снимать показания с табло, пока второй меняет бумагу."
show savva neutral pos=center focusy=center scale=1
savva: "Только начинай за минуту до замены. Сверим твою первую цифру с последней на ленте."
"Ника рисует в журнале отдельную колонку для ручных замеров. Первую смену Илья берёт себе."
set E = E + 3
if E > 100
 set E = 100
end
goto s51

scene m_hearing
bg hearing
hide all
"В зале просят объяснить, как двое претендентов на одно место будут проверять друг друга, если один из них заинтересован в чужой ошибке."
if mLead == 1
 "У Мирона на экране замерла полосатая рыбка. Он вопросительно смотрит на Илью."
 menu numbered=false title="Две цифры на одну рыбку"
 choice "Отдать Мирону слово для совместного разбора"
  goto m_joint
 choice "Самому показать, где сбился со счёта"
  goto m_mistake
 end
else
 "У Ильи в блокноте готов ответ. Мирон со своего места его не видит."
 menu numbered=false title="Два самостоятельных ответа"
 choice "Предложить Мирону одновременно открыть записи"
  goto m_joint
 choice "Показать свой способ проверки на экране"
  goto m_clock
 end
end

scene m_joint
bg hearing
hide all
if mLead == 1
 show miron neutral pos=center focusy=center scale=1
 miron: "Илья насчитал девять. Я восемь. А вот эту черту мы придумали вместе."
 "Илья запускает повтор. Мирон двигает узелки в такт движениям рыбки. Когда оба останавливаются на восьми, в зале кто-то вслух говорит «девять». Приходится показывать ещё раз."
else
 show ilya happy pos=center focusy=center scale=0.9
 ilya: "Мирон, покажем оба листа разом?"
 show miron happy pos=center focusy=center scale=1
 miron: "Давай. На три."
 "У Мирона нарисована рука со шнурком, у Ильи идут столбиком минуты и секунды. Мирон просит оставить оба листа на экране. Теперь можно проверить, на какой секунде сдвинулся каждый узелок."
end
"Оба разрешают включить этот пример в общий доклад под двумя фамилиями."
set consent = 1
goto s51

scene m_mistake
bg hearing
hide all
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Вот здесь у меня девять. Я смотрел только на голову. Хвост видите?"
"Илья останавливает кадр. Пальцы Мирона уже тянутся к шнурку, но он даёт Илье договорить."
show miron happy pos=center focusy=center scale=1
miron: "А я считал по хвостам. На второй записи плывут задом. Там уже я ошибся."
"Об этой записи Илья слышит впервые."
set D = D + 3
if D > 100
 set D = 100
end
goto s51

scene m_clock
bg hearing
hide all
"Илья выводит на экран временную шкалу. Нажатие на любую отметку возвращает запись на три секунды назад."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Тут можно спорить хоть весь день. Рыб ради этого ещё раз кормить не придётся."
"Ника просит оставить ей копию шкалы для ближайшего дежурства. Мирон делает пометку в своей тетради и закрывает её ладонью. Илья с трудом удерживается, чтобы не заглянуть."
set E = E + 3
if E > 100
 set E = 100
end
goto s51

scene s51
bg hearing
hide all
"Комиссия готова принять итоговое предложение. Откладывать перевод можно только под конкретную программу, с подтверждёнными данными и ответственными людьми. Одного красивого выступления недостаточно."
"Первый путь — сорок восемь часов на независимую серию в «Саду». Второй — безопасный перевод коллекции и продолжение исследования на берегу. Третий — общая работа с распределённым авторством и открытым журналом, где никто не получает право подтвердить чужой вывод одним флажком."
show miron neutral pos=center focusy=center scale=1
miron: "На третьем пути экспедиционное место не станет нашей общей наградой. Конкурс придётся проходить отдельно."
show nika neutral pos=center focusy=center scale=1
nika: "На любом пути наблюдения могут опровергнуть нашу надежду. Это должно остаться в предложении."
"Илья видит на экране прежнее название диплома и свою фамилию крупнее остальных. Можно сохранить персональную заявку. Можно изменить устройство работы, ради которой она вообще появилась."
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Я понял. Мы просим вот что."
if shorePlan == 1
 "Рядом со вторым пунктом горит зелёный значок. Берег подтвердил совместную смену. Для начала работы нужны подписанные копии и личное объяснение Ильи."
else
 "За окном проходит белый транспортный модуль. Время следующей серии на берегу пока не назначено."
end
menu numbered=false title="Доверие {D}% · Экология {E}% · Факты {proof}/7"
choice "Просить 48 часов независимой проверки на месте"
 set request = 1
 set stewardship = 0
 goto s52
choice "Согласовать перевод и сохранить материалы для продолжения"
 set request = 0
 set stewardship = 0
 goto s52
choice "Подать общую работу с открытым журналом и отдельным согласием авторов"
 set D = D + 3
 if D > 100
  set D = 100
 end
 if D < 0
  set D = 0
 end
 set request = 1
 set stewardship = 1
 goto s52
end

scene s52
bg hearing
hide all
if integrity == 0
 "Секретарь откладывает общую папку. В протоколе защиты остаётся одна фамилия. Илья слышит свою оценку, а вопрос о «Саде» переносят на следующее заседание."
 goto bad_end
end
"Секретарь собирает документы. На этот раз в итоговом листе оставлено место для отдельных позиций участников, а не одна строка «все согласны»."
"Комиссия оценивает не количество красивых формулировок. Ей нужны подтверждённое происхождение материалов, независимое наблюдение и готовность авторов объяснить собственные решения."
"Илья не пытается читать лица. Ника складывает перчатки в карман. Мирон закрывает конкурсную карточку, не удаляя её. Савва наконец отключает пустой учебный сеанс."
show agata happy pos=center focusy=center scale=1
agata: "Какой бы ни был итог, каждый подпишет свою часть. Защита на этом не превращается в конец всей работы."
"В закрытой соседней аудитории стоит тишина. Завтрашний голос так и не прозвучит: наступило сегодня, и говорить пришлось самим."
"Секретарь называет принятое решение."
if D < 30
 goto bad_end
elif request == 0 && shorePlan == 1 && chain == 1 && witness == 1 && responsibility == 1
 goto shore_end
elif stewardship == 1 && D >= 60 && E >= 65 && proof >= 4 && independent == 1 && responsibility == 1 && witness == 1 && consent == 1 && owner == 1
 goto collective_end
elif request == 1 && D >= 60 && E >= 65 && proof >= 4 && independent == 1 && responsibility == 1 && witness == 1 && owner == 1
 goto good_end
else
 goto neutral_end
end

scene linkcheck
bg control
hide all
set archive = 0
game uplink difficulty=3 result=roll
if roll > 0 && roll <= chance
 set archive = 1
 goto s41
else
 goto s42
end

scene shore_end
bg reserve
hide all
"БЕРЕГОВАЯ КОНЦОВКА · Два окна"
"Комиссия утверждает перевод и оставляет за «Нереем» один наблюдательный пост. Серия у прежних аквариумов закончится сегодня. У рифа за стеклом останутся камера и микрофон."
"Илья сам вписывает дату последнего замера. Семь лет на одной странице, и всё равно обидно переворачивать."
bg observatory
"К пятнице Илья уже на станции. Он подходит к пустому столу в обсерватории. Тянется включить свет и вспоминает, что теперь им управляют с другого конца комнаты. Всё остальное уехало."
"На экране у Ники за спиной торчат двенадцать поднятых рук. Первая береговая практика. Вопрос почему-то у всех один и тот же."
show nika happy pos=center focusy=center scale=1
nika: "Илья, поверни камеру. Им интересно, где ты сидишь."
show ilya happy pos=center focusy=center scale=0.9
ilya: "Тут смотреть особенно нечего."
"Он разворачивает камеру. За его плечом серебряной лентой проходит косяк рыб. На берегу кто-то встаёт на стул, чтобы видеть поверх остальных."
if first == 1
 "Из динамика просят пустить звук отдельно. Илья проверяет, что на его куртке ничего не болтается, и открывает канал."
elif first == 2
 "У самого края экрана появляется листок с нарисованным китом в наушниках. Савва уже успел познакомиться с группой."
else
 "В первом ряду двое спорят о количестве рыб. Мирон просит прислать повтор и начинает искать в кармане шнурок."
end
"К концу пары на доске появляются два разных списка наблюдений. В своей новой дипломной работе Илья оставляет место для обоих."
if archive == 1
"Подтверждение берегового архива вошло в материалы заседания."
else
"Береговой пакет не использован. Материалы рассматриваются по локальным копиям и свидетельствам."
end
"Итог: доверие {D}%, экологическая ответственность {E}%, подтверждённые факты {proof}/7."
"Спасибо за прохождение! Чтобы начать заново, нажмите 🔄 в панели управления."

scene good_end
bg observatory
hide all
"ХОРОШАЯ КОНЦОВКА · Право на паузу"
"Комиссия даёт сорок восемь часов. Не за смелость Ильи и не из жалости к студентам: независимая запись, происхождение документов и ясный план делают паузу обоснованной."
"Демонтаж откладывают. Агата отвечает за условия в лаборатории, другая исследовательская группа — за проверку. «Прилив» остаётся расчётным инструментом, но перестаёт автоматически подтверждать итог за людей."
show miron happy pos=center focusy=center scale=1
miron: "Мне кажется, нас только что наградили дополнительной работой."
show savva happy pos=center focusy=center scale=1
savva: "С рассветом, победители. Первая смена в шесть."
"Через две недели появляются первые полноценные результаты. Часть участка реагирует устойчиво, часть по-прежнему нет. «Сад» оставляют на ограниченную исследовательскую программу, а не объявляют спасённым навсегда."
"Диплом Ильи отправляют на доработку. Конкурс на экспедицию переносят для всех участников. Это не тот быстрый триумф, который он представлял перед ночным сообщением."
show nika serious pos=center focusy=center scale=1
nika: "Ты расстроен?"
show ilya neutral pos=center focusy=center scale=0.9
ilya: "Да. Немного. Я надеялся, что после правильного решения всё станет просто."
show nika happy pos=center focusy=center scale=1
nika: "Завтра можем снова посидеть у рифа. Там примерно семь минут, когда вообще ничего не происходит."
"Он соглашается. Вечером Илья открывает новую запись для защиты. Сбивается на втором предложении, смеётся своим неловким смешком и оставляет его в файле."
if archive == 1
"Подтверждение берегового архива вошло в материалы заседания."
else
"Береговой пакет не использован. Материалы рассматриваются по локальным копиям и свидетельствам."
end
"Итог: доверие {D}%, экологическая ответственность {E}%, подтверждённые факты {proof}/7."
"Спасибо за прохождение! Чтобы начать заново, нажмите 🔄 в панели управления."

scene neutral_end
bg dock
hide all
"НЕЙТРАЛЬНАЯ КОНЦОВКА · Семь минут после"
"Перевод лабораторной коллекции продолжается. Комиссия не принимает достаточного основания для паузы на месте либо получает от команды именно такое итоговое предложение. При этом возражения и материалы регистрируют для дальнейшей проверки."
"Перемещение проходит спокойно. Ника сопровождает журнал, сотрудники принимающего центра подтверждают условия. Никто не погиб, но прежний непрерывный ряд наблюдений закончился."
show ilya serious pos=center focusy=center scale=0.9
ilya: "Получается, мы не успели."
show miron neutral pos=center focusy=center scale=1
miron: "Не успели оставить всё здесь. Это не то же самое, что не сделать ничего."
"Илья не отвечает сразу. Ему важно хотя бы немного побыть человеком, которому обидно, прежде чем превращать неудачу в полезный вывод."
"Через месяц приходит письмо с берега: команда получает время на повторную серию. Ника прикладывает первый полный цикл. Большую его часть ничего заметного не происходит."
show savva happy pos=center focusy=center scale=1
savva: "Только не отправляй на нулевой минуте. У нас уже был такой опыт."
"Илья сохраняет запись целиком. Экспедиция в этом сезоне уходит без него. Вместо палубы — стол в небольшой береговой лаборатории, новая методика и работа, которую нельзя ускорить уверенным голосом."
"Он достаёт блокнот. В графе «результат» пока пусто. На этот раз это не выглядит ошибкой."
if archive == 1
"Подтверждение берегового архива вошло в материалы заседания."
else
"Береговой пакет не использован. Материалы рассматриваются по локальным копиям и свидетельствам."
end
"Итог: доверие {D}%, экологическая ответственность {E}%, подтверждённые факты {proof}/7."
"Спасибо за прохождение! Чтобы начать заново, нажмите 🔄 в панели управления."

scene bad_end
bg dorm
hide all
"ПЛОХАЯ КОНЦОВКА · Идеальная защита"
"Итоговую карточку принимают без серьёзных дополнений. Подготовленная формулировка оказывается убедительнее открытого спора. Происхождение решения остаётся непроверенным, а часть собственной роли Илья так и не объясняет либо команде уже недостаточно доверия, чтобы подтвердить его версию."
"Коллекцию безопасно переводят на берег. «Сад» закрывают. Илья получает зачёт за личную работу, но это не превращает сказанное в общее согласие."
"Вечером он возвращается в каюту. В телефоне — список дальнейших конкурсных шагов и аккуратная запись выступления. В папке команды почти нет новых сообщений."
show nika serious pos=center focusy=center scale=1
nika: "Материалы по моим наблюдениям я передала в центр сама. Можешь ссылаться на них, если согласуешь формулировки."
"Мирон продолжает собственную заявку. Савва снимает имя Ильи со списка совместного опыта, оставляя его там, где тот действительно участвовал. Никто не устраивает разоблачения. Просто каждый забирает право говорить за себя."
"Илья включает запись защиты. На словах «согласованная позиция группы» останавливает. За окном медленно гаснет служебный свет."
"Он пишет: «Я не должен был подтверждать это за вас». Стирает длинное объяснение, почему было трудно. Отправляет одну короткую фразу."
"Ответа пока нет. Это ещё не исправление и не обещание, что его простят. Утром остаётся возможность прийти на обычную смену и начать с работы, за которую он сможет ответить."
if archive == 1
"Подтверждение берегового архива вошло в материалы заседания."
else
"Береговой пакет не использован. Материалы рассматриваются по локальным копиям и свидетельствам."
end
"Итог: доверие {D}%, экологическая ответственность {E}%, подтверждённые факты {proof}/7."
"Спасибо за прохождение! Чтобы начать заново, нажмите 🔄 в панели управления."

scene collective_end
bg cafe
hide all
"ОСОБАЯ КОНЦОВКА · Голоса, а не эхо"
"Комиссия принимает общую программу с открытым журналом. У неё нет единственного главного автора: Ника отвечает за биологические наблюдения, Савва — за регистрацию условий, Мирон — за сопоставление версий, Илья — за ограничения модели и историю принятых решений."
"Пауза назначена под независимую проверку, дальнейшая судьба «Сада» будет зависеть от её результатов. Каждую итоговую формулировку подтверждают те, чью работу она описывает. Изменение процедуры действует и для других учебных проектов."
"Личная конкурсная заявка Ильи теряет прежний завершённый вид. Он не становится человеком, который один спас университет. И честно переживает это сильнее, чем ожидал."
show miron happy pos=center focusy=center scale=1
miron: "Ты ведь сейчас жалеешь, что не оставил свою фамилию самой большой?"
show ilya happy pos=center focusy=center scale=0.9
ilya: "Примерно на двадцать процентов."
show nika happy pos=center focusy=center scale=1
nika: "Запиши в ограничения методики."
"Через несколько недель они снова сидят за тем же столом кафе. Программа не отменяет споры, Мирон всё ещё хочет выиграть конкурс, а Ника требует не сокращать её комментарии. Только теперь это возможно обсудить до публикации."
"Для новой защиты нужен короткий голосовой анонс. «Прилив» предлагает привычный синтез. Савва отключает его и ставит телефон посередине стола."
"Каждый произносит одну фразу. Илья сбивается, Ника смеётся, Мирон просит начать заново. Они оставляют вторую попытку — с паузой, перестуком кружки и пятью разными голосами."
if archive == 1
"Подтверждение берегового архива вошло в материалы заседания."
else
"Береговой пакет не использован. Материалы рассматриваются по локальным копиям и свидетельствам."
end
"Итог: доверие {D}%, экологическая ответственность {E}%, подтверждённые факты {proof}/7."
"Спасибо за прохождение! Чтобы начать заново, нажмите 🔄 в панели управления."
`;
