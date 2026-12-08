/**
 * DQS // Discord Quest Spoofer v8.0.000
 * Full 4-Language Internationalization Engine (EN, DE, ES, RU)
 */
(function () {
    const TRANSLATIONS = {
        en: {
            lang_name: "English",
            lang_native: "English",
            lang_code: "EN",
            splash_init: "INITIALIZING QUANTUM ENGINE v8.0.000...",
            admin_active: "ADMIN ACTIVE",
            nav_quests: "QUESTS",
            nav_videos: "VIDEOS & TRAILER",
            nav_simulator: "GAME SIMULATOR",
            nav_console: "DISCORD CONSOLE",
            nav_logs: "LIVE LOGS",
            status_ready: "READY",
            help_tutorial: "Help & Guide",
            btn_minimize: "Minimize",
            btn_close: "Close",
            profile_open_title: "Open Discord Profile & Language",

            // Quests Tab
            quests_heading: "ACTIVE QUESTS & REWARDS",
            quests_desc: "Select a game for instant simulation or use Express Completion.",
            orbs_live_label: "LIVE IN DISCORD",
            btn_refresh: "REFRESH",
            btn_enroll_all: "ACCEPT ALL",
            btn_autofarm_all: "COMPLETE ALL QUESTS",
            btn_autofarm_stop: "STOP",
            hero_title: "AUTOMATIC QUEST COMPLETER",
            hero_status_idle: "READY",
            hero_status_done: "ALL DONE!",
            hero_total_dur: "TOTAL TIME:",
            hero_subtitle: "Automatically enrolls your account, completes all videos via Express, and simulates games with real Discord heartbeats until all quests are done.",
            hero_btn_start: "START ALL QUESTS NOW",
            hero_btn_stop: "STOP AUTO-QUEST",
            hero_btn_done: "ALL QUESTS COMPLETED!",
            live_remaining: "Remaining:",
            live_auto_switch: "Auto-switch to next quest active",

            autonomy_title: "100% AUTONOMOUS QUEST EXECUTION ACTIVE",
            autonomy_badge: "ZERO-CLICK SYSTEM",
            autonomy_desc: "DQS completes videos via Express, simulates games in the background, and switches quests automatically. Have ideas, questions, or found a bug?",
            btn_feedback: "FEEDBACK / BUG REPORT",

            disclaimer_title: "IMPORTANT NOTE ON REWARD CLAIMING",
            disclaimer_desc: "DQS completes game and video times 100%. <strong>Earned Discord Orbs & rewards must always be claimed by yourself directly in the Discord app under the Quests tab!</strong> DQS is a spoofer and does not touch your inventory.",

            filter_all: "ALL",
            filter_open: "OPEN / ACTIVE",
            filter_completed: "COMPLETED",
            filter_loading: "Loading quests...",
            filter_summary: "{total} Quests ({open} open, {done} completed)",

            // Quest Cards
            card_completed: "COMPLETED",
            card_archived: "EXPIRED / ARCHIVED",
            card_claimed_btn: "CLAIMED",
            card_claim_btn: "CLAIM REWARD",
            card_claiming: "Claiming...",
            card_express_mobile: "EXPRESS (MOBILE)",
            card_express_5s: "EXPRESS (5s)",
            card_watch_video: "WATCH VIDEO",
            card_simulate: "SIMULATE",
            card_pc_simulate: "PC SIMULATE",
            card_trailer: "TRAILER",
            card_enroll: "ACCEPT",
            card_enrolling: "Accepting...",
            card_console_track: "START CONSOLE TRACKING",
            card_console_connecting: "Connecting Console...",
            card_console_connected: "CONSOLE CONNECTED",
            card_console_retry: "RETRY CONSOLE TRACKING",
            card_pc_fallback: "Simulate on PC instead",
            card_platform_title: "PLATFORM SELECTION:",
            card_platform_hint: "Choose how to complete this quest",
            card_platform_pc: "Desktop (PC Simulation)",
            card_required: "REQUIRED:",
            card_process: "PROCESS:",
            card_duration: "DURATION:",
            card_crossplay: "CROSS-PLAY (PC & CONSOLE)",
            card_mobile_badge: "MOBILE (ANDROID)",
            card_video_quest: "VIDEO QUEST",
            card_mobile_quest: "MOBILE QUEST",
            card_game_quest: "GAME QUEST",
            card_activity_quest: "DISCORD ACTIVITY",
            card_quest_done_txt: " - QUEST COMPLETED!",
            card_old_section_label: "COMPLETED & ARCHIVED QUESTS",
            empty_no_quests_title: "NO ACTIVE QUESTS FOUND",
            empty_no_quests_desc: "There are currently no Discord quests available on this account.",
            all_done_title: "YOU COMPLETED ALL QUESTS!",
            all_done_desc: "All available Discord quests on this account are 100% completed. Your Discord Orbs and rewards are waiting in Discord!",
            all_done_completed_lbl: "COMPLETED QUESTS:",
            all_done_status_lbl: "STATUS:",
            all_done_synced: "100% SYNCHRONIZED",
            all_done_show_completed: "SHOW COMPLETED QUESTS ({count})",
            all_done_refresh: "REFRESH NOW",

            // Videos Tab
            videos_heading: "OFFICIAL QUEST VIDEOS & TRAILERS",
            videos_desc: "Direct 720p HD MP4 playback with live Discord progress sync or 1-click Express completion.",
            videos_alpha_badge: "ALPHA",
            videos_alpha_title: "ALPHA FEATURE — STILL IN DEVELOPMENT",
            videos_alpha_desc: "This video player & auto-watch feature is currently in ALPHA and does not yet work completely for all Discord quests. For 100% reliable completion, use the Quests tab.",
            videos_watch_all_btn: "AUTO-WATCH ALL VIDEOS",
            videos_empty_title: "NO VIDEO QUESTS AVAILABLE",
            videos_empty_desc: "There are currently no open video quests or trailers available.",
            videos_live_sync_active: "LIVE VIDEO PROGRESS SYNC ACTIVE",
            videos_synced_done: "VIDEO QUEST 100% COMPLETED!",
            videos_play_btn: "WATCH 720P VIDEO (LIVE SYNC)",
            videos_trailer_btn: "WATCH TRAILER",
            videos_sim_btn: "START IN SIMULATOR",

            // Simulator Tab
            sim_heading: "HARDWARE-LEVEL GAME SIMULATOR",
            sim_desc: "Emulates authentic Win32 game processes and reports heartbeats to Discord.",
            sim_template_title: "GAME PRESET & CONFIGURATION",
            sim_search_label: "SEARCH 24,000+ DISCORD GAMES",
            sim_search_placeholder: "Type game name (e.g. Valorant, Minecraft, FC 27)...",
            sim_btn_start: "START SIMULATION",
            sim_btn_stop: "STOP SIMULATION",

            // Console & Logs Tab
            console_heading: "IN-CLIENT DISCORD CONSOLE ENGINE",
            console_desc: "Copy the smart script into Discord DevTools (Ctrl+Shift+I -> Console) for instant in-client quest sync.",
            console_btn_copy: "COPY SCRIPT",
            logs_heading: "LIVE SYSTEM & FARMER LOGS",
            logs_desc: "Real-time telemetry from the Rust Core, Discord API, and Auto-Farmer.",
            logs_btn_clear: "CLEAR LOGS",

            // Profile Popout & Language Switcher
            profile_language: "APP LANGUAGE",
            profile_season_theme: "SEASONAL THEME",
            profile_about_me: "ABOUT ME",
            profile_no_bio: "No bio set.",
            profile_orbs_title: "DISCORD ORBS BALANCE",
            profile_orbs_sub: "Official Discord balance • Click for details",
            profile_activity: "ACTIVITY",
            profile_act_state: "Ready for Quest Simulation",
            profile_switch_account: "SWITCH ACCOUNT",
            profile_copy_id: "COPY USER ID",
            profile_github: "OFFICIAL GITHUB (V8.0.000)",
            profile_star_github: "STAR ON GITHUB (SUPPORT SOLO DEV)",
            profile_changelog: "CHANGELOG",
            profile_updates: "UPDATES",
            profile_footer_note: "100% clean if downloaded from GitHub! Solo-dev project — a GitHub Star helps a lot!",

            // Update Banner (Top-Center)
            update_banner_title: "New version available:",
            update_banner_sub: "Click Update to install the latest release.",
            update_banner_btn: "UPDATE",
            update_banner_ignore: "IGNORE",
            update_banner_dismiss: "Dismiss",

            // First-Launch Language Modal
            lang_modal_title: "Choose your language",
            lang_modal_sub: "Select your preferred interface language. You can change it anytime from your profile.",
            lang_modal_continue: "Continue",
            lang_modal_star_hint: "Solo-developer project • Built with passion",

            // Startup Star Modal (OG Supporter)
            star_modal_badge: "OG SUPPORTER • FIRST 100 STARS",
            star_modal_title: "Leave a Star on GitHub",
            star_modal_desc: "DQS is a 100% free one-man project and takes huge effort to keep up-to-date with Discord. A quick Star on GitHub supports me massively!",
            star_modal_og_note: "Every stargazer among the first 100 is automatically honored with their @username in all READMEs as an OG Supporter!",
            star_modal_btn: "Star on GitHub",
            star_modal_dont_ask: "Do not ask again",
            star_modal_later: "Maybe later",

            // Seasons
            season_auto: "Auto (Calendar)",
            season_winter: "Winter Snow",
            season_christmas: "Christmas Special",
            season_newyear: "New Year Fireworks",
            season_spring: "Spring Blossom",
            season_summer: "Summer Solar",
            season_autumn: "Autumn Leaves",
            season_halloween: "Halloween Night",
            season_quantum: "Quantum Nebula"
        },

        de: {
            lang_name: "German",
            lang_native: "Deutsch",
            lang_code: "DE",
            splash_init: "INITIALISIERE QUANTUM ENGINE v8.0.000...",
            admin_active: "ADMIN AKTIV",
            nav_quests: "QUESTS",
            nav_videos: "VIDEOS & TRAILER",
            nav_simulator: "SPIELE-SIMULATOR",
            nav_console: "DISCORD-CONSOLE",
            nav_logs: "LIVE-LOGS",
            status_ready: "BEREIT",
            help_tutorial: "Hilfe & Anleitung",
            btn_minimize: "Minimieren",
            btn_close: "Schließen",
            profile_open_title: "Discord-Profil & Sprache öffnen",

            quests_heading: "AKTIVE QUESTS & BELOHNUNGEN",
            quests_desc: "Wähle ein Spiel zum sofortigen Simulieren oder nutze den Express-Abschluss.",
            orbs_live_label: "LIVE IN DISCORD",
            btn_refresh: "AKTUALISIEREN",
            btn_enroll_all: "ALLE ANNEHMEN",
            btn_autofarm_all: "ALLE QUESTS ERLEDIGEN",
            btn_autofarm_stop: "STOPPEN",
            hero_title: "AUTOMATISCHER QUEST-COMPLETER",
            hero_status_idle: "BEREIT",
            hero_status_done: "ALLE ERLEDIGT!",
            hero_total_dur: "GESAMTDAUER:",
            hero_subtitle: "Schreibt deinen Account vollautomatisch ein, erledigt alle Videos per Express und simuliert Spiele mit echten Discord-Heartbeats, bis alle Quests abgeschlossen sind.",
            hero_btn_start: "ALLE QUESTS JETZT STARTEN",
            hero_btn_stop: "AUTO-QUEST STOPPEN",
            hero_btn_done: "ALLE QUESTS ERLEDIGT!",
            live_remaining: "Verbleibend:",
            live_auto_switch: "Automatische Weiterschaltung zur nächsten Quest aktiv",

            autonomy_title: "100% AUTONOME QUEST-ABWICKLUNG AKTIV",
            autonomy_badge: "ZERO-CLICK SYSTEM",
            autonomy_desc: "DQS erledigt Videos per Express, simuliert Games im Hintergrund und wechselt Quests vollkommen autonom durch. Bei Wünschen, Fragen oder Fehlern kannst du direkt Feedback einreichen:",
            btn_feedback: "FEEDBACK / BUG MELDEN",

            disclaimer_title: "WICHTIGER HINWEIS ZUR BELOHNUNGS-ABHOLUNG",
            disclaimer_desc: "DQS schließt Spiel- und Videozeiten zu 100% ab. <strong>Die verdienten Discord Orbs & Belohnungen müssen nach Abschluss immer selbst direkt in der Discord-App im Quests-Tab eingesammelt werden!</strong> DQS ist ein Spoofer und greift nicht unbefugt in dein Inventar ein.",

            filter_all: "ALLE",
            filter_open: "OFFEN / AKTIV",
            filter_completed: "ABGESCHLOSSEN",
            filter_loading: "Lade Quests...",
            filter_summary: "{total} Quests ({open} offen, {done} erledigt)",

            card_completed: "ERFÜLLT",
            card_archived: "ABGELAUFEN / ARCHIVIERT",
            card_claimed_btn: "EINGELÖST",
            card_claim_btn: "BELOHNUNG ABHOLEN",
            card_claiming: "Löst ein...",
            card_express_mobile: "EXPRESS (MOBIL)",
            card_express_5s: "EXPRESS (5s)",
            card_watch_video: "VIDEO ANSCHAUEN",
            card_simulate: "SIMULIEREN",
            card_pc_simulate: "PC SIMULIEREN",
            card_trailer: "TRAILER",
            card_enroll: "ANNEHMEN",
            card_enrolling: "Nimmt an...",
            card_console_track: "KONSOLE-TRACKING STARTEN",
            card_console_connecting: "Verbinde Konsole...",
            card_console_connected: "KONSOLE VERBUNDEN",
            card_console_retry: "KONSOLE ERNEUT VERSUCHEN",
            card_pc_fallback: "Lieber am PC simulieren",
            card_platform_title: "PLATTFORM-AUSWAHL:",
            card_platform_hint: "Wähle, worüber die Quest abgeschlossen werden soll",
            card_platform_pc: "Desktop (PC-Simulation)",
            card_required: "BENÖTIGT:",
            card_process: "PROZESS:",
            card_duration: "DAUER:",
            card_crossplay: "CROSS-PLAY (PC & KONSOLE)",
            card_mobile_badge: "MOBILGERÄT (ANDROID)",
            card_video_quest: "VIDEO-QUEST",
            card_mobile_quest: "MOBIL-QUEST",
            card_game_quest: "SPIEL-QUEST",
            card_activity_quest: "DISCORD ACTIVITY",
            card_quest_done_txt: " - QUEST ERFÜLLT!",
            card_old_section_label: "ABGESCHLOSSENE & ALTE QUESTS",
            empty_no_quests_title: "KEINE AKTIVEN QUESTS GEFUNDEN",
            empty_no_quests_desc: "Auf diesem Account sind zurzeit keine Discord-Quests verfügbar.",
            all_done_title: "DU HAST ALLE QUESTS ABGESCHLOSSEN!",
            all_done_desc: "Alle verfügbaren Discord-Quests auf diesem Account wurden vollständig erfüllt. Deine Discord Orbs und Belohnungen warten in Discord auf dich!",
            all_done_completed_lbl: "ERLEDIGTE QUESTS:",
            all_done_status_lbl: "STATUS:",
            all_done_synced: "100% SYNCHRONISIERT",
            all_done_show_completed: "ABGESCHLOSSENE QUESTS ANZEIGEN ({count})",
            all_done_refresh: "JETZT AKTUALISIEREN",

            videos_heading: "OFFIZIELLE QUEST-VIDEOS & TRAILER",
            videos_desc: "Direkte 720p HD MP4 Wiedergabe mit Live-Discord-Fortschritt oder 1-Klick Express-Abschluss.",
            videos_alpha_badge: "ALPHA",
            videos_alpha_title: "ALPHA-FUNKTION — NOCH NICHT VOLLSTÄNDIG",
            videos_alpha_desc: "Dieses Video-Feature befindet sich noch in der ALPHA-Phase und funktioniert noch nicht bei allen Discord-Quests vollständig. Nutze für 100% zuverlässige Abschlüsse den Quests-Tab.",
            videos_watch_all_btn: "ALLE VIDEOS AUTO-ANSCHAUEN",
            videos_empty_title: "KEINE VIDEO-QUESTS VERFÜGBAR",
            videos_empty_desc: "Aktuell sind keine offenen Video-Quests oder Trailer vorhanden.",
            videos_live_sync_active: "LIVE VIDEO-FORTSCHRITT SYNC AKTIV",
            videos_synced_done: "VIDEO-QUEST 100% ERFÜLLT!",
            videos_play_btn: "720P VIDEO ANSCHAUEN (LIVE SYNC)",
            videos_trailer_btn: "TRAILER ANSEHEN",
            videos_sim_btn: "IM SIMULATOR STARTEN",

            sim_heading: "HARDWARE-SPRECHENDER SPIELE-SIMULATOR",
            sim_desc: "Emuliert authentische Win32 Spieleprozesse und meldet Heartbeats an Discord.",
            sim_template_title: "SPIELVORLAGE & KONFIGURATION",
            sim_search_label: "24.000+ DISCORD-SPIELE DURCHSUCHEN",
            sim_search_placeholder: "Spielnamen eingeben (z.B. Valorant, Minecraft, FC 27)...",
            sim_btn_start: "SIMULATION STARTEN",
            sim_btn_stop: "SIMULATION STOPPEN",

            console_heading: "IN-CLIENT DISCORD-CONSOLE ENGINE",
            console_desc: "Kopiere das Skript in die Discord DevTools (STRG+UMSCHALT+I -> Konsole) für direkten In-Client Sync.",
            console_btn_copy: "SKRIPT KOPIEREN",
            logs_heading: "LIVE SYSTEM- & FARMER-LOGS",
            logs_desc: "Echtzeit-Telemetrie von Rust Core, Discord API und Auto-Farmer.",
            logs_btn_clear: "LOGS LEEREN",

            profile_language: "APP-SPRACHE",
            profile_season_theme: "SAISONALES DESIGN",
            profile_about_me: "ÜBER MICH",
            profile_no_bio: "Keine Biografie hinterlegt.",
            profile_orbs_title: "DISCORD ORBS GUTHABEN",
            profile_orbs_sub: "Offizielles Discord-Guthaben • Klicke für Details",
            profile_activity: "AKTIVITÄT",
            profile_act_state: "Bereit für Quest-Simulation",
            profile_switch_account: "ACCOUNT WECHSELN",
            profile_copy_id: "NUTZER-ID KOPIEREN",
            profile_github: "OFFIZIELLER GITHUB (V8.0.000)",
            profile_star_github: "STERN AUF GITHUB GEBEN (1-MANN-PROJEKT)",
            profile_changelog: "CHANGELOG",
            profile_updates: "UPDATES",
            profile_footer_note: "100% sauber wenn von GitHub geladen! Ein-Mann-Projekt — ein Stern auf GitHub unterstützt mich enorm!",

            update_banner_title: "Neue Version verfügbar:",
            update_banner_sub: "Klicke auf Update um die neueste Version zu installieren.",
            update_banner_btn: "UPDATE",
            update_banner_ignore: "IGNORIEREN",
            update_banner_dismiss: "Schließen",

            lang_modal_title: "Wähle deine Sprache",
            lang_modal_sub: "Wähle deine bevorzugte App-Sprache. Du kannst sie jederzeit über dein Profil oben rechts ändern.",
            lang_modal_continue: "Weiter",
            lang_modal_star_hint: "Ein-Mann-Projekt • Mit Leidenschaft entwickelt",

            star_modal_badge: "OG SUPPORTER • ERSTE 100 STERNE",
            star_modal_title: "Lass einen Stern auf GitHub da",
            star_modal_desc: "DQS ist ein 100% kostenloses Ein-Mann-Projekt und es ist sehr aufwendig, alles immer aktuell zu halten. Ein kurzer Stern auf GitHub unterstützt mich enorm!",
            star_modal_og_note: "Die ersten 100 Supporter, die einen Stern geben, werden automatisch mit ihrem @Namen als OG Supporter in jeder README geehrt!",
            star_modal_btn: "Auf GitHub sternen",
            star_modal_dont_ask: "Nicht mehr fragen",
            star_modal_later: "Später",

            season_auto: "Auto (Kalender)",
            season_winter: "Winter Schnee",
            season_christmas: "Weihnachts-Special",
            season_newyear: "Silvester Feuerwerk",
            season_spring: "Frühlingsblüte",
            season_summer: "Sommer Sonne",
            season_autumn: "Herbstlaub",
            season_halloween: "Halloween Nacht",
            season_quantum: "Quantum Nebula"
        },

        es: {
            lang_name: "Spanish",
            lang_native: "Español",
            lang_code: "ES",
            splash_init: "INICIALIZANDO QUANTUM ENGINE v8.0.000...",
            admin_active: "ADMIN ACTIVO",
            nav_quests: "MISIONES",
            nav_videos: "VIDEOS Y TRÁILER",
            nav_simulator: "SIMULADOR",
            nav_console: "CONSOLA DISCORD",
            nav_logs: "REGISTROS EN VIVO",
            status_ready: "LISTO",
            help_tutorial: "Ayuda y Guía",
            btn_minimize: "Minimizar",
            btn_close: "Cerrar",
            profile_open_title: "Abrir Perfil de Discord e Idioma",

            quests_heading: "MISIONES ACTIVAS Y RECOMPENSAS",
            quests_desc: "Elige un juego para simular al instante o usa la finalización Express.",
            orbs_live_label: "EN VIVO EN DISCORD",
            btn_refresh: "ACTUALIZAR",
            btn_enroll_all: "ACEPTAR TODAS",
            btn_autofarm_all: "COMPLETAR TODAS",
            btn_autofarm_stop: "DETENER",
            hero_title: "COMPLETADOR AUTOMÁTICO DE MISIONES",
            hero_status_idle: "LISTO",
            hero_status_done: "¡TODO COMPLETADO!",
            hero_total_dur: "DURACIÓN TOTAL:",
            hero_subtitle: "Inscribe tu cuenta automáticamente, completa todos los videos vía Express y simula juegos con heartbeats reales de Discord hasta terminar todo.",
            hero_btn_start: "INICIAR TODAS LAS MISIONES",
            hero_btn_stop: "DETENER AUTO-MISIÓN",
            hero_btn_done: "¡MISIONES COMPLETADAS!",
            live_remaining: "Restante:",
            live_auto_switch: "Cambio automático a la siguiente misión activo",

            autonomy_title: "EJECUCIÓN 100% AUTÓNOMA ACTIVA",
            autonomy_badge: "SISTEMA ZERO-CLICK",
            autonomy_desc: "DQS completa videos por Express, simula juegos en segundo plano y cambia de misión automáticamente. ¿Ideas o errores?",
            btn_feedback: "FEEDBACK / REPORTAR BUG",

            disclaimer_title: "NOTA IMPORTANTE SOBRE RECOMPENSAS",
            disclaimer_desc: "DQS completa los tiempos de juego y video al 100%. <strong>¡Los Discord Orbs y recompensas ganados siempre deben reclamarse directamente en la app de Discord en la pestaña Misiones!</strong>",

            filter_all: "TODAS",
            filter_open: "ABIERTAS / ACTIVAS",
            filter_completed: "COMPLETADAS",
            filter_loading: "Cargando misiones...",
            filter_summary: "{total} Misiones ({open} abiertas, {done} completadas)",

            card_completed: "COMPLETADA",
            card_archived: "EXPIRADA / ARCHIVADA",
            card_claimed_btn: "RECLAMADA",
            card_claim_btn: "RECLAMAR RECOMPENSA",
            card_claiming: "Reclamando...",
            card_express_mobile: "EXPRESS (MÓVIL)",
            card_express_5s: "EXPRESS (5s)",
            card_watch_video: "VER VIDEO",
            card_simulate: "SIMULAR",
            card_pc_simulate: "SIMULAR EN PC",
            card_trailer: "TRÁILER",
            card_enroll: "ACEPTAR",
            card_enrolling: "Aceptando...",
            card_console_track: "INICIAR SEGUIMIENTO CONSOLA",
            card_console_connecting: "Conectando Consola...",
            card_console_connected: "CONSOLA CONECTADA",
            card_console_retry: "REINTENTAR CONSOLA",
            card_pc_fallback: "Simular en PC mejor",
            card_platform_title: "SELECCIÓN DE PLATAFORMA:",
            card_platform_hint: "Elige dónde completar esta misión",
            card_platform_pc: "Escritorio (Simulación PC)",
            card_required: "REQUERIDO:",
            card_process: "PROCESO:",
            card_duration: "DURACIÓN:",
            card_crossplay: "CROSS-PLAY (PC Y CONSOLA)",
            card_mobile_badge: "MÓVIL (ANDROID)",
            card_video_quest: "MISIÓN DE VIDEO",
            card_mobile_quest: "MISIÓN MÓVIL",
            card_game_quest: "MISIÓN DE JUEGO",
            card_activity_quest: "ACTIVIDAD DISCORD",
            card_quest_done_txt: " - ¡MISIÓN COMPLETADA!",
            card_old_section_label: "MISIONES COMPLETADAS Y ANTIGUAS",
            empty_no_quests_title: "NO SE ENCONTRARON MISIONES ACTIVAS",
            empty_no_quests_desc: "Actualmente no hay misiones de Discord disponibles en esta cuenta.",
            all_done_title: "¡HAS COMPLETADO TODAS LAS MISIONES!",
            all_done_desc: "Todas las misiones de Discord en esta cuenta están al 100%. ¡Tus Discord Orbs y recompensas te esperan en Discord!",
            all_done_completed_lbl: "MISIONES COMPLETADAS:",
            all_done_status_lbl: "ESTADO:",
            all_done_synced: "100% SINCRONIZADO",
            all_done_show_completed: "VER COMPLETADAS ({count})",
            all_done_refresh: "ACTUALIZAR AHORA",

            videos_heading: "VIDEOS Y TRÁILERS OFICIALES DE MISIONES",
            videos_desc: "Reproducción 720p HD MP4 con sincronización en vivo o finalización Express en 1 clic.",
            videos_alpha_badge: "ALPHA",
            videos_alpha_title: "FUNCIÓN ALPHA — AÚN EN DESARROLLO",
            videos_alpha_desc: "Esta función de video está en fase ALPHA y todavía no funciona completamente en todas las misiones. Usa la pestaña Misiones para completar al 100%.",
            videos_watch_all_btn: "VER TODOS LOS VIDEOS AUTO",
            videos_empty_title: "NO HAY VIDEOS DISPONIBLES",
            videos_empty_desc: "Actualmente no hay misiones de video ni tráilers abiertos.",
            videos_live_sync_active: "SINCRONIZACIÓN EN VIVO ACTIVA",
            videos_synced_done: "¡MISIÓN DE VIDEO 100% COMPLETADA!",
            videos_play_btn: "VER VIDEO 720P (SYNC EN VIVO)",
            videos_trailer_btn: "VER TRÁILER",
            videos_sim_btn: "INICIAR EN SIMULADOR",

            sim_heading: "SIMULADOR DE JUEGOS A NIVEL DE HARDWARE",
            sim_desc: "Emula procesos Win32 auténticos y envía heartbeats a Discord.",
            sim_template_title: "PLANTILLA Y CONFIGURACIÓN",
            sim_search_label: "BUSCAR EN +24.000 JUEGOS DE DISCORD",
            sim_search_placeholder: "Escribe el nombre del juego (ej. Valorant, Minecraft, FC 27)...",
            sim_btn_start: "INICIAR SIMULACIÓN",
            sim_btn_stop: "DETENER SIMULACIÓN",

            console_heading: "MOTOR DE CONSOLA IN-CLIENT DE DISCORD",
            console_desc: "Copia el script en Discord DevTools (Ctrl+Shift+I -> Consola) para sincronización directa.",
            console_btn_copy: "COPIAR SCRIPT",
            logs_heading: "REGISTROS DEL SISTEMA EN VIVO",
            logs_desc: "Telemetría en tiempo real del núcleo Rust, API de Discord y Auto-Farmer.",
            logs_btn_clear: "LIMPIAR REGISTROS",

            profile_language: "IDIOMA DE LA APP",
            profile_season_theme: "TEMA ESTACIONAL",
            profile_about_me: "SOBRE MÍ",
            profile_no_bio: "Sin biografía.",
            profile_orbs_title: "SALDO DE DISCORD ORBS",
            profile_orbs_sub: "Saldo oficial de Discord • Clic para detalles",
            profile_activity: "ACTIVIDAD",
            profile_act_state: "Listo para Simulación de Misiones",
            profile_switch_account: "CAMBIAR CUENTA",
            profile_copy_id: "COPIAR ID DE USUARIO",
            profile_github: "GITHUB OFICIAL (V8.0.000)",
            profile_star_github: "DAR ESTRELLA EN GITHUB (APOYO)",
            profile_changelog: "CAMBIOS",
            profile_updates: "ACTUALIZAR",
            profile_footer_note: "¡100% seguro descargado desde GitHub! Proyecto individual — ¡una estrella en GitHub ayuda muchísimo!",

            update_banner_title: "Nueva versión disponible:",
            update_banner_sub: "Haz clic en Actualizar para instalar la última versión.",
            update_banner_btn: "ACTUALIZAR",
            update_banner_ignore: "IGNORAR",
            update_banner_dismiss: "Cerrar",

            lang_modal_title: "Elige tu idioma",
            lang_modal_sub: "Selecciona el idioma de la aplicación. Puedes cambiarlo en cualquier momento desde tu perfil.",
            lang_modal_continue: "Continuar",
            lang_modal_star_hint: "Proyecto individual • Hecho con pasión",

            star_modal_badge: "OG SUPPORTER • PRIMERAS 100 ESTRELLAS",
            star_modal_title: "Deja una Estrella en GitHub",
            star_modal_desc: "DQS es un proyecto gratuito de un solo desarrollador y cuesta mucho mantenerlo actualizado. ¡Una estrella en GitHub ayuda muchísimo!",
            star_modal_og_note: "¡Los primeros 100 usuarios que den estrella aparecen automáticamente con su @usuario en todos los README como OG Supporters!",
            star_modal_btn: "Dar Estrella en GitHub",
            star_modal_dont_ask: "No volver a preguntar",
            star_modal_later: "Más tarde",

            season_auto: "Auto (Calendario)",
            season_winter: "Nieve de Invierno",
            season_christmas: "Especial Navidad",
            season_newyear: "Año Nuevo",
            season_spring: "Primavera",
            season_summer: "Verano Solar",
            season_autumn: "Otoño",
            season_halloween: "Halloween",
            season_quantum: "Quantum Nebula"
        },

        ru: {
            lang_name: "Russian",
            lang_native: "Русский",
            lang_code: "RU",
            splash_init: "ИНИЦИАЛИЗАЦИЯ QUANTUM ENGINE v8.0.000...",
            admin_active: "АДМИН АКТИВЕН",
            nav_quests: "КВЕСТЫ",
            nav_videos: "ВИДЕО И ТРЕЙЛЕРЫ",
            nav_simulator: "СИМУЛЯТОР ИГР",
            nav_console: "КОНСОЛЬ DISCORD",
            nav_logs: "ЖИВЫЕ ЛОГИ",
            status_ready: "ГОТОВ",
            help_tutorial: "Помощь и Инструкция",
            btn_minimize: "Свернуть",
            btn_close: "Закрыть",
            profile_open_title: "Открыть профиль Discord и язык",

            quests_heading: "АКТИВНЫЕ КВЕСТЫ И НАГРАДЫ",
            quests_desc: "Выберите игру для мгновенной симуляции или используйте Экспресс-завершение.",
            orbs_live_label: "В РЕАЛЬНОМ ВРЕМЕНИ",
            btn_refresh: "ОБНОВИТЬ",
            btn_enroll_all: "ПРИНЯТЬ ВСЕ",
            btn_autofarm_all: "ВЫПОЛНИТЬ ВСЕ КВЕСТЫ",
            btn_autofarm_stop: "ОСТАНОВИТЬ",
            hero_title: "АВТОМАТИЧЕСКОЕ ВЫПОЛНЕНИЕ КВЕСТОВ",
            hero_status_idle: "ГОТОВ",
            hero_status_done: "ВСЁ ГОТОВО!",
            hero_total_dur: "ОБЩЕЕ ВРЕМЯ:",
            hero_subtitle: "Автоматически принимает квесты, выполняет видео через Экспресс и симулирует игры с реальными Discord-сигналами до 100% завершения.",
            hero_btn_start: "ЗАПУСТИТЬ ВСЕ КВЕСТЫ",
            hero_btn_stop: "ОСТАНОВИТЬ АВТО-КВЕСТ",
            hero_btn_done: "ВСЕ КВЕСТЫ ВЫПОЛНЕНЫ!",
            live_remaining: "Осталось:",
            live_auto_switch: "Автоматический переход к следующему квесту активен",

            autonomy_title: "100% АВТОНОМНОЕ ВЫПОЛНЕНИЕ АКТИВНО",
            autonomy_badge: "СИСТЕМА ZERO-CLICK",
            autonomy_desc: "DQS выполняет видео в Экспресс-режиме, симулирует игры в фоне и сам переключает квесты. Есть идеи или нашли баг?",
            btn_feedback: "ОТЗЫВ / БАГ-РЕПОРТ",

            disclaimer_title: "ВАЖНО О ПОЛУЧЕНИИ НАГРАД",
            disclaimer_desc: "DQS на 100% завершает время игры и видео. <strong>Заработанные Discord Orbs и награды нужно всегда забирать самостоятельно в приложении Discord во вкладке Квесты!</strong>",

            filter_all: "ВСЕ",
            filter_open: "ОТКРЫТЫЕ",
            filter_completed: "ВЫПОЛНЕННЫЕ",
            filter_loading: "Загрузка квестов...",
            filter_summary: "{total} Квестов ({open} открыто, {done} готово)",

            card_completed: "ВЫПОЛНЕНО",
            card_archived: "ИСТЁК / АРХИВ",
            card_claimed_btn: "ПОЛУЧЕНО",
            card_claim_btn: "ЗАБРАТЬ НАГРАДУ",
            card_claiming: "Получение...",
            card_express_mobile: "ЭКСПРЕСС (МОБИЛ.)",
            card_express_5s: "ЭКСПРЕСС (5с)",
            card_watch_video: "СМОТРЕТЬ ВИДЕО",
            card_simulate: "СИМУЛЯЦИЯ",
            card_pc_simulate: "СИМУЛЯЦИЯ ПК",
            card_trailer: "ТРЕЙЛЕР",
            card_enroll: "ПРИНЯТЬ",
            card_enrolling: "Принятие...",
            card_console_track: "ТРЕКИНГ КОНСОЛИ",
            card_console_connecting: "Подключение консоли...",
            card_console_connected: "КОНСОЛЬ ПОДКЛЮЧЕНА",
            card_console_retry: "ПОВТОРИТЬ КОНСОЛЬ",
            card_pc_fallback: "Симулировать на ПК",
            card_platform_title: "ВЫБОР ПЛАТФОРМЫ:",
            card_platform_hint: "Выберите способ выполнения квеста",
            card_platform_pc: "ПК (Симуляция)",
            card_required: "ТРЕБУЕТСЯ:",
            card_process: "ПРОЦЕСС:",
            card_duration: "ВРЕМЯ:",
            card_crossplay: "КРОСС-ПЛЕЙ (ПК И КОНСОЛЬ)",
            card_mobile_badge: "МОБИЛЬНЫЙ (ANDROID)",
            card_video_quest: "ВИДЕО-КВЕСТ",
            card_mobile_quest: "МОБИЛЬНЫЙ КВЕСТ",
            card_game_quest: "ИГРОВОЙ КВЕСТ",
            card_activity_quest: "DISCORD ACTIVITY",
            card_quest_done_txt: " - КВЕСТ ВЫПОЛНЕН!",
            card_old_section_label: "ЗАВЕРШЁННЫЕ И СТАРЫЕ КВЕСТЫ",
            empty_no_quests_title: "АКТИВНЫЕ КВЕСТЫ НЕ НАЙДЕНЫ",
            empty_no_quests_desc: "На этом аккаунте сейчас нет доступных квестов Discord.",
            all_done_title: "ВЫ ВЫПОЛНИЛИ ВСЕ КВЕСТЫ!",
            all_done_desc: "Все доступные квесты Discord на этом аккаунте выполнены на 100%. Ваши Discord Orbs и награды ждут вас в Discord!",
            all_done_completed_lbl: "ВЫПОЛНЕНО КВЕСТОВ:",
            all_done_status_lbl: "СТАТУС:",
            all_done_synced: "100% СИНХРОНИЗИРОВАНО",
            all_done_show_completed: "ПОКАЗАТЬ ВЫПОЛНЕННЫЕ ({count})",
            all_done_refresh: "ОБНОВИТЬ СЕЙЧАС",

            videos_heading: "ОФИЦИАЛЬНЫЕ ВИДЕО И ТРЕЙЛЕРЫ КВЕСТОВ",
            videos_desc: "Прямое воспроизведение 720p HD MP4 с синхронизацией прогресса в Discord или Экспресс в 1 клик.",
            videos_alpha_badge: "ALPHA",
            videos_alpha_title: "АЛЬФА-ФУНКЦИЯ — ЕЩЁ В РАЗРАБОТКЕ",
            videos_alpha_desc: "Эта функция видео находится в стадии ALPHA и пока работает не полностью для всех квестов Discord. Для 100% надёжности используйте вкладку Квесты.",
            videos_watch_all_btn: "АВТО-ПРОСМОТР ВСЕХ ВИДЕО",
            videos_empty_title: "НЕТ ВИДЕО-КВЕСТОВ",
            videos_empty_desc: "Сейчас нет открытых видео-квестов или трейлеров.",
            videos_live_sync_active: "ЖИВАЯ СИНХРОНИЗАЦИЯ ВИДЕО АКТИВНА",
            videos_synced_done: "ВИДЕО-КВЕСТ ВЫПОЛНЕН НА 100%!",
            videos_play_btn: "СМОТРЕТЬ 720P (ЖИВОЙ SYNC)",
            videos_trailer_btn: "СМОТРЕТЬ ТРЕЙЛЕР",
            videos_sim_btn: "ЗАПУСТИТЬ В СИМУЛЯТОРЕ",

            sim_heading: "АППАРАТНЫЙ СИМУЛЯТОР ИГР",
            sim_desc: "Эмулирует настоящие Win32 процессы игр и отправляет сигналы в Discord.",
            sim_template_title: "ШАБЛОН ИГРЫ И НАСТРОЙКА",
            sim_search_label: "ПОИСК ПО 24 000+ ИГРАМ DISCORD",
            sim_search_placeholder: "Введите название игры (напр. Valorant, Minecraft, FC 27)...",
            sim_btn_start: "НАЧАТЬ СИМУЛЯЦИЮ",
            sim_btn_stop: "ОСТАНОВИТЬ СИМУЛЯЦИЮ",

            console_heading: "ВСТРОЕННЫЙ ДВИЖОК КОНСОЛИ DISCORD",
            console_desc: "Скопируйте скрипт в Discord DevTools (Ctrl+Shift+I -> Console) для прямой синхронизации.",
            console_btn_copy: "КОПИРОВАТЬ СКРИПТ",
            logs_heading: "ЖИВЫЕ ЛОГИ СИСТЕМЫ",
            logs_desc: "Телеметрия в реальном времени от Rust Core, Discord API и Авто-Фармера.",
            logs_btn_clear: "ОЧИСТИТЬ ЛОГИ",

            profile_language: "ЯЗЫК ПРИЛОЖЕНИЯ",
            profile_season_theme: "СЕЗОННАЯ ТЕМА",
            profile_about_me: "ОБО МНЕ",
            profile_no_bio: "Биография не указана.",
            profile_orbs_title: "БАЛАНС DISCORD ORBS",
            profile_orbs_sub: "Официальный баланс Discord • Нажмите для деталей",
            profile_activity: "АКТИВНОСТЬ",
            profile_act_state: "Готов к симуляции квестов",
            profile_switch_account: "СМЕНИТЬ АККАУНТ",
            profile_copy_id: "КОПИРОВАТЬ ID",
            profile_github: "ОФИЦИАЛЬНЫЙ GITHUB (V8.0.000)",
            profile_star_github: "ПОСТАВИТЬ ЗВЕЗДУ НА GITHUB",
            profile_changelog: "ИЗМЕНЕНИЯ",
            profile_updates: "ОБНОВЛЕНИЯ",
            profile_footer_note: "100% чисто при загрузке с GitHub! Проект одного разработчика — звезда на GitHub очень помогает!",

            update_banner_title: "Доступна новая версия:",
            update_banner_sub: "Нажмите Обновить, чтобы установить последний релиз.",
            update_banner_btn: "ОБНОВИТЬ",
            update_banner_ignore: "ИГНОРИРОВАТЬ",
            update_banner_dismiss: "Закрыть",

            lang_modal_title: "Выберите язык",
            lang_modal_sub: "Выберите язык интерфейса. Вы всегда можете изменить его в профиле в правом верхнем углу.",
            lang_modal_continue: "Продолжить",
            lang_modal_star_hint: "Проект одного разработчика • Сделано с душой",

            star_modal_badge: "OG SUPPORTER • ПЕРВЫЕ 100 ЗВЁЗД",
            star_modal_title: "Поставьте звезду на GitHub",
            star_modal_desc: "DQS — это бесплатный проект одного разработчика, который очень сложно постоянно поддерживать. Ваша звезда на GitHub — лучшая поддержка!",
            star_modal_og_note: "Первые 100 человек, поставивших звезду, автоматически добавляются с их @ником во все README как OG Supporters!",
            star_modal_btn: "Поставить звезду на GitHub",
            star_modal_dont_ask: "Больше не спрашивать",
            star_modal_later: "Позже",

            season_auto: "Авто (Календарь)",
            season_winter: "Зимний Снег",
            season_christmas: "Рождество",
            season_newyear: "Новый Год",
            season_spring: "Весна",
            season_summer: "Лето",
            season_autumn: "Осень",
            season_halloween: "Хэллоуин",
            season_quantum: "Quantum Nebula"
        }
    };

    const STORAGE_KEY = 'dqs_app_language_v8';
    const SUPPORTED = ['en', 'de', 'es', 'ru'];

    let currentLang = localStorage.getItem(STORAGE_KEY) || null;
    const isFirstLaunchLang = !currentLang;
    if (!currentLang || !SUPPORTED.includes(currentLang)) {
        // Default fallback before user selects in onboarding
        const navLang = (navigator.language || 'de').slice(0, 2).toLowerCase();
        currentLang = SUPPORTED.includes(navLang) ? navLang : 'en';
    }

    function t(key, vars = {}) {
        const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
        let val = dict[key] !== undefined ? dict[key] : (TRANSLATIONS.en[key] !== undefined ? TRANSLATIONS.en[key] : key);
        for (const [k, v] of Object.entries(vars)) {
            val = val.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
        }
        return val;
    }

    function applyToDOM() {
        document.documentElement.lang = currentLang;

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (key) el.textContent = t(key);
        });
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const key = el.getAttribute('data-i18n-html');
            if (key) el.innerHTML = t(key);
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (key) el.setAttribute('placeholder', t(key));
        });
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.getAttribute('data-i18n-title');
            if (key) el.setAttribute('title', t(key));
        });

        // Update active state on all language pills
        document.querySelectorAll('[data-set-lang]').forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-set-lang') === currentLang);
        });
    }

    function setLanguage(lang, persist = true) {
        if (!SUPPORTED.includes(lang)) return;
        currentLang = lang;
        if (persist) {
            try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
        }
        applyToDOM();
        // Re-render dynamic views if DQS is ready
        if (window.DQS) {
            try {
                if (typeof window.DQS.renderQuestsList === 'function') window.DQS.renderQuestsList();
                if (typeof window.DQS.renderVideosTab === 'function' && window.DQS.cachedQuests) {
                    window.DQS.renderVideosTab(window.DQS.cachedQuests);
                }
                if (typeof window.DQS.updateSeasonBadge === 'function') window.DQS.updateSeasonBadge();
            } catch (_) {}
        }
    }

    window.DQS_I18N = {
        get lang() { return currentLang; },
        get needsFirstLaunchPicker() { return isFirstLaunchLang && !localStorage.getItem(STORAGE_KEY); },
        supported: SUPPORTED,
        translations: TRANSLATIONS,
        t,
        setLanguage,
        applyToDOM
    };
})();
