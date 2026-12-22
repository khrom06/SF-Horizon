const HZ_I18N = {
  en: { house: "House", title: "Energy horizon", best: "Best start", solar: "solar", grid: "from the grid", nodata: "No forecast data — showing the cheapest window only", surplus: "Surplus now",
        nofit: "The run does not fit in the next {h} h", forecast: "Solar forecast", offpeak: "Off-peak", load: "Load", now: "now", cheap: "Cheapest start" },
  fr: { house: "Maison", title: "Horizon énergie", best: "Meilleur départ", solar: "solaire", grid: "depuis le réseau", nodata: "Pas de prévision — seule la plage la moins chère est proposée", surplus: "Surplus actuel",
        nofit: "Le cycle ne tient pas dans les {h} prochaines heures", forecast: "Prévision solaire", offpeak: "Heures creuses", load: "Charge", now: "maint.", cheap: "Départ le moins cher" },
  de: { house: "Haus", title: "Energie-Horizont", best: "Bester Start", solar: "Solar", grid: "aus dem Netz", nodata: "Keine Prognose — nur das günstigste Fenster", surplus: "Aktueller Überschuss",
        nofit: "Der Lauf passt nicht in die nächsten {h} h", forecast: "Solarprognose", offpeak: "Niedertarif", load: "Last", now: "jetzt", cheap: "Günstigster Start" },
  es: { house: "Casa", title: "Horizonte energético", best: "Mejor inicio", solar: "solar", grid: "de la red", nodata: "Sin previsión — solo la franja más barata", surplus: "Excedente ahora",
        nofit: "El ciclo no cabe en las próximas {h} h", forecast: "Previsión solar", offpeak: "Valle", load: "Carga", now: "ahora", cheap: "Inicio más barato" },
  nl: {"house": "Huis", "title": "Energiehorizon", "best": "Beste starttijd", "solar": "zon", "grid": "van het net", "nodata": "Geen voorspelling — alleen het goedkoopste tijdvenster", "surplus": "Overschot nu", "nofit": "De cyclus past niet in de komende {h} u", "forecast": "Zonnevoorspelling", "offpeak": "Daluren", "load": "Belasting", "now": "nu", "cheap": "Goedkoopste start"},
  it: {"house": "Casa", "title": "Orizzonte energetico", "best": "Miglior avvio", "solar": "solare", "grid": "dalla rete", "nodata": "Nessuna previsione — solo la fascia più economica", "surplus": "Surplus ora", "nofit": "Il ciclo non rientra nelle prossime {h} h", "forecast": "Previsione solare", "offpeak": "Fascia bassa", "load": "Carico", "now": "ora", "cheap": "Avvio più economico"},
  pt: {"house": "Casa", "title": "Horizonte energético", "best": "Melhor início", "solar": "solar", "grid": "da rede", "nodata": "Sem previsão — apenas a janela mais barata", "surplus": "Excedente agora", "nofit": "O ciclo não cabe nas próximas {h} h", "forecast": "Previsão solar", "offpeak": "Vazio", "load": "Carga", "now": "agora", "cheap": "Início mais barato"},
  pl: {"house": "Dom", "title": "Horyzont energii", "best": "Najlepszy start", "solar": "słońce", "grid": "z sieci", "nodata": "Brak prognozy — tylko najtańsze okno", "surplus": "Nadwyżka teraz", "nofit": "Cykl nie mieści się w najbliższych {h} h", "forecast": "Prognoza słoneczna", "offpeak": "Taryfa nocna", "load": "Obciążenie", "now": "teraz", "cheap": "Najtańszy start"},
  ru: {"house": "Дом", "title": "Энергогоризонт", "best": "Лучшее время старта", "solar": "солнце", "grid": "из сети", "nodata": "Нет прогноза — только самое дешёвое окно", "surplus": "Избыток сейчас", "nofit": "Цикл не помещается в ближайшие {h} ч", "forecast": "Прогноз солнца", "offpeak": "Ночной тариф", "load": "Нагрузка", "now": "сейчас", "cheap": "Самый дешёвый старт"},
  zh: {"house": "家庭", "title": "能源展望", "best": "最佳启动时间", "solar": "太阳能", "grid": "来自电网", "nodata": "无预测数据——仅显示最便宜的时段", "surplus": "当前盈余", "nofit": "该周期无法在未来 {h} 小时内完成", "forecast": "太阳能预测", "offpeak": "低谷电价", "load": "负载", "now": "现在", "cheap": "最便宜的启动时间"},
  ar: {"house": "المنزل", "title": "أفق الطاقة", "best": "أفضل وقت للبدء", "solar": "شمسي", "grid": "من الشبكة", "nodata": "لا توجد توقعات — يُعرض أرخص نطاق فقط", "surplus": "الفائض الآن", "nofit": "لا تتسع الدورة في الساعات {h} القادمة", "forecast": "التوقعات الشمسية", "offpeak": "الساعات المنخفضة التعرفة", "load": "الحِمل", "now": "الآن", "cheap": "أرخص وقت للبدء"},
};

// Texts added after 1.0.1 (welcome and error messages, visual editor), merged into HZ_I18N: one table per language.
// test/render.html checks that every language has exactly the English keys and the same {placeholders}.
const HZ_I18N_NEW = {
  en: { welcome: "Pick your solar forecast", welcome_hint: "Open the card editor and choose the solar forecast sensor (for example “Estimated energy production - today” from Open-Meteo Solar Forecast), or enter your off-peak hours to get the cheapest start time.",
        forecast_missing: "Forecast sensor not found: {name}", forecast_nodata: "No forecast data in {name}: the sensor must have a “watts” (or “wh_period_15m”) attribute.",
        bad_loads: "The appliance needs a power above 0 W and a duration between 0 and 12 hours. Open the card editor to fix it.",
        ed_title: "Title (optional)", ed_forecast: "Solar forecast sensor (today)", ed_forecast_tomorrow: "Solar forecast sensor (tomorrow, optional)",
        ed_forecast_help: "A sensor with a “watts” attribute, for example “Estimated energy production - today” from Open-Meteo Solar Forecast.",
        ed_offpeak: "Off-peak windows", ed_offpeak_help: "One per entry, as HH:MM-HH:MM (for example 00:56-06:56). Leave empty if you have a single tariff.",
        ed_peak_price: "Price per kWh, peak (optional)", ed_offpeak_price: "Price per kWh, off-peak (optional)", ed_currency: "Currency symbol",
        ed_baseline: "House baseline consumption (W)", ed_consumption: "Live consumption sensor (optional, replaces the baseline)", ed_surplus: "Solar surplus sensor (optional)",
        ed_hours: "Horizon (hours, 6 to 48)", ed_load_w: "Appliance power (W)", ed_load_hours: "Run duration (hours)", ed_loads_help: "To offer several appliances, use the “loads” list in YAML.",
        ed_theme: "Theme", th_auto: "Automatic", th_dark: "Dark", th_light: "Light" },
  fr: { welcome: "Choisissez votre prévision solaire", welcome_hint: "Ouvrez l’éditeur de la carte et choisissez le capteur de prévision solaire (par exemple « Estimated energy production - today » d’Open-Meteo Solar Forecast), ou indiquez vos heures creuses pour obtenir l’heure de départ la moins chère.",
        forecast_missing: "Capteur de prévision introuvable : {name}", forecast_nodata: "Aucune donnée de prévision dans {name} : le capteur doit avoir un attribut « watts » (ou « wh_period_15m »).",
        bad_loads: "L’appareil doit avoir une puissance supérieure à 0 W et une durée comprise entre 0 et 12 heures. Ouvrez l’éditeur de la carte pour corriger.",
        ed_title: "Titre (facultatif)", ed_forecast: "Capteur de prévision solaire (aujourd’hui)", ed_forecast_tomorrow: "Capteur de prévision solaire (demain, facultatif)",
        ed_forecast_help: "Un capteur avec un attribut « watts », par exemple « Estimated energy production - today » d’Open-Meteo Solar Forecast.",
        ed_offpeak: "Plages d’heures creuses", ed_offpeak_help: "Une par entrée, au format HH:MM-HH:MM (par exemple 00:56-06:56). Laissez vide si vous n’avez qu’un seul tarif.",
        ed_peak_price: "Prix du kWh en heures pleines (facultatif)", ed_offpeak_price: "Prix du kWh en heures creuses (facultatif)", ed_currency: "Symbole monétaire",
        ed_baseline: "Consommation de base de la maison (W)", ed_consumption: "Capteur de consommation en direct (facultatif, remplace la base)", ed_surplus: "Capteur de surplus solaire (facultatif)",
        ed_hours: "Horizon (heures, de 6 à 48)", ed_load_w: "Puissance de l’appareil (W)", ed_load_hours: "Durée du cycle (heures)", ed_loads_help: "Pour proposer plusieurs appareils, utilisez la liste « loads » en YAML.",
        ed_theme: "Thème", th_auto: "Automatique", th_dark: "Sombre", th_light: "Clair" },
  de: { welcome: "Wählen Sie Ihre Solarprognose", welcome_hint: "Öffnen Sie den Karten-Editor und wählen Sie den Sensor der Solarprognose (z. B. „Estimated energy production - today“ von Open-Meteo Solar Forecast) oder geben Sie Ihre Niedertarifzeiten ein, um den günstigsten Start zu erhalten.",
        forecast_missing: "Prognosesensor nicht gefunden: {name}", forecast_nodata: "Keine Prognosedaten in {name}: Der Sensor braucht ein Attribut „watts“ (oder „wh_period_15m“).",
        bad_loads: "Das Gerät braucht eine Leistung über 0 W und eine Dauer zwischen 0 und 12 Stunden. Öffnen Sie den Karten-Editor, um das zu korrigieren.",
        ed_title: "Titel (optional)", ed_forecast: "Solarprognose-Sensor (heute)", ed_forecast_tomorrow: "Solarprognose-Sensor (morgen, optional)",
        ed_forecast_help: "Ein Sensor mit dem Attribut „watts“, z. B. „Estimated energy production - today“ von Open-Meteo Solar Forecast.",
        ed_offpeak: "Niedertarif-Zeiten", ed_offpeak_help: "Eine pro Eintrag, im Format HH:MM-HH:MM (z. B. 00:56-06:56). Leer lassen bei nur einem Tarif.",
        ed_peak_price: "Preis pro kWh, Hochtarif (optional)", ed_offpeak_price: "Preis pro kWh, Niedertarif (optional)", ed_currency: "Währungssymbol",
        ed_baseline: "Grundverbrauch des Hauses (W)", ed_consumption: "Sensor für den aktuellen Verbrauch (optional, ersetzt den Grundverbrauch)", ed_surplus: "Sensor für den Solarüberschuss (optional)",
        ed_hours: "Horizont (Stunden, 6 bis 48)", ed_load_w: "Leistung des Geräts (W)", ed_load_hours: "Laufzeit (Stunden)", ed_loads_help: "Für mehrere Geräte die Liste „loads“ in YAML verwenden.",
        ed_theme: "Design", th_auto: "Automatisch", th_dark: "Dunkel", th_light: "Hell" },
  es: { welcome: "Elija su previsión solar", welcome_hint: "Abra el editor de la tarjeta y elija el sensor de previsión solar (por ejemplo «Estimated energy production - today» de Open-Meteo Solar Forecast), o indique sus horas valle para obtener el inicio más barato.",
        forecast_missing: "Sensor de previsión no encontrado: {name}", forecast_nodata: "Sin datos de previsión en {name}: el sensor debe tener un atributo «watts» (o «wh_period_15m»).",
        bad_loads: "El aparato necesita una potencia superior a 0 W y una duración entre 0 y 12 horas. Abra el editor de la tarjeta para corregirlo.",
        ed_title: "Título (opcional)", ed_forecast: "Sensor de previsión solar (hoy)", ed_forecast_tomorrow: "Sensor de previsión solar (mañana, opcional)",
        ed_forecast_help: "Un sensor con un atributo «watts», por ejemplo «Estimated energy production - today» de Open-Meteo Solar Forecast.",
        ed_offpeak: "Franjas de horas valle", ed_offpeak_help: "Una por entrada, con el formato HH:MM-HH:MM (por ejemplo 00:56-06:56). Déjelo vacío si tiene una sola tarifa.",
        ed_peak_price: "Precio del kWh en hora punta (opcional)", ed_offpeak_price: "Precio del kWh en hora valle (opcional)", ed_currency: "Símbolo de moneda",
        ed_baseline: "Consumo base de la casa (W)", ed_consumption: "Sensor de consumo en directo (opcional, sustituye al consumo base)", ed_surplus: "Sensor de excedente solar (opcional)",
        ed_hours: "Horizonte (horas, de 6 a 48)", ed_load_w: "Potencia del aparato (W)", ed_load_hours: "Duración del ciclo (horas)", ed_loads_help: "Para ofrecer varios aparatos, use la lista «loads» en YAML.",
        ed_theme: "Tema", th_auto: "Automático", th_dark: "Oscuro", th_light: "Claro" },
  nl: { welcome: "Kies je zonnevoorspelling", welcome_hint: "Open de kaarteditor en kies de sensor met de zonnevoorspelling (bijvoorbeeld “Estimated energy production - today” van Open-Meteo Solar Forecast), of vul je daluren in om de goedkoopste starttijd te krijgen.",
        forecast_missing: "Voorspellingssensor niet gevonden: {name}", forecast_nodata: "Geen voorspellingsgegevens in {name}: de sensor heeft een attribuut “watts” (of “wh_period_15m”) nodig.",
        bad_loads: "Het apparaat heeft een vermogen boven 0 W en een duur tussen 0 en 12 uur nodig. Open de kaarteditor om dit te corrigeren.",
        ed_title: "Titel (optioneel)", ed_forecast: "Sensor zonnevoorspelling (vandaag)", ed_forecast_tomorrow: "Sensor zonnevoorspelling (morgen, optioneel)",
        ed_forecast_help: "Een sensor met een attribuut “watts”, bijvoorbeeld “Estimated energy production - today” van Open-Meteo Solar Forecast.",
        ed_offpeak: "Daluren", ed_offpeak_help: "Eén per invoer, als HH:MM-HH:MM (bijvoorbeeld 00:56-06:56). Laat leeg bij één tarief.",
        ed_peak_price: "Prijs per kWh, piek (optioneel)", ed_offpeak_price: "Prijs per kWh, dal (optioneel)", ed_currency: "Valutasymbool",
        ed_baseline: "Basisverbruik van het huis (W)", ed_consumption: "Sensor voor actueel verbruik (optioneel, vervangt het basisverbruik)", ed_surplus: "Sensor voor zonne-overschot (optioneel)",
        ed_hours: "Horizon (uren, 6 tot 48)", ed_load_w: "Vermogen van het apparaat (W)", ed_load_hours: "Looptijd (uren)", ed_loads_help: "Voor meerdere apparaten gebruik je de lijst “loads” in YAML.",
        ed_theme: "Thema", th_auto: "Automatisch", th_dark: "Donker", th_light: "Licht" },
  it: { welcome: "Scegli la previsione solare", welcome_hint: "Apri l’editor della scheda e scegli il sensore della previsione solare (ad esempio «Estimated energy production - today» di Open-Meteo Solar Forecast), oppure inserisci le tue fasce a tariffa ridotta per ottenere l’avvio più economico.",
        forecast_missing: "Sensore di previsione non trovato: {name}", forecast_nodata: "Nessun dato di previsione in {name}: il sensore deve avere un attributo «watts» (o «wh_period_15m»).",
        bad_loads: "L’apparecchio deve avere una potenza superiore a 0 W e una durata tra 0 e 12 ore. Apri l’editor della scheda per correggere.",
        ed_title: "Titolo (facoltativo)", ed_forecast: "Sensore della previsione solare (oggi)", ed_forecast_tomorrow: "Sensore della previsione solare (domani, facoltativo)",
        ed_forecast_help: "Un sensore con un attributo «watts», ad esempio «Estimated energy production - today» di Open-Meteo Solar Forecast.",
        ed_offpeak: "Fasce a tariffa ridotta", ed_offpeak_help: "Una per voce, nel formato HH:MM-HH:MM (ad esempio 00:56-06:56). Lascia vuoto se hai una sola tariffa.",
        ed_peak_price: "Prezzo al kWh, fascia piena (facoltativo)", ed_offpeak_price: "Prezzo al kWh, fascia ridotta (facoltativo)", ed_currency: "Simbolo della valuta",
        ed_baseline: "Consumo di base della casa (W)", ed_consumption: "Sensore del consumo in tempo reale (facoltativo, sostituisce il consumo di base)", ed_surplus: "Sensore del surplus solare (facoltativo)",
        ed_hours: "Orizzonte (ore, da 6 a 48)", ed_load_w: "Potenza dell’apparecchio (W)", ed_load_hours: "Durata del ciclo (ore)", ed_loads_help: "Per proporre più apparecchi usa l’elenco «loads» in YAML.",
        ed_theme: "Tema", th_auto: "Automatico", th_dark: "Scuro", th_light: "Chiaro" },
  pt: { welcome: "Escolha a sua previsão solar", welcome_hint: "Abra o editor do cartão e escolha o sensor de previsão solar (por exemplo «Estimated energy production - today» do Open-Meteo Solar Forecast), ou indique as suas horas de vazio para obter o início mais barato.",
        forecast_missing: "Sensor de previsão não encontrado: {name}", forecast_nodata: "Sem dados de previsão em {name}: o sensor tem de ter um atributo «watts» (ou «wh_period_15m»).",
        bad_loads: "O aparelho precisa de uma potência superior a 0 W e de uma duração entre 0 e 12 horas. Abra o editor do cartão para corrigir.",
        ed_title: "Título (opcional)", ed_forecast: "Sensor de previsão solar (hoje)", ed_forecast_tomorrow: "Sensor de previsão solar (amanhã, opcional)",
        ed_forecast_help: "Um sensor com um atributo «watts», por exemplo «Estimated energy production - today» do Open-Meteo Solar Forecast.",
        ed_offpeak: "Janelas de vazio", ed_offpeak_help: "Uma por entrada, no formato HH:MM-HH:MM (por exemplo 00:56-06:56). Deixe vazio se tiver uma única tarifa.",
        ed_peak_price: "Preço por kWh, fora de vazio (opcional)", ed_offpeak_price: "Preço por kWh, vazio (opcional)", ed_currency: "Símbolo da moeda",
        ed_baseline: "Consumo base da casa (W)", ed_consumption: "Sensor de consumo em tempo real (opcional, substitui o consumo base)", ed_surplus: "Sensor de excedente solar (opcional)",
        ed_hours: "Horizonte (horas, de 6 a 48)", ed_load_w: "Potência do aparelho (W)", ed_load_hours: "Duração do ciclo (horas)", ed_loads_help: "Para propor vários aparelhos, use a lista «loads» em YAML.",
        ed_theme: "Tema", th_auto: "Automático", th_dark: "Escuro", th_light: "Claro" },
  pl: { welcome: "Wybierz prognozę słoneczną", welcome_hint: "Otwórz edytor karty i wybierz czujnik prognozy słonecznej (na przykład „Estimated energy production - today” z Open-Meteo Solar Forecast) albo wpisz godziny taniej taryfy, aby uzyskać najtańszy start.",
        forecast_missing: "Nie znaleziono czujnika prognozy: {name}", forecast_nodata: "Brak danych prognozy w {name}: czujnik musi mieć atrybut „watts” (lub „wh_period_15m”).",
        bad_loads: "Urządzenie musi mieć moc powyżej 0 W i czas pracy od 0 do 12 godzin. Otwórz edytor karty, aby to poprawić.",
        ed_title: "Tytuł (opcjonalnie)", ed_forecast: "Czujnik prognozy słonecznej (dziś)", ed_forecast_tomorrow: "Czujnik prognozy słonecznej (jutro, opcjonalnie)",
        ed_forecast_help: "Czujnik z atrybutem „watts”, na przykład „Estimated energy production - today” z Open-Meteo Solar Forecast.",
        ed_offpeak: "Okna taniej taryfy", ed_offpeak_help: "Po jednym w polu, w formacie HH:MM-HH:MM (na przykład 00:56-06:56). Zostaw puste, jeśli masz jedną taryfę.",
        ed_peak_price: "Cena za kWh, taryfa podstawowa (opcjonalnie)", ed_offpeak_price: "Cena za kWh, taryfa tania (opcjonalnie)", ed_currency: "Symbol waluty",
        ed_baseline: "Bazowe zużycie domu (W)", ed_consumption: "Czujnik bieżącego zużycia (opcjonalnie, zastępuje wartość bazową)", ed_surplus: "Czujnik nadwyżki słonecznej (opcjonalnie)",
        ed_hours: "Horyzont (godziny, od 6 do 48)", ed_load_w: "Moc urządzenia (W)", ed_load_hours: "Czas pracy (godziny)", ed_loads_help: "Aby zaproponować kilka urządzeń, użyj listy „loads” w YAML.",
        ed_theme: "Motyw", th_auto: "Automatyczny", th_dark: "Ciemny", th_light: "Jasny" },
  ru: { welcome: "Выберите прогноз солнечной выработки", welcome_hint: "Откройте редактор карточки и выберите датчик прогноза солнечной выработки (например, «Estimated energy production - today» из Open-Meteo Solar Forecast) или укажите часы ночного тарифа, чтобы получить самое дешёвое время старта.",
        forecast_missing: "Датчик прогноза не найден: {name}", forecast_nodata: "В {name} нет данных прогноза: у датчика должен быть атрибут «watts» (или «wh_period_15m»).",
        bad_loads: "У прибора должна быть мощность больше 0 Вт и длительность от 0 до 12 часов. Откройте редактор карточки, чтобы исправить.",
        ed_title: "Заголовок (необязательно)", ed_forecast: "Датчик прогноза солнца (сегодня)", ed_forecast_tomorrow: "Датчик прогноза солнца (завтра, необязательно)",
        ed_forecast_help: "Датчик с атрибутом «watts», например «Estimated energy production - today» из Open-Meteo Solar Forecast.",
        ed_offpeak: "Окна ночного тарифа", ed_offpeak_help: "По одному в записи, в формате HH:MM-HH:MM (например, 00:56-06:56). Оставьте пустым, если тариф один.",
        ed_peak_price: "Цена за кВт·ч, дневной тариф (необязательно)", ed_offpeak_price: "Цена за кВт·ч, ночной тариф (необязательно)", ed_currency: "Символ валюты",
        ed_baseline: "Базовое потребление дома (Вт)", ed_consumption: "Датчик текущего потребления (необязательно, заменяет базовое)", ed_surplus: "Датчик солнечного избытка (необязательно)",
        ed_hours: "Горизонт (часы, от 6 до 48)", ed_load_w: "Мощность прибора (Вт)", ed_load_hours: "Длительность цикла (часы)", ed_loads_help: "Чтобы предложить несколько приборов, используйте список «loads» в YAML.",
        ed_theme: "Тема", th_auto: "Авто", th_dark: "Тёмная", th_light: "Светлая" },
  zh: { welcome: "请选择您的太阳能预测", welcome_hint: "请打开卡片编辑器，选择太阳能预测传感器（例如 Open-Meteo Solar Forecast 的“Estimated energy production - today”），或填写您的低谷电价时段，以获得最便宜的启动时间。",
        forecast_missing: "未找到预测传感器：{name}", forecast_nodata: "{name} 中没有预测数据：该传感器必须带有“watts”（或“wh_period_15m”）属性。",
        bad_loads: "电器的功率必须大于 0 W，运行时长必须在 0 到 12 小时之间。请打开卡片编辑器进行修改。",
        ed_title: "标题（可选）", ed_forecast: "太阳能预测传感器（今天）", ed_forecast_tomorrow: "太阳能预测传感器（明天，可选）",
        ed_forecast_help: "带有“watts”属性的传感器，例如 Open-Meteo Solar Forecast 的“Estimated energy production - today”。",
        ed_offpeak: "低谷电价时段", ed_offpeak_help: "每项一个，格式为 HH:MM-HH:MM（例如 00:56-06:56）。如果只有一种电价，请留空。",
        ed_peak_price: "每千瓦时电价，高峰（可选）", ed_offpeak_price: "每千瓦时电价，低谷（可选）", ed_currency: "货币符号",
        ed_baseline: "家庭基础用电量（W）", ed_consumption: "实时用电量传感器（可选，将替代基础用电量）", ed_surplus: "太阳能盈余传感器（可选）",
        ed_hours: "预测范围（小时，6 到 48）", ed_load_w: "电器功率（W）", ed_load_hours: "运行时长（小时）", ed_loads_help: "如需提供多个电器，请在 YAML 中使用“loads”列表。",
        ed_theme: "主题", th_auto: "自动", th_dark: "深色", th_light: "浅色" },
  ar: { welcome: "اختر توقعات الطاقة الشمسية", welcome_hint: "افتح محرر البطاقة واختر مستشعر توقعات الطاقة الشمسية (مثل «Estimated energy production - today» من Open-Meteo Solar Forecast)، أو أدخل ساعات التعرفة المنخفضة للحصول على أرخص وقت للبدء.",
        forecast_missing: "لم يُعثر على مستشعر التوقعات: {name}", forecast_nodata: "لا توجد بيانات توقعات في {name}: يجب أن يحتوي المستشعر على السمة «watts» (أو «wh_period_15m»).",
        bad_loads: "يجب أن تكون قدرة الجهاز أكبر من 0 واط ومدة تشغيله بين 0 و12 ساعة. افتح محرر البطاقة للتصحيح.",
        ed_title: "العنوان (اختياري)", ed_forecast: "مستشعر توقعات الطاقة الشمسية (اليوم)", ed_forecast_tomorrow: "مستشعر توقعات الطاقة الشمسية (غدًا، اختياري)",
        ed_forecast_help: "مستشعر له السمة «watts»، مثل «Estimated energy production - today» من Open-Meteo Solar Forecast.",
        ed_offpeak: "نطاقات التعرفة المنخفضة", ed_offpeak_help: "نطاق واحد في كل إدخال بالصيغة HH:MM-HH:MM (مثل 00:56-06:56). اتركه فارغًا إذا كانت لديك تعرفة واحدة.",
        ed_peak_price: "سعر الكيلوواط ساعة، وقت الذروة (اختياري)", ed_offpeak_price: "سعر الكيلوواط ساعة، التعرفة المنخفضة (اختياري)", ed_currency: "رمز العملة",
        ed_baseline: "الاستهلاك الأساسي للمنزل (واط)", ed_consumption: "مستشعر الاستهلاك الفعلي (اختياري، يحل محل الأساسي)", ed_surplus: "مستشعر فائض الطاقة الشمسية (اختياري)",
        ed_hours: "الأفق (ساعات، من 6 إلى 48)", ed_load_w: "قدرة الجهاز (واط)", ed_load_hours: "مدة التشغيل (ساعات)", ed_loads_help: "لعرض عدة أجهزة، استخدم القائمة «loads» في YAML.",
        ed_theme: "السمة", th_auto: "تلقائي", th_dark: "داكن", th_light: "فاتح" },
};
for (const l of Object.keys(HZ_I18N_NEW)) Object.assign(HZ_I18N[l], HZ_I18N_NEW[l]);
const hzHm = (t, clock = hzClock(), hass = null) => { const p = clock.parts(t); return sfHm(p.h, p.m, hass); };
const hzNames = { title: "ed_title", forecast: "ed_forecast", forecast_tomorrow: "ed_forecast_tomorrow", offpeak: "ed_offpeak", peak_price: "ed_peak_price", offpeak_price: "ed_offpeak_price", currency: "ed_currency",
  baseline_w: "ed_baseline", consumption: "ed_consumption", surplus: "ed_surplus", hours: "ed_hours", load_w: "ed_load_w", load_hours: "ed_load_hours", theme: "ed_theme" };

// Visual editor (ha-form). Only the fields of the schema are ever written back, and only when the user changed them: opening the editor never adds
// a default to the YAML, and every key the form does not show stays exactly as it was (`loads`, a forecast given as a list, `language`...).
// The off-peak windows are displayed as "HH:MM-HH:MM" text; entries the user did not touch keep their original form (text or {start, end}).
const HZ_ED_DEFAULTS = { currency: "€", baseline_w: 500, hours: 24, load_w: 2000, load_hours: 2, theme: "auto" };
class SFHorizonEditor extends HTMLElement {
  constructor() { super(); this._cfg = {}; this._hass = null; this._form = null; this._lastEmitted = null; this._schemaKey = null; }
  setConfig(c) {
    const cfg = c && typeof c === "object" ? { ...c } : {};
    // Home Assistant hands back the configuration we just emitted: the form already shows it, and resetting its data would put a default back
    // into a field the user has just emptied (so that a new value could not be typed).
    const echo = this._lastEmitted !== null && JSON.stringify(cfg) === this._lastEmitted;
    this._cfg = cfg; this._sync(!echo);
  }
  set hass(h) { this._hass = h; this._sync(false); }
  get hass() { return this._hass; }
  _lang() { const o = this._cfg && this._cfg.language; return typeof o === "string" && o ? o.slice(0, 2).toLowerCase() : sfLang(this._hass); }
  schema(t) {
    const c = this._cfg, hasLoads = Array.isArray(c.loads) && c.loads.length > 0, fcList = Array.isArray(c.forecast) || Array.isArray(c.forecast_tomorrow);
    return [
      { name: "title", selector: { text: {} } },
      ...(fcList ? [] : [{ name: "forecast", selector: { entity: { domain: "sensor" } } }, { name: "forecast_tomorrow", selector: { entity: { domain: "sensor" } } }]),
      { name: "offpeak", selector: { text: { multiple: true } } },
      { name: "peak_price", selector: { number: { min: 0, step: "any", mode: "box" } } },
      { name: "offpeak_price", selector: { number: { min: 0, step: "any", mode: "box" } } },
      { name: "currency", selector: { text: {} } },
      { name: "baseline_w", selector: { number: { min: 0, max: 20000, step: 10, mode: "box", unit_of_measurement: "W" } } },
      { name: "consumption", selector: { entity: { domain: "sensor" } } },
      { name: "surplus", selector: { entity: { domain: "sensor" } } },
      { name: "hours", selector: { number: { min: 6, max: 48, step: 1, mode: "box", unit_of_measurement: "h" } } },
      ...(hasLoads ? [] : [{ name: "load_w", selector: { number: { min: 1, max: 30000, step: 50, mode: "box", unit_of_measurement: "W" } } }, { name: "load_hours", selector: { number: { min: 0.25, max: 12, step: 0.25, mode: "box", unit_of_measurement: "h" } } }]),
      { name: "theme", selector: { select: { mode: "dropdown", options: [{ value: "auto", label: t("th_auto") }, { value: "dark", label: t("th_dark") }, { value: "light", label: t("th_light") }] } } },
    ];
  }
  _shown() { return (Array.isArray(this._cfg.offpeak) ? this._cfg.offpeak : []).map((w) => ({ text: hzWinText(w) ?? (typeof w === "string" && w.trim() ? w.trim() : null), raw: w })).filter((x) => x.text); }
  // What the form displays: the configured values, defaults only for fields that are not configured (display only, never written back).
  data() {
    const c = this._cfg, d = { ...HZ_ED_DEFAULTS, ...c, title: c.title ?? "", offpeak: this._shown().map((x) => x.text) };
    for (const k of ["forecast", "forecast_tomorrow"]) d[k] = typeof c[k] === "string" ? c[k] : "";
    return d;
  }
  merge(v) {
    const out = { ...this._cfg };
    for (const f of this.schema(() => "")) {
      const x = v[f.name], was = f.name in this._cfg;
      if (f.name === "offpeak") {
        const shown = this._shown(), now = Array.isArray(x) ? x.map((i) => String(i ?? "").trim()).filter(Boolean) : [];
        if (JSON.stringify(shown.map((i) => i.text)) === JSON.stringify(now)) continue;       // untouched: keep the YAML as written
        if (!now.length) { delete out.offpeak; continue; }
        const orig = new Map(shown.map((i) => [i.text, i.raw]));
        out.offpeak = now.map((n) => orig.get(n) ?? hzWinText(n) ?? n);        // untouched entries keep their form; typed ones are normalised to HH:MM-HH:MM
        continue;
      }
      if (x === undefined || x === null || x === "" || (!was && x === HZ_ED_DEFAULTS[f.name])) delete out[f.name]; else out[f.name] = x;
    }
    return out;
  }
  _sync(dataChanged) {
    sfLoadHaForm();
    const c = this._cfg, L = this._lang(), t = (k) => sfT(HZ_I18N, L, k), key = L + "|" + (Array.isArray(c.loads) && c.loads.length > 0) + "|" + (Array.isArray(c.forecast) || Array.isArray(c.forecast_tomorrow));
    if (!this._form) { this._form = document.createElement("ha-form"); this._form.addEventListener("value-changed", (ev) => this._changed(ev)); this.appendChild(this._form); dataChanged = true; }
    const f = this._form;
    if (this._schemaKey !== key) {
      this._schemaKey = key;
      f.computeLabel = (s) => (hzNames[s.name] ? t(hzNames[s.name]) : s.name);
      f.computeHelper = (s) => (s.name === "forecast" ? t("ed_forecast_help") : s.name === "offpeak" ? t("ed_offpeak_help") : s.name === "load_w" ? t("ed_loads_help") : "");
      f.schema = this.schema(t);
    }
    f.hass = this._hass;
    if (dataChanged) f.data = this.data();
  }
  _changed(ev) {
    ev.stopPropagation();
    this._cfg = this.merge((ev.detail && ev.detail.value) || {});
    this._lastEmitted = JSON.stringify(this._cfg);
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._cfg }, bubbles: true, composed: true }));
  }
}
if (!customElements.get("sf-horizon-card-editor")) customElements.define("sf-horizon-card-editor", SFHorizonEditor);

class SFHorizonCard extends SFCard {
  static getConfigElement() { return document.createElement("sf-horizon-card-editor"); }
  // Card picker / first add: use the forecast sensors that really exist in this installation (today's, and tomorrow's if there is one).
  // With none, the card shows its welcome message instead of pointing at an entity that is probably not there.
  static getStubConfig(hass) {
    const f = hzFindForecasts((hass && hass.states) || {}, Date.now(), hzClock(hass && hass.config && hass.config.time_zone));
    return { ...(f[0] ? { forecast: f[0] } : {}), ...(f[1] ? { forecast_tomorrow: f[1] } : {}), load_w: 2000, load_hours: 2 };
  }
  normalize(c) {
    const loads = (Array.isArray(c.loads) && c.loads.length ? c.loads : [{ name: c.load_name || "", power: c.load_w, hours: c.load_hours }])
      .map((l) => ({ name: String((l && l.name) || ""), power: sfNum(l && l.power, 2000), hours: sfNum(l && l.hours, 2) })).filter((l) => l.power > 0 && l.hours > 0 && l.hours <= 12);
    this._sel = 0; this._fcAt = 0; this._fc = [];
    const groups = [c.forecast, c.forecast_tomorrow, c.forecast_after].map((g) => [...new Set([].concat(g || []).filter((x) => typeof x === "string" && x))]);
    // A load that makes no sense is reported inside the card, translated, instead of an English exception.
    return { ...c, loads, _error: loads.length ? "" : "bad_loads", windows: hzParseWindows(c.offpeak), peak: sfNum(c.peak_price, null), off: sfNum(c.offpeak_price, null), currency: c.currency || "€", baseline: sfNum(c.baseline_w, 500),
      horizon: Math.min(48, Math.max(6, sfNum(c.hours, 24))), groups, ids: groups.flat() };
  }
  get tick() { return 60000; }
  // The house's wall clock: Home Assistant's configured time zone (tariff windows and hour labels are the house's), the browser's if unknown.
  _clock() { const h = this._hass; return hzClock(h && h.config && h.config.time_zone); }
  _baseline() { const c = this._cfg, s = c.consumption && this._hass && this._hass.states[c.consumption]; const v = hzWatts(s); return Number.isFinite(v) ? v : c.baseline; }
  signature() {
    const st = this._hass ? this._hass.states : {}, c = this._cfg;
    return c.ids.map((id) => id + (st[id] ? st[id].last_updated : "-")).join("|") + "#" + (c.surplus && st[c.surplus] ? st[c.surplus].state : "") + "#" + (c.consumption && st[c.consumption] ? Math.round((hzWatts(st[c.consumption]) || 0) / 100) : "") + "#" + this._sel;
  }
  // No forecast sensor chosen: the forecast already set up in Home Assistant's Energy dashboard is used, when there is one (read once an hour).
  _draw() { this._energy(); super._draw(); }
  _energy() {
    const h = this._hass; if (!this._cfg || this._cfg.ids.length || !h || typeof h.callWS !== "function" || Date.now() - this._fcAt < 3600e3) return;
    this._fcAt = Date.now(); const cfg = this._cfg;
    Promise.resolve().then(() => h.callWS({ type: "energy/solar_forecast" })).then((r) => { if (cfg !== this._cfg) return; this._fc = hzFromEnergy(r); if (this._fc.length) super._draw(); }).catch(() => {});
  }
  title() { return this._cfg.title || sfT(HZ_I18N, this._lang(), "title"); }
  get css() { return `
    .pick { display:flex; flex-wrap:wrap; gap:6px; margin:-4px 0 10px; } .pick button { font-size:12px; min-height:44px; min-width:44px; padding:3px 12px; border-radius:22px; } .pick button.on { background:rgb(var(--sf-cyan-rgb) / .28); border-color:var(--sf-cyan); color:var(--sf-strong); }
    .chw { display:grid; grid-template-columns:42px 1fr; direction:ltr; } .yax { position:relative; } .pl { position:relative; } .xax { grid-column:2; position:relative; height:20px; }
    .tk { position:absolute; font-size:12px; line-height:1; color:var(--sf-dim); white-space:nowrap; } .yax .tk { right:6px; transform:translateY(-50%); } .xax .tk { top:4px; transform:translateX(-50%); } .nowl { position:absolute; left:6px; top:0; font-size:12px; line-height:1; color:var(--sf-text); }
    svg.ch { display:block; width:100%; height:auto; overflow:visible; } .gl { stroke:rgb(var(--sf-cyan-rgb) / .14); stroke-width:1; }
    .big { margin-top:12px; display:flex; flex-wrap:wrap; gap:6px 18px; align-items:baseline; } .big .v { direction:ltr; unicode-bidi:isolate; font-family:Orbitron, ui-sans-serif, sans-serif; font-size:22px; color:var(--sf-green); letter-spacing:.05em; }
    .big .s { color:var(--sf-dim); } .big b { color:var(--sf-strong); font-weight:400; } .leg { display:flex; gap:14px; margin-top:8px; font-size:12px; color:var(--sf-dim); flex-wrap:wrap; }
    .empty strong { color:var(--sf-strong); } .empty small { font-size:12px; line-height:1.5; letter-spacing:normal; } .warn { margin-top:8px; color:var(--sf-amber); font-size:12px; line-height:1.4; }
    .sw { display:inline-block; width:10px; height:10px; border-radius:2px; margin-right:5px; vertical-align:-1px; }`; }
  // Problems with the configured forecast sensors, reported with the sensor's name: not found, or no `watts` / `wh_period_15m` map in it.
  _problems(st, t) {
    const out = [], hass = this._hass; if (!hass) return out;
    for (const id of this._cfg.ids) {
      const s = st[id];
      if (!s) out.push(t("forecast_missing", { name: id }));
      else if (!(s.attributes && (typeof s.attributes.watts === "object" || typeof s.attributes.wh_period_15m === "object"))) out.push(t("forecast_nodata", { name: sfName(s, id, hass) }));
    }
    return out;
  }
  body() {
    const c = this._cfg, L = this._lang(), t = (k, v) => sfT(HZ_I18N, L, k, v), st = this._hass ? this._hass.states : {};
    if (c._error) return `<div class="empty" role="alert">${sfEsc(t(c._error))}</div>`;
    if (!c.ids.length && !c.windows.length && !this._fc.length) return `<div class="empty"><strong>${sfEsc(t("welcome"))}</strong><br><small>${sfEsc(t("welcome_hint"))}</small></div>`;
    const now = Date.now(), clock = this._clock(), series = c.ids.length ? hzSeries(st, c.groups) : hzSum(this._fc), load = c.loads[Math.min(this._sel, c.loads.length - 1)], base = this._baseline(), problems = this._problems(st, t);
    const best = hzBestSlot(series, { now, horizonH: c.horizon, loadW: load.power, hours: load.hours, baselineW: base, windows: c.windows, peakPrice: c.peak, offpeakPrice: c.off, clock });
    const W = 520, H = 160, pl = 2, pr = 2, pt = 8, pb = 14, iw = W - pl - pr, ih = H - pt - pb, t0 = now, t1 = now + c.horizon * 3600e3;
    const x = (tm) => pl + ((tm - t0) / (t1 - t0)) * iw;
    const peak = Math.max(1000, load.power + base, ...series.filter((p) => p.t >= t0 && p.t <= t1).map((p) => p.w)) * 1.1, y = (w) => pt + ih - (Math.min(w, peak) / peak) * ih;
    const label = t("forecast") + (best ? ": " + t(series.length ? "best" : "cheap") + " " + hzHm(best.start, clock, this._hass) + " → " + hzHm(best.end, clock, this._hass) : "");
    let svg = `<svg class="ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="${sfEsc(label)}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sf-cyan)" stop-opacity=".55"/><stop offset="1" stop-color="var(--sf-cyan)" stop-opacity=".03"/></linearGradient></defs>`;
    // Axis labels are HTML (not SVG text) so they stay at a readable 12 px whatever the width of the card.
    let ylab = "", xlab = "";
    for (let i = 0; i <= 3; i++) { const w = (peak / 1.1) * (i / 3); svg += `<line class="gl" x1="${pl}" x2="${W - pr}" y1="${y(w)}" y2="${y(w)}"/>`; ylab += `<span class="tk" style="top:${((y(w) / H) * 100).toFixed(2)}%">${w >= 1000 ? sfFix(w / 1000, 1, this._hass, L) + "k" : Math.round(w)}</span>`; }
    // tariff strip: one cell per 15 minutes
    for (let tm = Math.floor(t0 / HZ_STEP) * HZ_STEP; tm < t1; tm += HZ_STEP) { if (c.windows.length && hzIsOffpeak(tm, c.windows, clock)) svg += `<rect x="${Math.max(pl, x(tm))}" y="${pt + ih + 4}" width="${x(tm + HZ_STEP) - Math.max(pl, x(tm)) + .3}" height="6" fill="var(--sf-green)" opacity=".75"/>`; }
    if (series.length) {
      const pts = []; for (let tm = t0; tm <= t1; tm += HZ_STEP) pts.push([x(tm), y(hzPowerAt(series, tm))]);
      svg += `<path d="M${pts[0][0]} ${pt + ih} ${pts.map((p) => "L" + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ")} L${pts[pts.length - 1][0]} ${pt + ih} Z" fill="url(#g)"/><path d="M${pts.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" L")}" fill="none" stroke="var(--sf-cyan)" stroke-width="1.6"/>`;
    }
    svg += `<line x1="${pl}" x2="${W - pr}" y1="${y(base)}" y2="${y(base)}" stroke="var(--sf-amber)" stroke-width="1" stroke-dasharray="4 3"/>`;
    if (best) svg += `<rect x="${x(best.start)}" y="${pt}" width="${Math.max(2, x(best.end) - x(best.start))}" height="${ih}" fill="var(--sf-green)" opacity=".16" stroke="var(--sf-green)" stroke-width="1.4" rx="3"/>`;
    // Hour labels on the house's clock (every 3 h, every 6 h past 24 h so that there are never more than ~8 of them), found on the 15-minute grid.
    const step = c.horizon > 24 ? 6 : 3;
    for (let tm = Math.ceil(t0 / HZ_STEP) * HZ_STEP; tm <= t1; tm += HZ_STEP) { const p = clock.parts(tm); if (p.m === 0 && p.h % step === 0) { const pc = (x(tm) / W) * 100; if (pc > 3 && pc < 97) xlab += `<span class="tk" style="left:${pc.toFixed(2)}%">${String(p.h).padStart(2, "0")}h</span>`; } }
    svg += `<line x1="${pl}" x2="${pl}" y1="${pt}" y2="${pt + ih}" stroke="var(--sf-text)" stroke-width="1.4"/></svg>`;
    let h = "";
    if (c.loads.length > 1) h += `<div class="pick">${c.loads.map((l, i) => `<button data-act="load" data-i="${i}" class="${i === this._sel ? "on" : ""}" aria-pressed="${i === this._sel}">${sfEsc(l.name || l.power + " W")}</button>`).join("")}</div>`;
    h += `<div class="chw"><div class="yax" aria-hidden="true">${ylab}</div><div class="pl">${svg}<span class="nowl" aria-hidden="true">${sfEsc(t("now"))}</span></div><div class="xax" aria-hidden="true">${xlab}</div></div>`;
    if (!series.length && !c.windows.length) h += `<div class="empty"${problems.length ? ' role="alert"' : ""}>${sfEsc(problems.length ? problems.join(" ") : t("nodata"))}</div>`;
    else if (!best) h += `<div class="empty">${sfEsc(t("nofit", { h: c.horizon }))}</div>`;
    else {
      const money = best.cost !== null ? ` · <b>${sfFix(best.cost, 2, this._hass, L)} ${sfEsc(c.currency)}</b>` : "";
      h += `<div class="big"><span class="s">${sfEsc(t(series.length ? "best" : "cheap"))}</span><span class="v">${hzHm(best.start, clock, this._hass)} → ${hzHm(best.end, clock, this._hass)}</span>`
        + `<span class="s">${series.length ? `<b>${Math.round(best.coverage * 100)} %</b> ${sfEsc(t("solar"))} · ` : ""}<b>${sfFix(best.gridKwh, 2, this._hass, L)} kWh</b> ${sfEsc(t("grid"))}${money}</span></div>`;
    }
    const sur = hzWatts(c.surplus && st[c.surplus]);
    h += `<div class="leg"><span><i class="sw" style="background:var(--sf-cyan)"></i>${sfEsc(t("forecast"))}</span>${c.windows.length ? `<span><i class="sw" style="background:var(--sf-green)"></i>${sfEsc(t("offpeak"))}</span>` : ""}<span><i class="sw" style="background:var(--sf-amber)"></i>${sfEsc(t("house"))}: <bdi dir="ltr">${Math.round(base)} W</bdi></span>`
      + `<span>${sfEsc(t("load"))}: <bdi dir="ltr">${load.power} W × ${load.hours} h</bdi></span>${Number.isFinite(sur) ? `<span>${sfEsc(t("surplus"))}: <b>${Math.round(sur)} W</b></span>` : ""}</div>`;
    if (problems.length && (series.length || c.windows.length)) h += `<div class="warn" role="status">${sfEsc(problems.join(" "))}</div>`;
    return h;
  }
  onAct(el) { if (el.dataset.act === "load") { this._sel = +el.dataset.i || 0; this._sig = null; this._draw(); } }
}
sfRegister("sf-horizon-card", SFHorizonCard, "SF Horizon", { en: "Solar forecast, off-peak hours and the cheapest time to start an appliance.", fr: "Prévision solaire, heures creuses et meilleur moment pour lancer un appareil.", de: "Solarprognose, Niedertarifzeiten und der günstigste Start für ein Gerät.", es: "Previsión solar, horas valle y el momento más barato para poner un aparato.", nl: "Zonnevoorspelling, daluren en het goedkoopste moment om een apparaat te starten.", it: "Previsione solare, fasce ridotte e il momento più economico per avviare un apparecchio.", pt: "Previsão solar, horas de vazio e o momento mais barato para ligar um aparelho.", pl: "Prognoza słoneczna, tania taryfa i najtańszy moment na włączenie urządzenia.", ru: "Прогноз солнца, ночной тариф и самое дешёвое время запуска прибора.", zh: "太阳能预测、低谷时段以及启动电器的最便宜时间。", ar: "توقعات شمسية وساعات منخفضة التعرفة وأرخص وقت لتشغيل جهاز." });
if (window.__SF_TEST) window.__sfHorizon = { i18n: HZ_I18N, windows: hzParseWindows, offpeak: hzIsOffpeak, series: hzSeries, powerAt: hzPowerAt, best: hzBestSlot, find: hzFindForecasts, watts: hzWatts, fromEnergy: hzFromEnergy, sum: hzSum, clock: hzClock, winText: hzWinText };   // exposed only when a test page sets window.__SF_TEST before loading (as SF-Cards does)
