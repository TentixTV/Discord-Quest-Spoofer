/**
 * DQS // Automatic Seasonal & Special Events Engine (v8.0.000)
 * Automatically adapts background particles, aurora palettes & UI accents based on calendar date:
 * - Winter (Dec 1-13, Jan 11-Feb 28)
 * - Christmas Special (Dec 14-27, 14 days)
 * - New Year / Silvester Special (Dec 28-Jan 10, 14 days)
 * - Spring (Mar 1-May 31)
 * - Summer (Jun 1-Aug 31)
 * - Autumn (Sep 1-Oct 23, Nov 5-Nov 30)
 * - Halloween Special (Oct 24-Nov 4, 12 days)
 */
(function () {
    const STORAGE_KEY = 'dqs_season_override_v8';

    const THEMES = {
        winter: {
            id: 'winter',
            icon: '❄️',
            i18nKey: 'season_winter',
            particleType: 'snow',
            particleCount: 72,
            glow1: 'rgba(56, 189, 248, 0.11)',
            glow2: 'rgba(186, 230, 253, 0.05)',
            waves: [
                { c1: 'rgba(56, 189, 248, 0.20)', c2: 'rgba(14, 116, 144, 0.04)', crest: 'rgba(186, 230, 253, 0.65)', w: 1.5 },
                { c1: 'rgba(99, 102, 241, 0.16)', c2: 'rgba(30, 58, 138, 0.03)', crest: 'rgba(147, 197, 253, 0.60)', w: 1.3 },
                { c1: 'rgba(125, 211, 252, 0.18)', c2: 'rgba(2, 132, 199, 0.02)', crest: 'rgba(224, 242, 254, 0.85)', w: 1.8 }
            ],
            lineColor: 'rgba(186, 230, 253, '
        },
        christmas: {
            id: 'christmas',
            icon: '🎄',
            i18nKey: 'season_christmas',
            particleType: 'christmas_snow',
            particleCount: 80,
            glow1: 'rgba(239, 68, 68, 0.09)',
            glow2: 'rgba(250, 204, 21, 0.05)',
            waves: [
                { c1: 'rgba(220, 38, 38, 0.16)', c2: 'rgba(127, 29, 29, 0.03)', crest: 'rgba(252, 165, 165, 0.55)', w: 1.4 },
                { c1: 'rgba(16, 185, 129, 0.16)', c2: 'rgba(6, 78, 59, 0.03)', crest: 'rgba(110, 231, 183, 0.60)', w: 1.3 },
                { c1: 'rgba(250, 204, 21, 0.14)', c2: 'rgba(133, 77, 14, 0.02)', crest: 'rgba(254, 240, 138, 0.80)', w: 1.6 }
            ],
            lineColor: 'rgba(254, 240, 138, '
        },
        newyear: {
            id: 'newyear',
            icon: '🎆',
            i18nKey: 'season_newyear',
            particleType: 'newyear_fireworks',
            particleCount: 65,
            glow1: 'rgba(250, 204, 21, 0.10)',
            glow2: 'rgba(56, 189, 248, 0.05)',
            waves: [
                { c1: 'rgba(99, 102, 241, 0.19)', c2: 'rgba(30, 27, 75, 0.04)', crest: 'rgba(165, 180, 252, 0.65)', w: 1.5 },
                { c1: 'rgba(245, 158, 11, 0.15)', c2: 'rgba(120, 53, 15, 0.02)', crest: 'rgba(253, 224, 71, 0.72)', w: 1.3 },
                { c1: 'rgba(0, 240, 255, 0.16)', c2: 'rgba(14, 116, 144, 0.02)', crest: 'rgba(103, 232, 249, 0.85)', w: 1.8 }
            ],
            lineColor: 'rgba(253, 224, 71, '
        },
        spring: {
            id: 'spring',
            icon: '🌸',
            i18nKey: 'season_spring',
            particleType: 'petals',
            particleCount: 45,
            glow1: 'rgba(244, 114, 182, 0.09)',
            glow2: 'rgba(52, 211, 153, 0.04)',
            waves: [
                { c1: 'rgba(236, 72, 153, 0.15)', c2: 'rgba(131, 24, 67, 0.03)', crest: 'rgba(249, 168, 212, 0.60)', w: 1.4 },
                { c1: 'rgba(16, 185, 129, 0.14)', c2: 'rgba(6, 78, 59, 0.02)', crest: 'rgba(110, 231, 183, 0.60)', w: 1.3 },
                { c1: 'rgba(56, 189, 248, 0.14)', c2: 'rgba(12, 74, 110, 0.02)', crest: 'rgba(186, 230, 253, 0.75)', w: 1.6 }
            ],
            lineColor: 'rgba(249, 168, 212, '
        },
        summer: {
            id: 'summer',
            icon: '☀️',
            i18nKey: 'season_summer',
            particleType: 'fireflies',
            particleCount: 52,
            glow1: 'rgba(251, 191, 36, 0.10)',
            glow2: 'rgba(6, 182, 212, 0.05)',
            waves: [
                { c1: 'rgba(245, 158, 11, 0.17)', c2: 'rgba(120, 53, 15, 0.03)', crest: 'rgba(252, 211, 77, 0.65)', w: 1.5 },
                { c1: 'rgba(249, 115, 22, 0.14)', c2: 'rgba(124, 45, 18, 0.02)', crest: 'rgba(253, 186, 116, 0.60)', w: 1.2 },
                { c1: 'rgba(6, 182, 212, 0.17)', c2: 'rgba(22, 78, 99, 0.02)', crest: 'rgba(34, 211, 238, 0.85)', w: 1.8 }
            ],
            lineColor: 'rgba(252, 211, 77, '
        },
        autumn: {
            id: 'autumn',
            icon: '🍂',
            i18nKey: 'season_autumn',
            particleType: 'leaves',
            particleCount: 40,
            glow1: 'rgba(234, 88, 12, 0.10)',
            glow2: 'rgba(217, 119, 6, 0.04)',
            waves: [
                { c1: 'rgba(234, 88, 12, 0.17)', c2: 'rgba(124, 45, 18, 0.03)', crest: 'rgba(251, 146, 60, 0.65)', w: 1.5 },
                { c1: 'rgba(185, 28, 28, 0.14)', c2: 'rgba(127, 29, 29, 0.02)', crest: 'rgba(248, 113, 113, 0.55)', w: 1.2 },
                { c1: 'rgba(245, 158, 11, 0.15)', c2: 'rgba(120, 53, 15, 0.02)', crest: 'rgba(252, 211, 77, 0.80)', w: 1.6 }
            ],
            lineColor: 'rgba(251, 146, 60, '
        },
        halloween: {
            id: 'halloween',
            icon: '🎃',
            i18nKey: 'season_halloween',
            particleType: 'embers',
            particleCount: 55,
            glow1: 'rgba(168, 85, 247, 0.11)',
            glow2: 'rgba(249, 115, 22, 0.06)',
            waves: [
                { c1: 'rgba(147, 51, 234, 0.20)', c2: 'rgba(59, 7, 100, 0.04)', crest: 'rgba(192, 132, 252, 0.70)', w: 1.5 },
                { c1: 'rgba(249, 115, 22, 0.16)', c2: 'rgba(124, 45, 18, 0.03)', crest: 'rgba(251, 146, 60, 0.72)', w: 1.3 },
                { c1: 'rgba(16, 185, 129, 0.11)', c2: 'rgba(6, 78, 59, 0.02)', crest: 'rgba(52, 211, 153, 0.65)', w: 1.5 }
            ],
            lineColor: 'rgba(192, 132, 252, '
        },
        quantum: {
            id: 'quantum',
            icon: '🌌',
            i18nKey: 'season_quantum',
            particleType: 'quantum',
            particleCount: 48,
            glow1: 'rgba(88, 101, 242, 0.08)',
            glow2: 'rgba(0, 240, 255, 0.03)',
            waves: [
                { c1: 'rgba(88, 101, 242, 0.18)', c2: 'rgba(40, 48, 120, 0.04)', crest: 'rgba(129, 140, 248, 0.55)', w: 1.4 },
                { c1: 'rgba(168, 85, 247, 0.15)', c2: 'rgba(80, 30, 140, 0.02)', crest: 'rgba(192, 132, 252, 0.65)', w: 1.2 },
                { c1: 'rgba(0, 240, 255, 0.16)', c2: 'rgba(0, 120, 150, 0.02)', crest: 'rgba(0, 240, 255, 0.85)', w: 1.8 }
            ],
            lineColor: 'rgba(0, 240, 255, '
        }
    };

    function detectCalendarSeason(date = new Date()) {
        const m = date.getMonth() + 1; // 1-12
        const d = date.getDate();      // 1-31

        // Special Events (7-18 days duration):
        if (m === 12 && d >= 14 && d <= 27) return 'christmas'; // 14 days
        if ((m === 12 && d >= 28) || (m === 1 && d <= 10)) return 'newyear'; // 14 days
        if ((m === 10 && d >= 24) || (m === 11 && d <= 4)) return 'halloween'; // 12 days

        // Regular Seasons:
        if (m === 12 || m === 1 || m === 2) return 'winter';
        if (m >= 3 && m <= 5) return 'spring';
        if (m >= 6 && m <= 8) return 'summer';
        return 'autumn'; // Sep-Nov
    }

    let overrideMode = localStorage.getItem(STORAGE_KEY) || 'auto';
    if (overrideMode !== 'auto' && !THEMES[overrideMode]) overrideMode = 'auto';

    function getActiveSeasonId() {
        return overrideMode === 'auto' ? detectCalendarSeason() : overrideMode;
    }

    function getActiveTheme() {
        return THEMES[getActiveSeasonId()] || THEMES.winter;
    }

    function applySeasonToBody() {
        const id = getActiveSeasonId();
        document.body.dataset.season = id;
    }

    function setSeasonMode(mode) {
        if (mode !== 'auto' && !THEMES[mode]) return;
        overrideMode = mode;
        try { localStorage.setItem(STORAGE_KEY, mode); } catch (_) {}
        applySeasonToBody();
        window.dispatchEvent(new CustomEvent('dqs-season-changed', { detail: { mode, theme: getActiveTheme() } }));
    }

    // Apply immediately on load
    if (document.body) {
        applySeasonToBody();
    } else {
        document.addEventListener('DOMContentLoaded', applySeasonToBody);
    }

    window.DQS_SEASONS = {
        THEMES,
        detectCalendarSeason,
        get mode() { return overrideMode; },
        get activeId() { return getActiveSeasonId(); },
        getTheme: getActiveTheme,
        setSeasonMode,
        applySeasonToBody
    };
})();
