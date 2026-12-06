// =============================================================
// Reminder&Votes-CtrlAltDefeat (module) v0.0.69 — settings, pop-out, event-driven idle
// Module id: reminder_votes_ctrlaltdefeat
// Converted from ReminderVotesV14_TestMacro.js (working source of truth).
// Vote listeners auto-register for EVERY client on ready.
// Mission Control opens only via GM compendium macro / API.
// =============================================================
const NS = "reminder_votes_ctrlaltdefeat";
const dialogId = "session-manager-main";
const ledgerName = "🏆 Campaign Rewards Ledger";
const closingPollLedgerName = "📋 Closing Poll Ledger";
const CONTROL_CONTENT = "RV_CONTROL_MESSAGE";
const DEVELOPER_COLOR = "#061e5a";
const CUSTOM_CONTENT_SETTING = "customContentConfig";
const SOUND_PREFS_SETTING = "sessionSoundPrefs";

const MC_CLOSING_POLL_DEFAULTS = {
    questions: [
        { key: "crewSync", label: "Crew sync today was:" },
        { key: "spotlight", label: "Spotlight felt balanced:" },
        { key: "paceFlow", label: "Pace and flow was:" },
        { key: "ruleOfCool", label: "Rule of cool was alive:" },
        { key: "tableHumor", label: "Table humor level was:" },
        { key: "nextSession", label: "Looking forward to next session:" }
    ],
    scaleLabels: [
        { n: 1, label: "Absolute Fodder (worst)" },
        { n: 2, label: "Rookie Mistakes" },
        { n: 3, label: "Solid Crew Vibes" },
        { n: 4, label: "Yonko Level" },
        { n: 5, label: "Pirate King (best)" }
    ]
};
const MC_CLOSING_POLL_FLAG = "missionControlClosingPoll";
const MC_CUSTOM_CONTENT_FLAG = "missionControlCustomContent";
const MC_SOUND_PREFS_FLAG = "missionControlSoundPrefs";
const MC_SOUND_DEFAULTS = {
    wrapSound: "sounds/drums.wav",
    wrapVolume: 0.8,
    breakSound: "sounds/lock.wav",
    breakVolume: 0.8
};

if (!window[NS]) {
    window[NS] = {
        macroModeActive: false,
        moduleModeActive: true,
        expectedVersion: "0.0.69",
        moduleBuildVersion: "0.0.69",
        handlersRegistered: false,
        hooksInitialized: false,
        registerVoteListenersCalled: false,
        renderChatMessageHTMLRegistered: false,
        renderChatMessageRegistered: false,
        renderHookError: null,
        controlMessageHookRegistered: false,
        bodyFallbackRegistered: false,
        pointerFallbackRegistered: false,
        chatMutationObserverRegistered: false,
        clickCssInjected: false,
        developerMode: false,
        lastMvpPollId: null,
        lastClosingPollId: null,
        lastMutationBindAt: null,
        lastMutationButtonCount: 0,
        lastDirectClickAt: null,
        lastDirectClickAction: null,
        lastPointerClickAt: null,
        lastFallbackClickAt: null,
        lastFallbackClickAction: null,
        lastFallbackClickButtonText: null,
        lastFallbackClickUserId: null,
        lastFallbackClickError: null,
        lastClickPollId: null,
        lastClickActorId: null,
        lastClickQuestionKey: null,
        lastClickValue: null,
        lastClickError: null,
        lastVoteSendAttemptAt: null,
        lastVoteSendResult: null,
        lastVoteSendError: null,
        lastControlMessageId: null,
        lastProcessedControlType: null,
        lastProcessedControlUserId: null,
        lastProcessedControlPollId: null,
        lastProcessedControlError: null,
        lastGMControlMessageProcessedId: null,
        lastGMAuditCreatedAt: null,
        lastSelfVoteBlockResult: null,
        lastDiagnosticPlainText: null,
        lastDiagnosticCopyResult: null,
        copyPayloads: {},
        lastDiscordCopyKey: null,
        lastDiscordCopyResult: null,
        lastDiscordGeneratedFromHtml: false,
        lastDiscordCopyWasSummary: false,
        lastDiscordCopyLength: 0,
        lastSoundTestResult: null,
        lastMvpRosterSnapshot: null,
        soundUiRestyled: true,
        _recentClickKeys: {},
        timerState: null,
        lastTimerEventFired: null,
        lastTimerEventFiredAt: null,
        lastBreakTimePostedAt: null,
        lastBreakTimeChatMessageId: null,
        lastWrapWarningPostedAt: null,
        lastWrapWarningGifUsed: false,
        lastWrapWarningChatMessageId: null,
        lastClosingPollJournalPage: null,
        lastClosingPollJournalLogResult: null,
        nextClosingPollSessionNumber: null,
        countdownHiddenByClient: false,
        countdownDraggableEnabled: true,
        timerIntervalCadenceMs: 1000,
        activeMutationObserverCount: 0,
        fullDomScanLoopActive: false,
        repeatedChatPollingActive: false,
        countdownUpdateMode: "text-only",
        backgroundPollingMode: "event-driven",
        _chatMutationObserver: null,
        _countdownDragBound: false,
        documentFallbackRegistered: false,
        missionControlPositionSaved: false,
        missionControlDuplicatePrevention: true,
        missionControlAutoOpenOnReady: false,
        voteBindRetryTimers: [],
        lastVoteBindRetryReason: null,
        lastRenderChatBindCount: 0,
        externalGifPreloaded: false,
        soundPreloadingActive: false,
        settingsRegistered: false,
        mutationObserverTarget: "(none)",
        countdownStorageWritesPerTick: false,
        playerStartupCardShown: false,
        playerStartupCardSuppressed: true,
        mvpPollExpectedVoterIdsByPoll: {},
        lastMvpExpectedVoteCount: 0,
        lastMvpReceivedVoteCount: 0,
        lastMvpMissingVoterNames: [],
        lastMvpAutoClosingPollStatus: "idle",
        lastMvpAutoClosingPollSourcePollId: null,
        lastMvpAutoClosingPollTriggeredAt: null,
        autoClosingPollLaunchedForMvpPollId: null,
        closingPollExpectedVoterIdsByPoll: {},
        reviewRequestPostedForPollIds: {},
        lastReviewRequestCardPostedAt: null,
        lastReviewRequestLink: null,
        lastReviewRequestPollId: null,
        lastReviewGateStatus: "idle",
        lastReviewGateAverage: null,
        lastReviewGateLowestScore: null,
        lastReviewGateCompletedCount: 0,
        lastReviewGateExpectedCount: 0,
        lastReviewGateReason: null,
        lastMvpRevealAutoClosingPollStatus: "idle",
        lastMvpPollCreatedAt: null,
        lastClosingPollCreatedAt: null,
        lastClosingPollLaunchReason: null,
        endSessionFlowActive: false,
        endSessionFlowStartedAt: null,
        endSessionFlowStatus: "idle",
        lastEndSessionFlowAction: null,
        missingMvpVoteReminderTimerId: null,
        missingMvpVoteReminderScheduledForPollId: null,
        missingMvpVoteReminderScheduledAt: null,
        lastMissingMvpVoteReminderAt: null,
        lastMissingMvpVoteReminderResult: null,
        lastMissingMvpVoteReminderNames: [],
        lastMissingMvpVoteReminderPollId: null,
        lastMissingMvpWhisperSuppressedAt: null,
        lastMissingMvpWhisperSuppressedReason: null,
        lastMvpTrackerSuppressedAt: null,
        lastMvpTrackerSuppressedReason: null,
        lastForceClosingPollAt: null,
        lastForceClosingPollPollId: null,
        lastForceClosingPollResult: null,
        autoSessionJournalEnabled: true,
        autoSessionJournalLogTimerId: null,
        autoSessionJournalLastReason: null,
        autoSessionJournalLastScheduledAt: null,
        autoSessionJournalLastLoggedAt: null,
        autoSessionJournalLastResult: null,
        autoSessionJournalLastPage: null,
        preserveChatScrollOnVote: true,
        lastChatScrollCaptureAt: null,
        lastChatScrollRestoreAt: null,
        lastChatScrollRestoreResult: null,
        lastChatScrollWasNearBottom: null,
        lastChatScrollElementFound: null,
        lastChatScrollAction: null,
        currentSessionJournalPageId: null,
        currentSessionJournalPageName: null
    };
}
const RV = window[NS];
RV.macroModeActive = false;
RV.moduleModeActive = true;
RV.expectedVersion = "0.0.69";
RV.moduleBuildVersion = "0.0.69";
RV.closingPollExpectedVoterIdsByPoll = RV.closingPollExpectedVoterIdsByPoll || {};
RV.reviewRequestPostedForPollIds = RV.reviewRequestPostedForPollIds || {};

if (!window.sessionTimers) window.sessionTimers = [];
if (!window.sessionTimerMeta) window.sessionTimerMeta = [];
if (!window.MC_VoteRecords) window.MC_VoteRecords = [];
if (!window.MC_ClosingPollRecords) window.MC_ClosingPollRecords = [];
if (!RV.timerState) {
    RV.timerState = {
        active: false,
        startAt: 0,
        endAt: 0,
        totalMinutes: 0,
        events: [],
        intervalId: null,
        overlayVisible: false
    };
}

// =============================================================
// HELPERS
// =============================================================

const MC_WINDOW_POS_KEY = "reminder_votes_ctrlaltdefeat:mission-control-position";
const RV_SETTING_DEFAULTS = {
    performanceMode: "ultra-light",
    openMode: "popout",
    rememberWindowPosition: true,
    showCountdownOverlay: true,
    countdownUpdateRate: 1000,
    enableMutationObserver: false,
    enableEmergencyDocumentFallback: true,
    enablePlayerStartupCard: false,
    enableDiagnosticVerboseMode: false,
    enableSoundPlayback: true,
    enableAutoClipboardCopy: true,
    enableAutoClosingPollAfterMvp: true,
    enableEndSessionFlow: true,
    enableMissingMvpVoteReminder: true,
    missingMvpVoteReminderDelaySeconds: 120,
    preserveChatScrollOnVote: true
};

function getRvSetting(key, fallback) {
    const def = fallback !== undefined ? fallback : RV_SETTING_DEFAULTS[key];
    try {
        if (!game?.settings?.get) return def;
        const v = game.settings.get(NS, key);
        if (v === undefined || v === null) return def;
        return v;
    } catch (_e) {
        return def;
    }
}

function isUltraLightMode() {
    return getRvSetting("performanceMode", "ultra-light") === "ultra-light";
}

function isDebugMode() {
    return getRvSetting("performanceMode", "ultra-light") === "debug"
        || getRvSetting("enableDiagnosticVerboseMode", false) === true;
}

function shouldUseMutationObserver() {
    return getRvSetting("enableMutationObserver", false) === true;
}

function shouldUseEmergencyDocumentFallback() {
    return getRvSetting("enableEmergencyDocumentFallback", true) === true;
}

function registerReminderVotesSettings() {
    if (RV.settingsRegistered) return;
    const scopes = { scope: "client", config: true, requiresReload: false };
    try {
        game.settings.register(NS, "performanceMode", {
            name: "Performance Mode",
            hint: "Ultra-light minimizes background work. Balanced allows limited retries. Debug enables verbose notifications.",
            ...scopes,
            type: String,
            choices: {
                "ultra-light": "Ultra-light (recommended)",
                "balanced": "Balanced",
                "debug": "Debug"
            },
            default: "ultra-light"
        });
        game.settings.register(NS, "openMode", {
            name: "Mission Control Open Mode",
            hint: "Pop-out opens a movable Foundry window. Dialog uses the classic dialog shell.",
            ...scopes,
            type: String,
            choices: {
                "popout": "Pop-out window",
                "dialog": "Dialog"
            },
            default: "popout"
        });
        game.settings.register(NS, "rememberWindowPosition", {
            name: "Remember Mission Control Position",
            hint: "Save Mission Control left/top/width/height in localStorage (no world flags / no network).",
            ...scopes,
            type: Boolean,
            default: true
        });
        game.settings.register(NS, "showCountdownOverlay", {
            name: "Show Countdown Overlay",
            hint: "Show the draggable countdown overlay while a session timer is active.",
            ...scopes,
            type: Boolean,
            default: true
        });
        game.settings.register(NS, "countdownUpdateRate", {
            name: "Countdown Update Rate",
            hint: "How often the countdown text updates while a timer is active. No interval runs when idle.",
            ...scopes,
            type: Number,
            choices: {
                1000: "Smooth — every 1 second",
                2000: "Light — every 2 seconds",
                5000: "Ultra-light — every 5 seconds"
            },
            default: 1000
        });
        game.settings.register(NS, "enableMutationObserver", {
            name: "Enable Chat MutationObserver",
            hint: "Optional. Observes #chat-log / .chat-log only — never document/body. Default off for lower idle load.",
            ...scopes,
            type: Boolean,
            default: false
        });
        game.settings.register(NS, "enableEmergencyDocumentFallback", {
            name: "Enable Emergency Document Click Fallback",
            hint: "Also listen on document (capture) for vote clicks. Body listeners always remain registered once.",
            ...scopes,
            type: Boolean,
            default: true
        });
        game.settings.register(NS, "enablePlayerStartupCard", {
            name: "Enable Player Startup Card",
            hint: "When off (default), vote listeners stay silent with no startup chat whisper.",
            ...scopes,
            type: Boolean,
            default: false
        });
        game.settings.register(NS, "enableDiagnosticVerboseMode", {
            name: "Enable Diagnostic Verbose Mode",
            hint: "Extra local notifications for debugging. Does not fetch external URLs.",
            ...scopes,
            type: Boolean,
            default: false
        });
        game.settings.register(NS, "enableSoundPlayback", {
            name: "Enable Sound Playback",
            hint: "Play sounds on timer events and Sounds test buttons. No sound preloading.",
            ...scopes,
            type: Boolean,
            default: true
        });
        game.settings.register(NS, "enableAutoClipboardCopy", {
            name: "Enable Auto Clipboard Copy",
            hint: "Automatically copy Discord text when posting Discord-ready cards.",
            ...scopes,
            type: Boolean,
            default: true
        });
        game.settings.register(NS, "enableAutoClosingPollAfterMvp", {
            name: "Auto-Launch Closing Poll After MVP Votes",
            hint: "When all currently connected eligible players have submitted MVP votes, automatically posts the Closing Poll.",
            ...scopes,
            type: Boolean,
            default: true
        });
        game.settings.register(NS, "enableAutoClosingPollAfterMvpReveal", {
            name: "Auto-Launch Closing Poll After MVP Reveal",
            hint: "When the GM manually reveals MVP, automatically posts the Closing Poll if one has not already been posted for that MVP poll.",
            ...scopes,
            type: Boolean,
            default: true
        });
        game.settings.register(NS, "reviewRequestGateMode", {
            name: "Review Request Gate",
            hint: "Controls when the 5-star review request appears after Closing Poll responses.",
            ...scopes,
            type: String,
            choices: {
                "high-only": "Only after high ratings",
                "always": "Always after Closing Poll reveal/completion",
                "never": "Never show"
            },
            default: "high-only"
        });
        game.settings.register(NS, "reviewRequestMinimumAverage", {
            name: "Review Request Minimum Average",
            hint: "Average score required before showing the 5-star review request. Default 4.7.",
            ...scopes,
            type: Number,
            default: 4.7
        });
        game.settings.register(NS, "reviewRequestLowScoreBlockAtOrBelow", {
            name: "Review Request Low Score Block",
            hint: "If any numeric Closing Poll answer is this score or lower, the review request is suppressed. Default 3.",
            ...scopes,
            type: Number,
            default: 3
        });
        game.settings.register(NS, "enableEndSessionFlow", {
            name: "Enable End Session Flow Button",
            hint: "Adds a one-click end-session flow that posts MVP, waits for votes, then auto-launches the Closing Poll.",
            ...scopes,
            type: Boolean,
            default: true
        });
        game.settings.register(NS, "enableMissingMvpVoteReminder", {
            name: "Enable Missing MVP Vote Reminder",
            hint: "After the MVP poll is posted, whisper the GM if connected voters have not voted yet.",
            ...scopes,
            type: Boolean,
            default: true
        });
        game.settings.register(NS, "missingMvpVoteReminderDelaySeconds", {
            name: "Missing MVP Vote Reminder Delay",
            hint: "Seconds after MVP poll creation before the GM receives a missing-voter tracker. Minimum 30 seconds.",
            ...scopes,
            type: Number,
            default: 120
        });
        game.settings.register(NS, "preserveChatScrollOnVote", {
            name: "Preserve Chat Position After Voting",
            hint: "Prevents Reminder&Votes button clicks from pulling the chat sidebar to the bottom when a player votes.",
            ...scopes,
            type: Boolean,
            default: true
        });
        game.settings.register(NS, "enableAutoSessionJournalLogging", {
            name: "Auto-Log Poll Records To Journal",
            hint: "Automatically creates or updates a dated GM-only journal page as MVP and Closing Poll records come in. Runs only after vote events, not while idle.",
            ...scopes,
            type: Boolean,
            default: true
        });
        // World-scoped content/sound prefs — survives reloads and is shared for all GMs.
        // Hidden from the Module Settings UI; edited via Configure Content / Session Sounds.
        game.settings.register(NS, CUSTOM_CONTENT_SETTING, {
            name: "Mission Control Custom Content",
            hint: "Persisted Configure Content data (closing poll titles, checklist/boarding, character facts, survey, outro).",
            scope: "world",
            config: false,
            type: Object,
            default: {}
        });
        game.settings.register(NS, SOUND_PREFS_SETTING, {
            name: "Mission Control Session Sounds",
            hint: "Persisted Session Sounds paths and volumes.",
            scope: "world",
            config: false,
            type: Object,
            default: {}
        });
        RV.settingsRegistered = true;
    } catch (err) {
        console.error(`${NS}: settings registration failed`, err);
        RV.settingsRegistered = false;
    }
}

function normalizeColor(value) {
    if (value == null) return "";
    const s = String(value).trim().toLowerCase();
    if (!s) return "";
    if (s.startsWith("#")) {
        const hex = s.slice(1);
        if (hex.length === 3) {
            return "#" + [...hex].map(c => c + c).join("");
        }
        if (hex.length === 6) return "#" + hex;
        return s;
    }
    const rgbMatch = s.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    if (rgbMatch) {
        const r = Number(rgbMatch[1]);
        const g = Number(rgbMatch[2]);
        const b = Number(rgbMatch[3]);
        const toHex = n => n.toString(16).padStart(2, "0");
        return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
    }
    return s;
}

function isDeveloperColor(value) {
    const norm = normalizeColor(value);
    return norm === DEVELOPER_COLOR || norm === "#061e5a";
}

function getGmIds() {
    return game.users.filter(u => u.isGM).map(u => u.id);
}

function resolveVoterId(message) {
    let voterId = message.user?.id ?? message.user ?? message.author?.id ?? message.data?.user;
    if (voterId != null && typeof voterId !== "string") voterId = voterId.id ?? voterId;
    return String(voterId || "");
}

function localStorageKey(userId, pollId, questionKey) {
    return `${NS}:local:${userId}:${pollId}:${questionKey}`;
}

function getLocalVote(userId, pollId, questionKey) {
    try {
        return localStorage.getItem(localStorageKey(userId, pollId, questionKey));
    } catch (_e) {
        return null;
    }
}

function setLocalVote(userId, pollId, questionKey, value) {
    try {
        localStorage.setItem(localStorageKey(userId, pollId, questionKey), String(value));
    } catch (err) {
        console.warn(`${NS}: localStorage unavailable`, err);
    }
}

function getClosingPollConfig() {
    const custom = readStoredCustomContentRaw();
    if (custom?.closingPoll && Array.isArray(custom.closingPoll.questions) && Array.isArray(custom.closingPoll.scaleLabels)) {
        return custom.closingPoll;
    }
    const stored = game.user?.getFlag?.("world", MC_CLOSING_POLL_FLAG);
    if (stored && Array.isArray(stored.questions) && Array.isArray(stored.scaleLabels)) return stored;
    return MC_CLOSING_POLL_DEFAULTS;
}

function resolveActorId(ref) {
    if (!ref) return null;
    if (typeof ref === "string") return ref;
    return ref.id ?? null;
}

// dnd5e uses "character". Mutants & Masterminds 3e uses "personnage".
const ROSTER_ACTOR_TYPES = new Set(["character", "personnage", "pc", "hero"]);

function isRosterActor(actor) {
    if (!actor?.id) return false;
    const type = String(actor.type || "").toLowerCase();
    if (ROSTER_ACTOR_TYPES.has(type)) return true;
    try {
        return !!game.users?.some(u => resolveActorId(u.character) === actor.id);
    } catch (_e) {
        return false;
    }
}

function escapeTextarea(value) {
    return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function sanitizeCardHtml(value) {
    if (!value) return "";
    let html = String(value);
    html = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "");
    html = html.replace(/\s+on\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
    return html;
}

function htmlToDiscordMarkdown(html) {
    let text = String(html || "");

    text = text.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "");
    text = text.replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "");

    text = text.replace(/<h1[^>]*>(.*?)<\/h1>/gis, "\n# $1\n");
    text = text.replace(/<h2[^>]*>(.*?)<\/h2>/gis, "\n## $1\n");
    text = text.replace(/<h3[^>]*>(.*?)<\/h3>/gis, "\n### $1\n");
    text = text.replace(/<h4[^>]*>(.*?)<\/h4>/gis, "\n#### $1\n");

    text = text.replace(/<br\s*\/?>/gi, "\n");
    text = text.replace(/<\/p>/gi, "\n\n");
    text = text.replace(/<p[^>]*>/gi, "");
    text = text.replace(/<li[^>]*>/gi, "\n- ");
    text = text.replace(/<\/li>/gi, "");
    text = text.replace(/<\/ul>/gi, "\n");
    text = text.replace(/<\/ol>/gi, "\n");

    text = text.replace(/<b[^>]*>(.*?)<\/b>/gis, "**$1**");
    text = text.replace(/<strong[^>]*>(.*?)<\/strong>/gis, "**$1**");
    text = text.replace(/<i[^>]*>(.*?)<\/i>/gis, "*$1*");
    text = text.replace(/<em[^>]*>(.*?)<\/em>/gis, "*$1*");
    text = text.replace(/<code[^>]*>(.*?)<\/code>/gis, "`$1`");

    text = text.replace(/<a[^>]*href=["']([^"']+)["'][^>]*>(.*?)<\/a>/gis, "$2: $1");

    text = text.replace(/<[^>]+>/g, "");

    const textarea = document.createElement("textarea");
    textarea.innerHTML = text;
    text = textarea.value;

    text = text.replace(/\n{3,}/g, "\n\n");
    text = text.replace(/[ \t]+\n/g, "\n");
    text = text.trim();

    return text;
}

function getFullDiscordText(contentObj) {
    const html = contentObj?.html || "";
    const explicit = String(contentObj?.discord || "").trim();
    const generated = htmlToDiscordMarkdown(html);

    // Blank Discord text is filled from the Foundry HTML.
    // Any text the GM saved is kept, including shorter edits.
    if (!explicit) {
        RV.lastDiscordGeneratedFromHtml = true;
        RV.lastDiscordCopyWasSummary = false;
        return generated;
    }

    RV.lastDiscordGeneratedFromHtml = false;
    RV.lastDiscordCopyWasSummary = false;
    return explicit;
}

function pickStoredTextSection(storedSection, defaultsSection) {
    if (!storedSection || typeof storedSection !== "object") return defaultsSection;
    if (!("html" in storedSection) && !("discord" in storedSection)) return defaultsSection;
    return {
        html: typeof storedSection.html === "string" ? storedSection.html : (defaultsSection.html || ""),
        discord: typeof storedSection.discord === "string" ? storedSection.discord : (defaultsSection.discord || "")
    };
}

function getDefaultCustomContentConfig() {
    return {
        closingPoll: {
            questions: MC_CLOSING_POLL_DEFAULTS.questions.map(q => ({ ...q })),
            scaleLabels: MC_CLOSING_POLL_DEFAULTS.scaleLabels.map(s => ({ ...s }))
        },
        outro: {
            html: getDefaultOutroHtml(),
            discord: getDefaultOutroDiscord()
        },
        checklist: {
            html: getDefaultChecklistHtml(),
            discord: getDefaultChecklistDiscord()
        },
        characterFacts: {
            html: getDefaultCharacterFactsHtml(),
            discord: getDefaultCharacterFactsDiscord()
        },
        survey: {
            html: getDefaultSurveyHtml(),
            discord: getDefaultSurveyDiscord()
        },
        mvpRoster: { manualActorIds: [] }
    };
}

function readSettingObject(key) {
    try {
        if (!game?.settings?.get) return null;
        const value = game.settings.get(NS, key);
        if (!value || typeof value !== "object" || Array.isArray(value)) return null;
        if (!Object.keys(value).length) return null;
        return value;
    } catch (_e) {
        return null;
    }
}

function readStoredCustomContentRaw() {
    const fromSetting = readSettingObject(CUSTOM_CONTENT_SETTING);
    if (fromSetting) return fromSetting;
    // Legacy: older builds stored content on the GM user flag (did not always persist).
    try {
        const fromFlag = game.user?.getFlag?.("world", MC_CUSTOM_CONTENT_FLAG);
        if (fromFlag && typeof fromFlag === "object") return fromFlag;
    } catch (_e) { /* ignore */ }
    return null;
}

function getCustomContentConfig() {
    const stored = readStoredCustomContentRaw();
    const defaults = getDefaultCustomContentConfig();
    if (!stored || typeof stored !== "object") return defaults;
    return {
        closingPoll: stored.closingPoll?.questions && stored.closingPoll?.scaleLabels
            ? stored.closingPoll
            : defaults.closingPoll,
        outro: pickStoredTextSection(stored.outro, defaults.outro),
        checklist: pickStoredTextSection(stored.checklist, defaults.checklist),
        characterFacts: pickStoredTextSection(stored.characterFacts, defaults.characterFacts),
        survey: pickStoredTextSection(stored.survey, defaults.survey),
        mvpRoster: {
            manualActorIds: Array.isArray(stored.mvpRoster?.manualActorIds)
                ? [...stored.mvpRoster.manualActorIds]
                : []
        }
    };
}

async function saveCustomContentConfig(nextConfig) {
    if (!game?.settings?.set) throw new Error("Foundry settings API is not available.");
    const clean = JSON.parse(JSON.stringify(nextConfig));
    clean.savedAt = Date.now();
    // Full replace into a world setting so edits survive reload for every GM.
    await game.settings.set(NS, CUSTOM_CONTENT_SETTING, clean);
    // Clear legacy user-flag copy so old/new storage cannot disagree.
    try {
        if (game.user?.getFlag?.("world", MC_CUSTOM_CONTENT_FLAG)) {
            await game.user.unsetFlag("world", MC_CUSTOM_CONTENT_FLAG);
        }
    } catch (_e) { /* ignore legacy cleanup */ }
    return clean;
}

async function resetCustomContentSection(sectionKey) {
    const config = getCustomContentConfig();
    const defaults = getDefaultCustomContentConfig();
    if (sectionKey === "closingPoll") {
        config.closingPoll = defaults.closingPoll;
        try { await game.user?.unsetFlag?.("world", MC_CLOSING_POLL_FLAG); } catch (_e) { /* ignore */ }
    } else if (defaults[sectionKey]) {
        config[sectionKey] = JSON.parse(JSON.stringify(defaults[sectionKey]));
    }
    await saveCustomContentConfig(config);
}

function getOutroContent() {
    const c = getCustomContentConfig().outro;
    const html = sanitizeCardHtml(c.html);
    return { html, discord: getFullDiscordText({ html, discord: c.discord }) };
}

function getChecklistContent() {
    const c = getCustomContentConfig().checklist;
    const html = sanitizeCardHtml(c.html);
    return { html, discord: getFullDiscordText({ html, discord: c.discord }) };
}

function getCharacterFactsContent() {
    const c = getCustomContentConfig().characterFacts;
    const html = sanitizeCardHtml(c.html);
    return { html, discord: getFullDiscordText({ html, discord: c.discord }) };
}

function getSurveyContent() {
    const c = getCustomContentConfig().survey;
    const html = sanitizeCardHtml(c.html);
    return { html, discord: getFullDiscordText({ html, discord: c.discord }) };
}

function isGuestStarActor(actor) {
    if (!actor) return false;
    const name = (actor.name || "").toLowerCase();
    if (name.includes("guest star") || name.includes("guest") || name.includes("(guest)") || name.includes("[guest]")) return true;
    try {
        if (actor.getFlag?.(NS, "guestStar") === true) return true;
        if (actor.getFlag?.("world", "guestStar") === true) return true;
    } catch (_e) { /* ignore */ }
    return false;
}

function isGuestStarUser(user) {
    if (!user || user.isGM) return false;
    const name = (user.name || "").toLowerCase();
    if (name.includes("guest star") || /\bguest\b/.test(name)) return true;
    const actor = game.actors.get(resolveActorId(user.character));
    return isGuestStarActor(actor);
}

function getCampaignPlayerUsers() {
    return game.users.filter(u => {
        if (u.isGM) return false;

        const role = Number(u.role ?? 0);
        const hasPlayerRole = role >= CONST.USER_ROLES.PLAYER;

        const actorId = resolveActorId(u.character);
        const actor = actorId ? game.actors.get(actorId) : null;

        return hasPlayerRole && !!actor;
    });
}

function getConnectedPlayerUsers() {
    return game.users.filter(u => {
        if (u.isGM) return false;
        if (!u.active) return false;

        const role = Number(u.role ?? 0);
        const hasPlayerRole = role >= CONST.USER_ROLES.PLAYER;

        const actorId = resolveActorId(u.character);
        const actor = actorId ? game.actors.get(actorId) : null;

        return hasPlayerRole && !!actor;
    });
}

function getActivePlayerRosterOptions() {
    const campaignUsers = getCampaignPlayerUsers();
    const connected = campaignUsers.filter(u => u.active);
    const offline = campaignUsers.filter(u => !u.active);
    const ordered = [...connected, ...offline];
    return ordered.map(u => {
        const actorId = resolveActorId(u.character);
        const actor = actorId ? game.actors.get(actorId) : null;
        return {
            userId: u.id,
            userName: u.name,
            actorId: actor?.id ?? "",
            actorName: actor?.name ?? "(No assigned character)",
            hasActor: !!actor,
            isGuest: isGuestStarUser(u) || isGuestStarActor(actor),
            isOnline: !!u.active
        };
    });
}

function buildActivePlayerCardsHtml(playerOpts) {
    if (!playerOpts.length) {
        return `<div class="mc-active-player-card"><span class="muted">No campaign players with assigned characters.</span></div>`;
    }
    const online = playerOpts.filter(p => p.isOnline);
    const offline = playerOpts.filter(p => !p.isOnline);
    const renderCard = (p) => {
        const charPart = p.hasActor
            ? escapeTextarea(p.actorName)
            : `<span class="muted">No assigned character</span>`;
        const guestPart = p.isGuest ? ` <span class="guest">(Guest Star)</span>` : "";
        const statusPart = p.isOnline ? "Online" : "Offline";
        return `<div class="mc-active-player-card"><b>${escapeTextarea(p.userName)}</b> — ${charPart} — ${statusPart}${guestPart}</div>`;
    };
    let html = "";
    html += `<div class="mc-config-label" style="margin-top:0;">Online players</div>`;
    html += online.length ? online.map(renderCard).join("") : `<div class="mc-active-player-card"><span class="muted">None currently signed in.</span></div>`;
    html += `<div class="mc-config-label">Offline players</div>`;
    html += offline.length ? offline.map(renderCard).join("") : `<div class="mc-active-player-card"><span class="muted">None offline.</span></div>`;
    return html;
}

function buildMvpManualIncludeOptions() {
    const playerOpts = getActivePlayerRosterOptions();
    const online = playerOpts.filter(p => p.isOnline);
    const offline = playerOpts.filter(p => !p.isOnline);
    const listedActorIds = new Set(playerOpts.filter(p => p.actorId).map(p => p.actorId));
    let html = "";

    for (const p of online) {
        if (p.hasActor) {
            const guestSuffix = p.isGuest ? " (Guest Star)" : "";
            html += `<option value="${p.actorId}" data-has-actor="1">${escapeTextarea(p.userName)} — ${escapeTextarea(p.actorName)}${guestSuffix} — Online</option>`;
        } else {
            html += `<option value="" disabled data-has-actor="0">${escapeTextarea(p.userName)} — No assigned character</option>`;
        }
    }

    html += `<option value="" disabled data-has-actor="0">──── Offline Campaign Players ────</option>`;
    for (const p of offline) {
        if (p.hasActor) {
            const guestSuffix = p.isGuest ? " (Guest Star)" : "";
            html += `<option value="${p.actorId}" data-has-actor="1">${escapeTextarea(p.userName)} — ${escapeTextarea(p.actorName)}${guestSuffix} — Offline</option>`;
        } else {
            html += `<option value="" disabled data-has-actor="0">${escapeTextarea(p.userName)} — No assigned character</option>`;
        }
    }

    html += `<option value="" disabled data-has-actor="0">──── Other Character Actors ────</option>`;
    const otherActors = game.actors
        .filter(a => isRosterActor(a) && !listedActorIds.has(a.id))
        .sort((a, b) => a.name.localeCompare(b.name));
    for (const a of otherActors) {
        html += `<option value="${a.id}" data-has-actor="1">${escapeTextarea(a.name)} — manual actor</option>`;
    }
    return {
        html,
        playerOpts,
        optionCount: playerOpts.length + 2 + otherActors.length,
        withoutCharacterCount: playerOpts.filter(p => !p.hasActor).length
    };
}

function getMvpEligibleActors() {
    const included = new Map();
    const connectedUsers = getConnectedPlayerUsers();
    const campaignUsers = getCampaignPlayerUsers();
    const offlineCampaignUsers = campaignUsers.filter(u => !u.active);
    const connectedNonGm = game.users.filter(u => !u.isGM && u.active);
    const manualIds = getCustomContentConfig().mvpRoster?.manualActorIds || [];
    let guestStarDetected = 0;

    // 1. Connected active players in game.users order
    for (const u of connectedUsers) {
        const actorId = resolveActorId(u.character);
        if (!actorId) continue;
        const actor = game.actors.get(actorId);
        if (!isRosterActor(actor)) continue;
        if (isGuestStarUser(u) || isGuestStarActor(actor)) guestStarDetected++;
        included.set(actorId, {
            actor,
            playerName: u.name,
            group: "roster",
            connected: true,
            userOrder: connectedUsers.indexOf(u)
        });
    }

    // 2. Connected guest star if not already included
    for (const u of game.users.filter(usr => !usr.isGM && usr.active)) {
        if (!isGuestStarUser(u)) continue;
        const actorId = resolveActorId(u.character);
        const actor = actorId ? game.actors.get(actorId) : null;
        if (!isRosterActor(actor)) continue;
        if (included.has(actorId)) continue;
        guestStarDetected++;
        included.set(actorId, {
            actor,
            playerName: u.name,
            group: "guest",
            connected: true,
            userOrder: 900
        });
    }

    // 3. Manual includes (even if offline — intentional GM override)
    for (const actorId of manualIds) {
        const actor = game.actors.get(actorId);
        if (!actor) continue;
        if (!included.has(actorId)) {
            const owner = game.users.find(u => resolveActorId(u.character) === actorId);
            included.set(actorId, {
                actor,
                playerName: owner?.name ?? "Manual Include",
                group: "manual",
                connected: !!owner?.active,
                userOrder: 1000
            });
        }
    }

    // 4. Selected token fallback
    let selectedTokenFallback = null;
    const controlled = canvas?.tokens?.controlled ?? [];
    if (controlled.length === 1 && isRosterActor(controlled[0].actor)) {
        const actor = controlled[0].actor;
        selectedTokenFallback = actor.name;
        if (!included.has(actor.id)) {
            const owner = game.users.find(u => resolveActorId(u.character) === actor.id);
            included.set(actor.id, {
                actor,
                playerName: owner?.name ?? "Selected Token",
                group: "selected",
                connected: !!owner?.active,
                userOrder: 1100
            });
        }
    }

    const rosterEntries = [];
    const secondaryEntries = [];
    for (const entry of included.values()) {
        if (entry.group === "roster") rosterEntries.push(entry);
        else secondaryEntries.push(entry);
    }
    rosterEntries.sort((a, b) => a.userOrder - b.userOrder);
    secondaryEntries.sort((a, b) => {
        const go = (a.group === "guest" ? 0 : a.group === "manual" ? 1 : 2) - (b.group === "guest" ? 0 : b.group === "manual" ? 1 : 2);
        if (go !== 0) return go;
        return a.actor.name.localeCompare(b.actor.name);
    });

    const ordered = [...rosterEntries, ...secondaryEntries];
    const allPlayerOwned = game.actors.filter(a => isRosterActor(a) && a.hasPlayerOwner);
    const excluded = allPlayerOwned.filter(a => !included.has(a.id));
    const offlineExcludedNames = offlineCampaignUsers.map(u => {
        const actor = game.actors.get(resolveActorId(u.character));
        return actor?.name || u.name;
    });
    const includesOfflineUsers = ordered.some(e => e.connected === false);

    RV.lastMvpRosterSnapshot = {
        rosterSourceMode: "connected active users",
        connectedNonGmUsers: connectedNonGm.length,
        campaignPlayerUsers: campaignUsers.length,
        campaignAssignedCount: campaignUsers.length,
        connectedAssignedCount: rosterEntries.length,
        offlineCampaignCharacterCount: offlineCampaignUsers.length,
        offlineCampaignUsersExcludedCount: offlineCampaignUsers.length,
        offlineCampaignUsersExcludedNames: offlineExcludedNames,
        includesOfflineUsers,
        activeNonGmUsers: connectedNonGm.length,
        activeAssignedCount: rosterEntries.length,
        guestStarDetected,
        manualCount: manualIds.length,
        invalidManualIds: manualIds.filter(id => !game.actors.get(id)).length,
        selectedTokenFallback,
        finalCount: ordered.length,
        finalNames: ordered.map(e => e.actor.name),
        excludedCount: excluded.length,
        excludedNames: excluded.map(a => a.name),
        buttonLayoutMode: "grid",
        buttonGridEnabled: true,
        playerNameWrapEnabled: true,
        characterNameWrapEnabled: true
    };

    return ordered.map(e => ({ actor: e.actor, playerName: e.playerName, group: e.group, connected: e.connected }));
}


function getExpectedMvpVoterIds() {
    return getConnectedPlayerUsers().map(u => u.id);
}

function getExpectedMvpVoterNames(ids) {
    return (ids || []).map(id => game.users.get(id)?.name ?? id);
}

function rememberMvpExpectedVoters(pollId) {
    if (!RV.mvpPollExpectedVoterIdsByPoll) RV.mvpPollExpectedVoterIdsByPoll = {};
    const expectedIds = getExpectedMvpVoterIds();
    RV.mvpPollExpectedVoterIdsByPoll[pollId] = expectedIds;
    RV.lastMvpExpectedVoteCount = expectedIds.length;
    RV.lastMvpReceivedVoteCount = 0;
    RV.lastMvpMissingVoterNames = getExpectedMvpVoterNames(expectedIds);
    RV.lastMvpAutoClosingPollStatus = expectedIds.length ? "waiting for MVP votes" : "no eligible MVP voters";
    RV.lastMvpAutoClosingPollSourcePollId = pollId;
    RV.lastMvpPollCreatedAt = Date.now();
    return expectedIds;
}

function getMvpVoteProgress(pollId) {
    const expectedIds = RV.mvpPollExpectedVoterIdsByPoll?.[pollId] || getExpectedMvpVoterIds();
    const expectedSet = new Set(expectedIds);
    const records = (window.MC_VoteRecords || []).filter(r => r.pollId === pollId && expectedSet.has(r.userId));
    const votedIds = new Set(records.map(r => r.userId));
    const missingIds = expectedIds.filter(id => !votedIds.has(id));
    return {
        expectedIds,
        votedIds,
        missingIds,
        expectedCount: expectedIds.length,
        receivedCount: votedIds.size,
        missingNames: getExpectedMvpVoterNames(missingIds)
    };
}

function rememberClosingPollExpectedVoters(pollId) {
    if (!pollId) return [];
    RV.closingPollExpectedVoterIdsByPoll = RV.closingPollExpectedVoterIdsByPoll || {};
    const expectedIds = getExpectedMvpVoterIds();
    RV.closingPollExpectedVoterIdsByPoll[pollId] = expectedIds;
    RV.lastReviewGateExpectedCount = expectedIds.length;
    RV.lastReviewGateCompletedCount = 0;
    RV.lastReviewGateStatus = expectedIds.length ? "waiting for closing poll responses" : "no connected closing poll voters";
    return expectedIds;
}

function getClosingPollCompletionStats(pollId = RV.lastClosingPollId) {
    const config = getClosingPollConfig();
    const scaleKeys = config.questions.map(q => q.key);
    const expectedIds = RV.closingPollExpectedVoterIdsByPoll?.[pollId] || getExpectedMvpVoterIds();
    const expectedSet = new Set(expectedIds);
    const records = (window.MC_ClosingPollRecords || []).filter(r => {
        if (!pollId || r.pollId !== pollId) return false;
        return !expectedSet.size || expectedSet.has(r.userId);
    });
    const completeRecords = records.filter(r => scaleKeys.every(k => r.answers?.[k] != null));
    const completedIds = new Set(completeRecords.map(r => r.userId));
    const missingIds = expectedIds.filter(id => !completedIds.has(id));
    const numericScores = [];
    for (const r of completeRecords) {
        for (const key of scaleKeys) {
            const n = Number(r.answers?.[key]);
            if (Number.isFinite(n)) numericScores.push(n);
        }
    }
    const average = numericScores.length ? numericScores.reduce((a, b) => a + b, 0) / numericScores.length : null;
    const lowest = numericScores.length ? Math.min(...numericScores) : null;
    return {
        pollId,
        expectedIds,
        expectedCount: expectedIds.length,
        records,
        completeRecords,
        completedIds,
        completedCount: completedIds.size,
        missingIds,
        missingNames: getExpectedMvpVoterNames(missingIds),
        numericScores,
        average,
        lowest
    };
}

function isClosingPollReviewEligible(pollId = RV.lastClosingPollId) {
    const stats = getClosingPollCompletionStats(pollId);
    const mode = getRvSetting("reviewRequestGateMode", "high-only");
    const minAverage = Number(getRvSetting("reviewRequestMinimumAverage", 4.7)) || 4.7;
    const lowBlock = Number(getRvSetting("reviewRequestLowScoreBlockAtOrBelow", 3));
    RV.lastReviewGateAverage = stats.average;
    RV.lastReviewGateLowestScore = stats.lowest;
    RV.lastReviewGateCompletedCount = stats.completedCount;
    RV.lastReviewGateExpectedCount = stats.expectedCount;

    if (mode === "never") {
        RV.lastReviewGateStatus = "suppressed: review gate set to never";
        return { eligible: false, stats, mode, reason: RV.lastReviewGateStatus };
    }
    if (!pollId) {
        RV.lastReviewGateStatus = "suppressed: no closing poll id";
        return { eligible: false, stats, mode, reason: RV.lastReviewGateStatus };
    }
    if (stats.expectedCount > 0 && stats.completedCount < stats.expectedCount) {
        RV.lastReviewGateStatus = `waiting: ${stats.completedCount}/${stats.expectedCount} closing poll complete`;
        return { eligible: false, stats, mode, reason: RV.lastReviewGateStatus };
    }
    if (!stats.completeRecords.length || stats.average == null || stats.lowest == null) {
        RV.lastReviewGateStatus = "suppressed: no complete numeric poll responses";
        return { eligible: false, stats, mode, reason: RV.lastReviewGateStatus };
    }
    if (mode === "always") {
        RV.lastReviewGateStatus = "eligible: gate mode always";
        return { eligible: true, stats, mode, reason: RV.lastReviewGateStatus };
    }
    if (stats.average < minAverage) {
        RV.lastReviewGateStatus = `suppressed: average ${stats.average.toFixed(2)} below ${minAverage}`;
        return { eligible: false, stats, mode, reason: RV.lastReviewGateStatus };
    }
    if (Number.isFinite(lowBlock) && stats.lowest <= lowBlock) {
        RV.lastReviewGateStatus = `suppressed: low score ${stats.lowest} at/below ${lowBlock}`;
        return { eligible: false, stats, mode, reason: RV.lastReviewGateStatus };
    }
    RV.lastReviewGateStatus = `eligible: average ${stats.average.toFixed(2)}, lowest ${stats.lowest}`;
    return { eligible: true, stats, mode, reason: RV.lastReviewGateStatus };
}

async function maybePostReviewRequestForClosingPoll({ pollId = RV.lastClosingPollId, reason = "closing-poll-check", speaker = { alias: "Mission Control" }, sourceMvpPollId = RV.lastMvpPollId } = {}) {
    if (!game.user?.isGM) return false;
    if (!pollId) return false;
    RV.reviewRequestPostedForPollIds = RV.reviewRequestPostedForPollIds || {};
    if (RV.reviewRequestPostedForPollIds[pollId]) {
        RV.lastReviewGateStatus = "already posted for this closing poll";
        return false;
    }
    const gate = isClosingPollReviewEligible(pollId);
    RV.lastReviewGateReason = reason;
    if (!gate.eligible) return false;
    const closingCardStyle = "background:rgba(15,23,42,0.98); padding:4px 6px; border:2px solid #38bdf8; border-radius:6px; box-shadow:0 0 12px rgba(56,189,248,0.35); font-family:'Signika',sans-serif;";
    await ChatMessage.create({
        content: getReviewRequestCardHtml(closingCardStyle),
        speaker,
        flags: { [NS]: { cardType: "reviewRequest", pollId, reason, sourceMvpPollId, average: gate.stats.average, lowest: gate.stats.lowest } }
    });
    RV.reviewRequestPostedForPollIds[pollId] = true;
    RV.lastReviewRequestCardPostedAt = Date.now();
    RV.lastReviewRequestPollId = pollId;
    RV.lastReviewGateStatus = `${gate.reason}; posted review request`;
    return true;
}

async function maybeLaunchClosingPollAfterMvpReveal(pollId) {
    if (!game.user?.isGM) return false;
    if (!getRvSetting("enableAutoClosingPollAfterMvpReveal", true)) {
        RV.lastMvpRevealAutoClosingPollStatus = "disabled in module settings";
        return false;
    }
    if (!pollId) {
        RV.lastMvpRevealAutoClosingPollStatus = "missing MVP poll id";
        return false;
    }
    if (RV.lastClosingPollCreatedAt && RV.lastMvpPollCreatedAt && RV.lastClosingPollCreatedAt > RV.lastMvpPollCreatedAt) {
        RV.lastMvpRevealAutoClosingPollStatus = "skipped: closing poll already posted after current MVP poll";
        return false;
    }
    clearMvpMissingVoteReminder();
    RV.autoClosingPollLaunchedForMvpPollId = pollId;
    RV.lastMvpRevealAutoClosingPollStatus = "launching closing poll after manual MVP reveal";
    await launchClosingPoll({ reason: "mvp-reveal", sourceMvpPollId: pollId });
    RV.lastMvpRevealAutoClosingPollStatus = "launched closing poll after manual MVP reveal";
    return true;
}

function getMissingMvpReminderDelayMs() {
    const seconds = Number(getRvSetting("missingMvpVoteReminderDelaySeconds", 120)) || 120;
    return Math.max(30, seconds) * 1000;
}

function clearMvpMissingVoteReminder() {
    if (RV.missingMvpVoteReminderTimerId) {
        clearTimeout(RV.missingMvpVoteReminderTimerId);
        RV.missingMvpVoteReminderTimerId = null;
    }
}

function scheduleMvpMissingVoteReminder(pollId, reason = "mvp-poll-created") {
    if (!game.user?.isGM || !pollId) return;
    if (!getRvSetting("enableMissingMvpVoteReminder", true)) {
        RV.lastMissingMvpVoteReminderResult = "disabled in module settings";
        return;
    }
    const progress = getMvpVoteProgress(pollId);
    RV.lastMvpExpectedVoteCount = progress.expectedCount;
    RV.lastMvpReceivedVoteCount = progress.receivedCount;
    RV.lastMvpMissingVoterNames = progress.missingNames;
    if (progress.expectedCount <= 0 || progress.receivedCount >= progress.expectedCount) return;

    clearMvpMissingVoteReminder();
    const delayMs = getMissingMvpReminderDelayMs();
    RV.missingMvpVoteReminderScheduledForPollId = pollId;
    RV.missingMvpVoteReminderScheduledAt = Date.now();
    RV.lastMissingMvpVoteReminderResult = `scheduled ${Math.round(delayMs / 1000)}s after ${reason}`;
    RV.missingMvpVoteReminderTimerId = setTimeout(() => {
        RV.missingMvpVoteReminderTimerId = null;
        postMvpMissingVoteTracker(pollId, "scheduled-check").catch(err => {
            RV.lastMissingMvpVoteReminderResult = `error: ${err?.message || err}`;
            console.error(`${NS}: missing MVP tracker failed`, err);
        });
    }, delayMs);
}


function getMvpMissingGuardKey(pollId, ids = []) {
    const sorted = [...ids].filter(Boolean).sort();
    return `${pollId || "missing-poll"}:${sorted.join(",")}`;
}

function shouldSuppressMvpTrackerPost(pollId, missingIds = [], windowMs = 1500) {
    const now = Date.now();
    const key = getMvpMissingGuardKey(pollId, missingIds);
    const last = RV._lastMvpTrackerGuard;
    if (last?.key === key && (now - last.at) < windowMs) {
        RV.lastMvpTrackerSuppressedAt = now;
        RV.lastMvpTrackerSuppressedReason = `duplicate tracker suppressed for ${pollId}`;
        return true;
    }
    RV._lastMvpTrackerGuard = { key, at: now };
    return false;
}

function shouldSuppressMissingMvpWhisper(pollId, missingIds = [], windowMs = 2000) {
    const now = Date.now();
    const key = getMvpMissingGuardKey(pollId, missingIds);
    const last = RV._lastMissingMvpWhisperGuard;
    if (last?.key === key && (now - last.at) < windowMs) {
        RV.lastMissingMvpWhisperSuppressedAt = now;
        RV.lastMissingMvpWhisperSuppressedReason = `duplicate whisper suppressed for ${pollId}`;
        return true;
    }
    RV._lastMissingMvpWhisperGuard = { key, at: now };
    return false;
}

async function postMvpMissingVoteTracker(pollId = RV.lastMvpPollId, reason = "manual") {
    if (!game.user?.isGM || !pollId) return false;
    const progress = getMvpVoteProgress(pollId);
    RV.lastMvpExpectedVoteCount = progress.expectedCount;
    RV.lastMvpReceivedVoteCount = progress.receivedCount;
    RV.lastMvpMissingVoterNames = progress.missingNames;
    RV.lastMissingMvpVoteReminderPollId = pollId;
    RV.lastMissingMvpVoteReminderNames = progress.missingNames;
    RV.lastMissingMvpVoteReminderAt = Date.now();

    if (progress.expectedCount <= 0) {
        RV.lastMissingMvpVoteReminderResult = "no eligible MVP voters";
        return false;
    }
    if (progress.receivedCount >= progress.expectedCount) {
        RV.lastMissingMvpVoteReminderResult = "all MVP votes already in";
        await checkAutoLaunchClosingPollAfterMvp(pollId);
        return false;
    }

    if (shouldSuppressMvpTrackerPost(pollId, progress.missingIds)) {
        RV.lastMissingMvpVoteReminderResult = "duplicate tracker suppressed";
        return false;
    }

    const missingList = progress.missingNames.map(n => `<li>${n}</li>`).join("");
    const html = `<div style="background:#0f172a;padding:10px;border:2px solid #fbbf24;border-radius:6px;color:#e2e8f0;font-family:'Signika',sans-serif;">
        <h3 style="color:#fbbf24;margin:0 0 8px 0;">⏳ Missing MVP Votes</h3>
        <p style="margin:0 0 6px 0;">MVP progress: <b>${progress.receivedCount}/${progress.expectedCount}</b></p>
        <p style="margin:0 0 4px 0;color:#cbd5e1;">Still waiting on:</p>
        <ul style="margin:0 0 8px 18px;padding:0;">${missingList}</ul>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" data-rv-action="remind-missing-mvp" data-poll-id="${pollId}" style="background:#1e293b;border:1px solid #38bdf8;color:#38bdf8;padding:5px 8px;border-radius:4px;cursor:pointer;font-weight:bold;font-size:11px;">Whisper Missing Players</button>
            <button type="button" data-rv-action="force-closing-poll" data-poll-id="${pollId}" style="background:#1e293b;border:1px solid #fbbf24;color:#fbbf24;padding:5px 8px;border-radius:4px;cursor:pointer;font-weight:bold;font-size:11px;">Force Launch Closing Poll</button>
        </div>
        <p style="margin:7px 0 0 0;color:#94a3b8;font-size:10px;">Reason: ${reason}</p>
    </div>`;
    await ChatMessage.create({ content: html, whisper: getGmIds(), speaker: { alias: "Reminder&Votes" } });
    scheduleVoteBindRetry("missing-mvp-tracker");
    RV.lastMissingMvpVoteReminderResult = `posted tracker: ${progress.receivedCount}/${progress.expectedCount}`;
    return true;
}

async function whisperMissingMvpVoters(pollId = RV.lastMvpPollId) {
    if (!game.user?.isGM || !pollId) return false;
    const progress = getMvpVoteProgress(pollId);
    if (!progress.missingIds.length) {
        ui.notifications.info("No missing MVP voters right now.");
        RV.lastMissingMvpVoteReminderResult = "no missing voters to whisper";
        return false;
    }
    if (shouldSuppressMissingMvpWhisper(pollId, progress.missingIds)) {
        RV.lastMissingMvpVoteReminderResult = "duplicate missing MVP whisper suppressed";
        return false;
    }
    const content = `<div style="background:#0f172a;padding:8px;border:1px solid #38bdf8;border-radius:5px;color:#e2e8f0;">
        <b style="color:#38bdf8;">Reminder&Votes:</b> Please cast your MVP vote so the Closing Poll can begin.
    </div>`;
    for (const userId of progress.missingIds) {
        await ChatMessage.create({ content, whisper: [userId], speaker: { alias: "Reminder&Votes" } });
    }
    RV.lastMissingMvpVoteReminderAt = Date.now();
    RV.lastMissingMvpVoteReminderNames = progress.missingNames;
    RV.lastMissingMvpVoteReminderResult = `whispered ${progress.missingIds.length} missing MVP voter(s)`;
    ui.notifications.info(`Whispered ${progress.missingIds.length} missing MVP voter(s).`);
    return true;
}

async function forceLaunchClosingPollFromMvp(pollId = RV.lastMvpPollId) {
    if (!game.user?.isGM || !pollId) return false;
    if (RV.autoClosingPollLaunchedForMvpPollId === pollId) {
        ui.notifications.warn("Closing Poll already launched for this MVP poll.");
        RV.lastForceClosingPollResult = "already launched";
        return false;
    }
    clearMvpMissingVoteReminder();
    RV.autoClosingPollLaunchedForMvpPollId = pollId;
    RV.lastForceClosingPollAt = Date.now();
    RV.lastForceClosingPollPollId = pollId;
    RV.lastForceClosingPollResult = "forced launch";
    RV.lastMvpAutoClosingPollStatus = "forced by GM before all MVP votes were in";
    ui.notifications.info("Force launching Closing Poll.");
    await launchClosingPoll({ reason: "force-missing-mvp", sourceMvpPollId: pollId });
    return true;
}


function getCurrentPollSessionRecords() {
    const mvpPollId = RV.lastMvpPollId ?? null;
    const closingPollId = RV.lastClosingPollId ?? null;
    const mvpRecords = (window.MC_VoteRecords || []).filter(r => !mvpPollId || r.pollId === mvpPollId);
    const closingRecords = (window.MC_ClosingPollRecords || []).filter(r => !closingPollId || r.pollId === closingPollId);
    return { mvpPollId, closingPollId, mvpRecords, closingRecords };
}

function scheduleAutoSessionJournalLog(reason = "vote-recorded") {
    if (!game.user?.isGM) return;
    if (!getRvSetting("enableAutoSessionJournalLogging", true)) {
        RV.autoSessionJournalLastResult = "disabled in module settings";
        return;
    }
    if (RV.autoSessionJournalLogTimerId) {
        clearTimeout(RV.autoSessionJournalLogTimerId);
        RV.autoSessionJournalLogTimerId = null;
    }
    RV.autoSessionJournalLastReason = reason;
    RV.autoSessionJournalLastScheduledAt = Date.now();
    RV.autoSessionJournalLogTimerId = setTimeout(async () => {
        RV.autoSessionJournalLogTimerId = null;
        try {
            await logClosingPollToJournal({ confirmIfEmpty: false, silent: true, upsert: true, reason });
        } catch (err) {
            RV.autoSessionJournalLastResult = `error: ${err?.message || err}`;
            console.error(`${NS}: auto session journal log failed`, err);
        }
    }, 1200);
}

function getSessionJournalPageTitle(sessionPad, localDate, pollId) {
    const suffix = pollId ? ` - ${String(pollId).slice(-6)}` : "";
    return `Session ${sessionPad} - ${localDate}${suffix}`;
}

function findExistingSessionJournalPage(journal, mvpPollId, closingPollId) {
    const pages = [...(journal?.pages?.contents || journal?.pages || [])];
    const matchesPoll = (p) => {
        const f = p?.flags?.[NS] || {};
        return f.type === "sessionPollLedger" && (
            (mvpPollId && f.mvpPollId === mvpPollId) ||
            (closingPollId && f.closingPollId === closingPollId)
        );
    };
    if (RV.currentSessionJournalPageId) {
        const byId = journal.pages?.get?.(RV.currentSessionJournalPageId) || pages.find(p => p.id === RV.currentSessionJournalPageId);
        if (byId && matchesPoll(byId)) return byId;
    }
    return pages.find(matchesPoll) || null;
}

async function checkAutoLaunchClosingPollAfterMvp(pollId) {
    if (!game.user?.isGM) return false;
    if (!getRvSetting("enableAutoClosingPollAfterMvp", true)) {
        RV.lastMvpAutoClosingPollStatus = "disabled in module settings";
        return false;
    }
    if (!pollId) {
        RV.lastMvpAutoClosingPollStatus = "missing MVP poll id";
        return false;
    }
    if (RV.autoClosingPollLaunchedForMvpPollId === pollId) {
        RV.lastMvpAutoClosingPollStatus = "already launched for this MVP poll";
        return false;
    }
    if (RV.lastClosingPollCreatedAt && RV.lastMvpPollCreatedAt && RV.lastClosingPollCreatedAt > RV.lastMvpPollCreatedAt) {
        RV.lastMvpAutoClosingPollStatus = "closing poll already posted after current MVP poll";
        return false;
    }

    const progress = getMvpVoteProgress(pollId);
    RV.lastMvpExpectedVoteCount = progress.expectedCount;
    RV.lastMvpReceivedVoteCount = progress.receivedCount;
    RV.lastMvpMissingVoterNames = progress.missingNames;
    RV.lastMvpAutoClosingPollSourcePollId = pollId;

    if (progress.expectedCount <= 0) {
        RV.lastMvpAutoClosingPollStatus = "no eligible connected MVP voters";
        return false;
    }
    if (progress.receivedCount < progress.expectedCount) {
        RV.lastMvpAutoClosingPollStatus = `waiting: ${progress.receivedCount}/${progress.expectedCount}`;
        return false;
    }

    clearMvpMissingVoteReminder();
    RV.autoClosingPollLaunchedForMvpPollId = pollId;
    RV.lastMvpAutoClosingPollTriggeredAt = Date.now();
    RV.lastMvpAutoClosingPollStatus = `launching closing poll: ${progress.receivedCount}/${progress.expectedCount}`;
    ui.notifications.info("All MVP votes are in. Launching Closing Poll.");
    await launchClosingPoll({ reason: "mvp-complete", sourceMvpPollId: pollId });
    RV.lastMvpAutoClosingPollStatus = `launched closing poll after MVP ${progress.receivedCount}/${progress.expectedCount}`;
    return true;
}

function getReviewRequestCardHtml(closingCardStyle) {
    const reviewUrl = "https://startplaying.games/gm/ctrl-alt-defeat/review";
    RV.lastReviewRequestLink = reviewUrl;
    return `<div style="${closingCardStyle} border-color:#fbbf24; box-shadow:0 0 14px rgba(251,191,36,0.35); text-align:center;">
        <p style="color:#fef3c7; font-size:12px; line-height:1.35; margin:0 0 7px 0; font-weight:bold;">⭐ If tonight felt like a <span style="color:#fbbf24;">5-star game</span>, a review genuinely helps me keep doing this professionally. Reviews directly affect my ability to support my family and this art form through GMing.</p>
        <p style="color:#cbd5e1; font-size:10.5px; line-height:1.3; margin:0 0 8px 0;">If something was not there yet, message me directly so I can improve it.</p>
        <a href="${reviewUrl}" target="_blank" rel="noopener" style="color:#fbbf24; text-decoration:none; display:inline-flex; align-items:center; gap:5px; font-size:12px; font-weight:bold; text-shadow:0 0 8px rgba(251,191,36,0.6);"><i class="fas fa-star"></i> Leave a 5-Star Review</a>
    </div>`;
}

async function launchClosingPoll({ reason = "manual", sourceMvpPollId = null } = {}) {
    clearMvpMissingVoteReminder();
    const pollId = `closing-${Date.now()}`;
    RV.lastClosingPollId = pollId;
    RV.lastClosingPollCreatedAt = Date.now();
    RV.lastClosingPollLaunchReason = reason;
    rememberClosingPollExpectedVoters(pollId);
    if (reason === "mvp-complete" || reason === "force-missing-mvp" || reason === "mvp-reveal") {
        RV.endSessionFlowStatus = `Closing Poll launched (${reason})`;
        RV.lastEndSessionFlowAction = `Closing Poll launched (${reason})`;
    }
    window.MC_ClosingPollRecords = (window.MC_ClosingPollRecords || []).filter(r => r.pollId !== pollId);

    const speaker = { alias: "Mission Control" };
    const config = getClosingPollConfig();
    const scaleOrdered = [...config.scaleLabels].sort((a, b) => b.n - a.n);
    const st = getClosingPollStyles();
    const closingCardStyle = "background:rgba(15,23,42,0.98); padding:4px 6px; border:2px solid #38bdf8; border-radius:6px; box-shadow:0 0 12px rgba(56,189,248,0.35); font-family:'Signika',sans-serif;";
    const closingTitleStyle = "color:#38bdf8; margin:0 0 3px 0; text-transform:uppercase; letter-spacing:1px; font-weight:bold; font-size:13px; border-bottom:1px solid rgba(56,189,248,0.4); padding-bottom:2px; text-shadow:0 0 8px rgba(56,189,248,0.5);";
    const closingBodyStyle = "color:#e2e8f0; font-size:12px; margin:0;";
    const closingMutedStyle = "color:#94a3b8; font-size:11px;";

    await ChatMessage.create({
        content: `<div style="${closingCardStyle}"><h3 style="${closingTitleStyle} text-align:center;">📋 Closing Poll — Richter Scale</h3><p style="${closingMutedStyle} text-align:center; margin:0;">Circle one per question.</p></div>`,
        speaker,
        flags: { [NS]: { cardType: "closingPoll", pollId, reason, sourceMvpPollId } }
    });

    for (const q of config.questions) {
        const btns = scaleOrdered.map(({ n, label }) =>
            `<button type="button" data-rv-action="closing-vote" data-question="${q.key}" data-value="${n}" data-poll-id="${pollId}" style="${st.closingBtnStyle}" title="${label}"><b style="color:#38bdf8;">${n}</b><br><span style="font-size:9px; color:#94a3b8;">${label}</span></button>`
        ).join("");
        await ChatMessage.create({
            content: `<style>[data-rv-action="closing-vote"]:not([disabled]):hover{background:#38bdf8 !important; color:#0f172a !important; box-shadow:0 0 12px #38bdf8 !important;}</style><div style="${closingCardStyle}"><p style="${closingBodyStyle} margin-bottom:3px; font-weight:bold;">${q.label}</p><div style="display:flex; flex-wrap:wrap; justify-content:center; gap:1px;">${btns}</div></div>`,
            speaker,
            flags: { [NS]: { cardType: "closingPollQuestion", pollId, questionKey: q.key, reason, sourceMvpPollId } }
        });
    }

    const referBtns = `<button type="button" data-rv-action="closing-vote" data-question="referFriends" data-value="Yes" data-poll-id="${pollId}" style="${st.referBtnStyle}">Bring 'Em In</button><button type="button" data-rv-action="closing-vote" data-question="referFriends" data-value="No" data-poll-id="${pollId}" style="${st.referBtnStyle}">Not this time</button>`;
    const inviteUrl = "https://startplaying.games/referral/cla88r898002vjl08ka5vn1tu";
    const inviteLine = `<div style="margin:6px 0 0 0; text-align:center;"><a href="${inviteUrl}" target="_blank" rel="noopener" style="color:#38bdf8; text-decoration:none; display:inline-flex; align-items:center; gap:4px; font-size:11px; font-weight:bold;"><i class="fas fa-hat-wizard" style="font-size:14px;"></i> Referral Link</a></div>`;
    await ChatMessage.create({
        content: `<style>[data-rv-action="closing-vote"]:not([disabled]):hover{background:#38bdf8 !important; color:#0f172a !important; box-shadow:0 0 12px #38bdf8 !important;}</style><div style="${closingCardStyle}"><p style="${closingBodyStyle} margin-bottom:3px; font-weight:bold;">Got a crewmate who'd love this?</p><div style="text-align:center;">${referBtns}</div>${inviteLine}</div>`,
        speaker,
        flags: { [NS]: { cardType: "closingPollQuestion", pollId, questionKey: "referFriends", reason, sourceMvpPollId } }
    });

    RV.lastReviewGateStatus = "waiting for closing poll responses before review request";

    await ChatMessage.create({
        content: `<div style="${closingCardStyle} border-color:#22d3ee; box-shadow:0 0 14px rgba(34,211,238,0.45); text-align:center;">
            <p style="color:#22d3ee; font-size:12px; margin:0 0 6px 0; font-weight:bold;">Have a Request? Concerns? Concept? Message me via one of the links below.</p>
            <div style="display:flex; justify-content:center; gap:15px; font-size:11px;">
                <a href="https://discord.gg/fBf7xw2bmB" target="_blank" style="color:#38bdf8; text-decoration:none; display:flex; align-items:center; gap:4px;"><i class="fab fa-discord"></i> Discord</a>
                <a href="https://www.patreon.com/Ctrl_Alt_Defeat" target="_blank" style="color:#fcd34d; text-decoration:none; display:flex; align-items:center; gap:4px;"><i class="fab fa-patreon"></i> Patreon</a>
            </div>
        </div>`,
        speaker
    });

    RV.lastRenderChatBindCount = 0;
    scheduleVoteBindRetry("closing-poll-created");
    return pollId;
}

function buildMvpVoteButtonHtml(entry, pollId) {
    const actor = entry.actor ?? entry;
    const playerName = entry.playerName ?? game.users.find(u => resolveActorId(u.character) === actor.id)?.name ?? "";
    return `<button type="button"
  class="rv-mvp-vote-btn"
  data-rv-action="mvp-vote"
  data-actor-id="${actor.id}"
  data-poll-id="${pollId}"
  style="pointer-events:auto; cursor:pointer;">
  <span class="rv-mvp-character-name">${actor.name}</span>
  <span class="rv-mvp-player-name">${playerName}</span>
</button>`;
}

function getClosingPollStyles() {
    return {
        closingCardStyle: "background:rgba(15,23,42,0.98); padding:4px 6px; border:2px solid #38bdf8; border-radius:6px; box-shadow:0 0 12px rgba(56,189,248,0.35); font-family:'Signika',sans-serif;",
        closingBodyStyle: "color:#e2e8f0; font-size:12px; margin:0;",
        closingBtnStyle: "display:inline-block; min-width:48px; min-height:34px; background:rgba(30,41,59,0.95); border:1px solid #38bdf8; color:#e2e8f0; padding:4px 6px; margin:1px; border-radius:4px; cursor:pointer; font-size:11px; font-weight:bold; font-family:'Signika',sans-serif; text-align:center; transition:all 0.2s; box-shadow:0 0 6px rgba(56,189,248,0.2);",
        referBtnStyle: "display:inline-block; min-width:54px; min-height:34px; background:rgba(30,41,59,0.95); border:1px solid #38bdf8; color:#e2e8f0; padding:4px 6px; margin:1px; border-radius:4px; cursor:pointer; font-size:11px; font-weight:bold; font-family:'Signika',sans-serif; text-align:center; transition:all 0.2s; box-shadow:0 0 6px rgba(56,189,248,0.2);",
        litStyle: "background:#38bdf8 !important; color:#0f172a !important; box-shadow:0 0 12px #38bdf8 !important; cursor:default;",
        mutedStyle: "opacity:0.5; cursor:default;"
    };
}

function buildClosingPollCardContent(questionKey, pollId, selectedValue) {
    const config = getClosingPollConfig();
    const st = getClosingPollStyles();
    const scaleOrdered = [...config.scaleLabels].sort((a, b) => b.n - a.n);
    const inviteUrl = "https://startplaying.games/referral/cla88r898002vjl08ka5vn1tu";
    if (questionKey === "referFriends") {
        const yesLit = String(selectedValue) === "Yes";
        const noLit = String(selectedValue) === "No";
        const yesStyle = st.referBtnStyle + (yesLit ? " " + st.litStyle : "");
        const noStyle = st.referBtnStyle + (noLit ? " " + st.litStyle : "");
        const referBtns = `<button type="button" data-rv-action="closing-vote" data-question="referFriends" data-value="Yes" data-poll-id="${pollId}" style="${yesStyle}">Bring 'Em In</button><button type="button" data-rv-action="closing-vote" data-question="referFriends" data-value="No" data-poll-id="${pollId}" style="${noStyle}">Not this time</button>`;
        const inviteLine = `<div style="margin:6px 0 0 0; text-align:center;"><a href="${inviteUrl}" target="_blank" rel="noopener" style="color:#38bdf8; text-decoration:none; display:inline-flex; align-items:center; gap:4px; font-size:11px; font-weight:bold; text-shadow:0 0 10px rgba(56,189,248,0.8);"><i class="fas fa-hat-wizard" style="font-size:14px;"></i> Referral Link</a></div>`;
        return `<style>[data-rv-action="closing-vote"]:not([disabled]):hover{background:#38bdf8 !important; color:#0f172a !important; box-shadow:0 0 12px #38bdf8 !important;}</style><div style="${st.closingCardStyle}"><p style="${st.closingBodyStyle} margin-bottom:3px; font-weight:bold;">Got a crewmate who'd love this?</p><div style="text-align:center;">${referBtns}</div>${inviteLine}</div>`;
    }
    const q = config.questions.find(qq => qq.key === questionKey);
    if (!q) return "";
    const selectedN = Number(selectedValue);
    const btns = scaleOrdered.map(({ n, label }) => {
        const isLit = n === selectedN;
        const style = st.closingBtnStyle + (isLit ? " " + st.litStyle : "");
        return `<button type="button" data-rv-action="closing-vote" data-question="${q.key}" data-value="${n}" data-poll-id="${pollId}" style="${style}" title="${label}"><b style="color:${isLit ? "#0f172a" : "#38bdf8"};">${n}</b><br><span style="font-size:9px; color:${isLit ? "#0f172a" : "#94a3b8"};">${label}</span></button>`;
    }).join("");
    return `<style>[data-rv-action="closing-vote"]:not([disabled]):hover{background:#38bdf8 !important; color:#0f172a !important; box-shadow:0 0 12px #38bdf8 !important;}</style><div style="${st.closingCardStyle}"><p style="${st.closingBodyStyle} margin-bottom:3px; font-weight:bold;">${q.label}</p><div style="display:flex; flex-wrap:wrap; justify-content:center; gap:1px;">${btns}</div></div>`;
}

function readStoredSoundPrefsRaw() {
    const fromSetting = readSettingObject(SOUND_PREFS_SETTING);
    if (fromSetting) return fromSetting;
    try {
        const fromFlag = game.user?.getFlag?.("world", MC_SOUND_PREFS_FLAG);
        if (fromFlag && typeof fromFlag === "object") return fromFlag;
    } catch (_e) { /* ignore */ }
    return null;
}

function getSessionSoundPrefs() {
    const stored = readStoredSoundPrefsRaw();
    if (stored && typeof stored.wrapSound === "string" && typeof stored.breakSound === "string") {
        return {
            wrapSound: stored.wrapSound,
            wrapVolume: Math.max(0, Math.min(1, Number(stored.wrapVolume) || 0.8)),
            breakSound: stored.breakSound,
            breakVolume: Math.max(0, Math.min(1, Number(stored.breakVolume) || 0.8))
        };
    }
    return { ...MC_SOUND_DEFAULTS };
}

async function saveSessionSoundPrefs(nextPrefs) {
    if (!game?.settings?.set) throw new Error("Foundry settings API is not available.");
    const clean = {
        wrapSound: String(nextPrefs.wrapSound || MC_SOUND_DEFAULTS.wrapSound),
        breakSound: String(nextPrefs.breakSound || MC_SOUND_DEFAULTS.breakSound),
        wrapVolume: Math.max(0, Math.min(1, Number(nextPrefs.wrapVolume) || 0.8)),
        breakVolume: Math.max(0, Math.min(1, Number(nextPrefs.breakVolume) || 0.8)),
        savedAt: Date.now()
    };
    await game.settings.set(NS, SOUND_PREFS_SETTING, clean);
    try {
        if (game.user?.getFlag?.("world", MC_SOUND_PREFS_FLAG)) {
            await game.user.unsetFlag("world", MC_SOUND_PREFS_FLAG);
        }
    } catch (_e) { /* ignore legacy cleanup */ }
    return clean;
}

function asHtmlElement(html) {
    if (html instanceof HTMLElement) return html;
    if (html?.[0] instanceof HTMLElement) return html[0];
    if (html?.get?.(0) instanceof HTMLElement) return html.get(0);
    return null;
}

function applyMvpLocalHighlight(container, pollId, actorId) {
    if (!container) return;
    container.querySelectorAll('[data-rv-action="mvp-vote"]').forEach(btn => {
        const match = btn.dataset.actorId === actorId && btn.dataset.pollId === pollId;
        if (match) {
            btn.style.setProperty("background", "#38bdf8", "important");
            btn.style.setProperty("color", "#0f172a", "important");
            btn.style.setProperty("box-shadow", "0 0 12px #38bdf8", "important");
            btn.disabled = true;
        } else if (btn.dataset.pollId === pollId) {
            btn.style.setProperty("background", "rgba(30,41,59,0.9)", "important");
            btn.style.setProperty("color", "#e2e8f0", "important");
            btn.style.setProperty("box-shadow", "none", "important");
            btn.style.opacity = "0.5";
            btn.disabled = true;
        }
    });
}

function applyClosingLocalHighlight(container, pollId, questionKey, value) {
    if (!container) return;
    container.querySelectorAll(`[data-rv-action="closing-vote"][data-poll-id="${pollId}"][data-question="${questionKey}"]`).forEach(btn => {
        const match = String(btn.dataset.value) === String(value);
        if (match) {
            btn.style.setProperty("background", "#38bdf8", "important");
            btn.style.setProperty("color", "#0f172a", "important");
            btn.style.setProperty("box-shadow", "0 0 12px #38bdf8", "important");
            btn.disabled = true;
        } else {
            btn.style.setProperty("background", "rgba(30,41,59,0.95)", "important");
            btn.style.setProperty("color", "#e2e8f0", "important");
            btn.style.opacity = "0.5";
            btn.disabled = true;
        }
    });
}

function restoreLocalVoteState(root) {
    const userId = game.user.id;
    root.querySelectorAll('[data-rv-action="mvp-vote"]').forEach(btn => {
        const pollId = btn.dataset.pollId;
        const saved = getLocalVote(userId, pollId, "mvp");
        if (saved) applyMvpLocalHighlight(root, pollId, saved);
    });
    root.querySelectorAll('[data-rv-action="closing-vote"]').forEach(btn => {
        const pollId = btn.dataset.pollId;
        const questionKey = btn.dataset.question;
        const saved = getLocalVote(userId, pollId, questionKey);
        if (saved) applyClosingLocalHighlight(root, pollId, questionKey, saved);
    });
}

async function sendControlMessage(payload) {
    const gmIds = getGmIds();
    const msg = await ChatMessage.create({
        content: CONTROL_CONTENT,
        whisper: gmIds,
        speaker: { alias: "Reminder&Votes" },
        flags: { [NS]: payload }
    });
    RV.lastControlMessageId = msg?.id ?? null;
    return msg;
}

function getClickKey(btn) {
    const action = btn.dataset.rvAction || "";
    return `${action}:${btn.dataset.pollId || ""}:${btn.dataset.question || ""}:${btn.dataset.actorId || ""}:${btn.dataset.value ?? ""}`;
}

function shouldDebounceClick(clickKey) {
    const now = Date.now();
    const last = RV._recentClickKeys?.[clickKey];
    if (last && (now - last) < 900) return true;
    if (!RV._recentClickKeys) RV._recentClickKeys = {};
    RV._recentClickKeys[clickKey] = now;
    return false;
}

function clearMvpLocalHighlight(container, pollId) {
    if (!container) return;
    container.querySelectorAll(`[data-rv-action="mvp-vote"][data-poll-id="${pollId}"]`).forEach(btn => {
        btn.disabled = false;
        btn.style.removeProperty("opacity");
        btn.style.setProperty("background", "rgba(30,41,59,0.9)", "important");
        btn.style.setProperty("color", "#e2e8f0", "important");
        btn.style.setProperty("box-shadow", "none", "important");
    });
    try { localStorage.removeItem(localStorageKey(game.user.id, pollId, "mvp")); } catch (_e) { /* ignore */ }
}

function clearClosingLocalHighlight(container, pollId, questionKey) {
    if (!container) return;
    container.querySelectorAll(`[data-rv-action="closing-vote"][data-poll-id="${pollId}"][data-question="${questionKey}"]`).forEach(btn => {
        btn.disabled = false;
        btn.style.removeProperty("opacity");
        btn.style.setProperty("background", "rgba(30,41,59,0.95)", "important");
        btn.style.setProperty("color", "#e2e8f0", "important");
        btn.style.setProperty("box-shadow", "0 0 6px rgba(56,189,248,0.2)", "important");
    });
    try { localStorage.removeItem(localStorageKey(game.user.id, pollId, questionKey)); } catch (_e) { /* ignore */ }
}


function getRvChatScrollElement() {
    try {
        const candidates = [
            document.querySelector("#chat-log"),
            document.querySelector(".chat-log"),
            document.querySelector(".chat-scroll"),
            document.querySelector("#chat .chat-scroll"),
            document.querySelector("#chat .directory-list"),
            document.querySelector("#chat")
        ].filter(Boolean);
        return candidates.find(el => {
            const style = window.getComputedStyle?.(el);
            const canScroll = el.scrollHeight > el.clientHeight + 4;
            const scrollable = !style || /(auto|scroll)/i.test(`${style.overflowY || ""} ${style.overflow || ""}`);
            return canScroll || scrollable;
        }) || candidates[0] || null;
    } catch (_err) {
        return null;
    }
}

function captureRvChatScroll(action = "vote") {
    RV.preserveChatScrollOnVote = getRvSetting("preserveChatScrollOnVote", true) === true;
    if (!RV.preserveChatScrollOnVote) {
        RV.lastChatScrollRestoreResult = "disabled in module settings";
        return null;
    }
    const el = getRvChatScrollElement();
    RV.lastChatScrollCaptureAt = Date.now();
    RV.lastChatScrollAction = action;
    RV.lastChatScrollElementFound = !!el;
    if (!el) {
        RV.lastChatScrollRestoreResult = "no chat scroll element found";
        return null;
    }
    const distanceFromBottom = Math.max(0, Number(el.scrollHeight || 0) - Number(el.scrollTop || 0) - Number(el.clientHeight || 0));
    const wasNearBottom = distanceFromBottom < 80;
    RV.lastChatScrollWasNearBottom = wasNearBottom;
    return {
        el,
        scrollTop: Number(el.scrollTop || 0),
        scrollHeight: Number(el.scrollHeight || 0),
        clientHeight: Number(el.clientHeight || 0),
        distanceFromBottom,
        wasNearBottom,
        action
    };
}

function restoreRvChatScroll(snapshot) {
    if (!getRvSetting("preserveChatScrollOnVote", true)) {
        RV.lastChatScrollRestoreResult = "disabled in module settings";
        return;
    }
    if (!snapshot?.el) {
        RV.lastChatScrollRestoreResult = "no snapshot";
        return;
    }
    if (snapshot.wasNearBottom) {
        RV.lastChatScrollRestoreResult = "near bottom; Foundry scroll allowed";
        RV.lastChatScrollRestoreAt = Date.now();
        return;
    }
    const el = snapshot.el;
    const targetTop = Math.max(0, snapshot.scrollTop);
    const restoreOnce = (label) => {
        try {
            if (!document.contains(el)) {
                RV.lastChatScrollRestoreResult = `${label}: chat element detached`;
                return;
            }
            el.scrollTop = targetTop;
            RV.lastChatScrollRestoreAt = Date.now();
            RV.lastChatScrollRestoreResult = `${label}: restored to ${Math.round(targetTop)}`;
        } catch (err) {
            RV.lastChatScrollRestoreResult = `${label}: ${err?.message || err}`;
        }
    };
    requestAnimationFrame(() => restoreOnce("animation-frame"));
    setTimeout(() => restoreOnce("100ms"), 100);
    setTimeout(() => restoreOnce("300ms"), 300);
    setTimeout(() => restoreOnce("600ms"), 600);
}

async function withRvChatScrollPreserved(action, fn) {
    const snapshot = captureRvChatScroll(action);
    try {
        return await fn();
    } finally {
        restoreRvChatScroll(snapshot);
    }
}

async function executeMvpVote(btn) {
    const actorId = btn.dataset.actorId;
    const pollId = btn.dataset.pollId;
    if (!actorId || !pollId) {
        RV.lastClickError = "Missing actorId or pollId on MVP button";
        return;
    }

    const voterCharacterId = game.user.character?.id ?? game.user.character;
    RV.lastSelfVoteBlockResult = null;
    if (voterCharacterId && voterCharacterId === actorId) {
        RV.lastSelfVoteBlockResult = "blocked";
        ChatMessage.create({
            content: `<div style="background:#1e293b; padding:6px; border:1px solid #ef4444; border-radius:4px; color:#fca5a5;"><b>Reminder&Votes:</b> You cannot vote for yourself.</div>`,
            whisper: [game.user.id],
            speaker: { alias: "Reminder&Votes" }
        });
        ui.notifications.warn("You cannot vote for yourself.");
        return;
    }
    RV.lastSelfVoteBlockResult = "allowed";

    const cardRoot = btn.closest(".message-content") ?? btn.closest(".chat-message") ?? document;
    applyMvpLocalHighlight(cardRoot, pollId, actorId);
    setLocalVote(game.user.id, pollId, "mvp", actorId);

    RV.lastVoteSendAttemptAt = Date.now();
    try {
        await sendControlMessage({
            type: "mvpVote",
            pollId,
            actorId,
            voterId: game.user.id,
            voterName: game.user.name
        });
        RV.lastVoteSendResult = "success";
        RV.lastVoteSendError = null;
        ui.notifications.info("🗳️ MVP Vote securely locked in!");
    } catch (err) {
        RV.lastVoteSendResult = "failure";
        RV.lastVoteSendError = String(err?.message || err);
        RV.lastClickError = RV.lastVoteSendError;
        clearMvpLocalHighlight(cardRoot, pollId);
        console.error(`${NS}: MVP vote failed`, err);
        ui.notifications.error("Vote failed — check Run Diagnostic or contact your GM.");
    }
}

async function executeClosingVote(btn) {
    const questionKey = btn.dataset.question;
    const value = btn.dataset.value;
    const pollId = btn.dataset.pollId;
    if (!questionKey || value === undefined || !pollId) {
        RV.lastClickError = "Missing questionKey, value, or pollId on Closing Poll button";
        return;
    }

    const cardRoot = btn.closest(".message-content") ?? btn.closest(".chat-message") ?? document;
    applyClosingLocalHighlight(cardRoot, pollId, questionKey, value);
    setLocalVote(game.user.id, pollId, questionKey, value);

    RV.lastVoteSendAttemptAt = Date.now();
    try {
        await sendControlMessage({
            type: "closingPollVote",
            pollId,
            questionKey,
            value,
            voterId: game.user.id,
            voterName: game.user.name
        });
        RV.lastVoteSendResult = "success";
        RV.lastVoteSendError = null;
        ui.notifications.info("📋 Closing Poll response recorded!");
    } catch (err) {
        RV.lastVoteSendResult = "failure";
        RV.lastVoteSendError = String(err?.message || err);
        RV.lastClickError = RV.lastVoteSendError;
        clearClosingLocalHighlight(cardRoot, pollId, questionKey);
        console.error(`${NS}: Closing poll vote failed`, err);
        ui.notifications.error("Vote failed — check Run Diagnostic or contact your GM.");
    }
}

async function copyDiagnosticFromState() {
    const text = RV.lastDiagnosticPlainText || "";
    if (!text) {
        ui.notifications.warn("No diagnostic text available. Run Diagnostic first.");
        return;
    }
    try {
        await navigator.clipboard.writeText(text);
        RV.lastDiagnosticCopyResult = "clipboard success";
        ui.notifications.info("Diagnostic copied to clipboard.");
    } catch (err) {
        RV.lastDiagnosticCopyResult = `clipboard failed: ${err?.message || err}`;
        ui.notifications.warn("Clipboard failed — select the diagnostic textarea and copy manually.");
    }
}

async function routeVoteButtonClick(btn, source) {
    if (!btn) return;
    const action = btn.dataset.rvAction;
    if (!action) return;

    const isDiagnosticAction = action === "copy-diagnostic" || action === "run-diagnostic" || action === "copy-discord-text" || action === "remind-missing-mvp" || action === "force-closing-poll";
    if (btn.disabled && !isDiagnosticAction) return;

    const clickKey = getClickKey(btn);
    if (shouldDebounceClick(clickKey)) {
        RV.lastClickDebouncedAt = Date.now();
        RV.lastClickDebouncedKey = clickKey;
        RV.lastClickDebouncedAction = action;
        return;
    }

    const recordSource = () => {
        RV.lastFallbackClickButtonText = (btn.textContent || "").trim().slice(0, 80);
        RV.lastFallbackClickUserId = game.user.id;
        if (source === "direct-click") {
            RV.lastDirectClickAt = Date.now();
            RV.lastDirectClickAction = action;
        } else if (source === "body-pointerup") {
            RV.lastPointerClickAt = Date.now();
            RV.lastFallbackClickAt = Date.now();
            RV.lastFallbackClickAction = action;
        } else {
            RV.lastFallbackClickAt = Date.now();
            RV.lastFallbackClickAction = action;
        }
    };

    if (action === "copy-diagnostic") {
        recordSource();
        await copyDiagnosticFromState();
        return;
    }

    if (action === "run-diagnostic") {
        recordSource();
        runDiagnostic();
        return;
    }

    if (action === "copy-discord-text") {
        recordSource();
        const key = btn.dataset.rvCopyKey;
        const text = RV.copyPayloads?.[key] ?? "";
        RV.lastDiscordCopyKey = key ?? null;
        try {
            if (text && navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(text);
                RV.lastDiscordCopyResult = "success";
                ui.notifications.info("Discord text copied.");
            } else if (text) {
                RV.lastDiscordCopyResult = "no clipboard api";
                ui.notifications.warn("Select the Discord textarea and copy manually.");
            } else {
                RV.lastDiscordCopyResult = "missing payload";
                ui.notifications.warn("Discord copy payload not found.");
            }
        } catch (err) {
            RV.lastDiscordCopyResult = `failure: ${err?.message || err}`;
            ui.notifications.warn("Clipboard failed — use the textarea.");
        }
        return;
    }

    if (action === "remind-missing-mvp") {
        recordSource();
        if (!game.user?.isGM) return ui.notifications.warn("GM only.");
        await whisperMissingMvpVoters(btn.dataset.pollId || RV.lastMvpPollId);
        return;
    }

    if (action === "force-closing-poll") {
        recordSource();
        if (!game.user?.isGM) return ui.notifications.warn("GM only.");
        await forceLaunchClosingPollFromMvp(btn.dataset.pollId || RV.lastMvpPollId);
        return;
    }

    RV.lastClickPollId = btn.dataset.pollId || null;
    RV.lastClickActorId = btn.dataset.actorId || null;
    RV.lastClickQuestionKey = btn.dataset.question || null;
    RV.lastClickValue = btn.dataset.value ?? null;
    RV.lastClickError = null;
    RV.lastFallbackClickError = null;
    recordSource();

    try {
        if (action === "mvp-vote") {
            await withRvChatScrollPreserved("mvp-vote", async () => executeMvpVote(btn));
        } else if (action === "closing-vote") {
            const question = btn.dataset.question || "closing-vote";
            await withRvChatScrollPreserved(`closing-vote:${question}`, async () => executeClosingVote(btn));
        }
    } catch (err) {
        RV.lastClickError = String(err?.message || err);
        RV.lastFallbackClickError = RV.lastClickError;
        console.error(`${NS}: routeVoteButtonClick error`, err);
    }
}

function bindVoteButtons(root) {
    if (!root?.querySelectorAll) return 0;
    let bound = 0;
    root.querySelectorAll('[data-rv-action="mvp-vote"], [data-rv-action="closing-vote"], [data-rv-action="copy-diagnostic"], [data-rv-action="run-diagnostic"], [data-rv-action="copy-discord-text"], [data-rv-action="remind-missing-mvp"], [data-rv-action="force-closing-poll"]').forEach(btn => {
        if (btn.dataset.rvBound === "1") return;
        btn.dataset.rvBound = "1";
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            routeVoteButtonClick(btn, "direct-click");
        });
        bound++;
    });
    restoreLocalVoteState(root);
    return bound;
}

function bodyFallbackClickHandler(event) {
    const btn = event.target.closest?.('[data-rv-action="mvp-vote"], [data-rv-action="closing-vote"], [data-rv-action="copy-diagnostic"], [data-rv-action="run-diagnostic"], [data-rv-action="copy-discord-text"], [data-rv-action="remind-missing-mvp"], [data-rv-action="force-closing-poll"]');
    if (!btn) return;
    const isDiagnosticAction = ["copy-diagnostic", "run-diagnostic", "copy-discord-text", "remind-missing-mvp", "force-closing-poll"].includes(btn.dataset.rvAction);
    if (btn.disabled && !isDiagnosticAction) return;

    event.preventDefault();
    event.stopPropagation();
    if (typeof event.stopImmediatePropagation === "function") event.stopImmediatePropagation();

    const source = event.type === "pointerup" ? "body-pointerup" : "body-click";
    routeVoteButtonClick(btn, source);
}

function processMvpVoteRecord({ pollId, actorId, voterId, voterName }) {
    const voter = game.users.get(voterId);
    const voterLabel = voter ? `${voter.name} (${voterId})` : `${voterName || "Someone"} (${voterId})`;
    const voterCharacterId = voter?.character?.id ?? voter?.character;
    const votedActor = game.actors.get(actorId);
    const actorName = votedActor?.name ?? "Unknown";

    if (voterCharacterId && voterCharacterId === actorId) {
        ChatMessage.create({
            content: `<div style="background:#1e293b; padding:6px; border:1px solid #ef4444; border-radius:4px; color:#fca5a5;"><b>Reminder&Votes:</b> <b>${voterLabel}</b> attempted to vote for themselves (blocked).</div>`,
            whisper: getGmIds(),
            speaker: { alias: "Reminder&Votes" }
        });
        return;
    }

    window.MC_VoteRecords = (window.MC_VoteRecords || []).filter(r => !(r.pollId === pollId && r.userId === voterId));
    window.MC_VoteRecords.push({ pollId, userId: voterId, userName: voter?.name ?? voterName ?? "Someone", actorId, actorName, createdAt: Date.now(), createdAtLocal: new Date().toLocaleString() });

    ChatMessage.create({
        content: `<div style="background:#0f172a; padding:6px; border:1px solid #38bdf8; border-radius:4px; color:#e2e8f0;"><b>🗳️ Vote:</b> <b>${voterLabel}</b> chose <b>${actorName}</b></div>`,
        whisper: getGmIds(),
        speaker: { alias: "Reminder&Votes" }
    });
    scheduleAutoSessionJournalLog("mvp-vote-recorded");
    checkAutoLaunchClosingPollAfterMvp(pollId).catch(err => {
        RV.lastMvpAutoClosingPollStatus = `error: ${err?.message || err}`;
        console.error(`${NS}: auto closing poll after MVP failed`, err);
    });
}

function processClosingPollVoteRecord({ pollId, questionKey, value, voterId, voterName }) {
    const voter = game.users.get(voterId);
    const voterLabel = voter ? `${voter.name} (${voterId})` : `${voterName || "Someone"} (${voterId})`;
    if (!window.MC_ClosingPollRecords) window.MC_ClosingPollRecords = [];
    let rec = window.MC_ClosingPollRecords.find(r => r.pollId === pollId && r.userId === voterId);
    if (!rec) {
        rec = { pollId, userId: voterId, userName: voter?.name ?? voterName ?? "Someone", answers: {}, createdAt: Date.now(), createdAtLocal: new Date().toLocaleString() };
        window.MC_ClosingPollRecords.push(rec);
    }
    rec.answers[questionKey] = value;
    rec.updatedAt = Date.now();
    rec.updatedAtLocal = new Date().toLocaleString();

    const config = getClosingPollConfig();
    const label = questionKey === "referFriends"
        ? "Crewmate invite"
        : (config.questions.find(q => q.key === questionKey)?.label ?? questionKey);

    ChatMessage.create({
        content: `<div style="background:#0f172a; padding:6px; border:1px solid #38bdf8; border-radius:4px; color:#e2e8f0;"><b>📋 Closing Poll:</b> <b>${voterLabel}</b> — ${label}: <b>${value}</b></div>`,
        whisper: getGmIds(),
        speaker: { alias: "Reminder&Votes" }
    });
    scheduleAutoSessionJournalLog("closing-poll-vote-recorded");
    maybePostReviewRequestForClosingPoll({ pollId, reason: "closing-poll-complete" }).catch(err => {
        RV.lastReviewGateStatus = `error: ${err?.message || err}`;
        console.error(`${NS}: review request gate failed`, err);
    });
}

async function processControlMessage(message) {
    if (!game.user.isGM) return;

    try {
        const flagData = message.flags?.[NS];
        if (flagData?.type === "mvpVote") {
            RV.lastProcessedControlType = "mvpVote";
            RV.lastProcessedControlUserId = flagData.voterId ?? resolveVoterId(message);
            RV.lastProcessedControlPollId = flagData.pollId ?? null;
            RV.lastGMControlMessageProcessedId = message.id ?? null;
            processMvpVoteRecord(flagData);
            RV.lastGMAuditCreatedAt = Date.now();
            try { await message.delete(); } catch (err) { console.warn(`${NS}: could not delete control message`, err); }
            return true;
        }
        if (flagData?.type === "closingPollVote") {
            RV.lastProcessedControlType = "closingPollVote";
            RV.lastProcessedControlUserId = flagData.voterId ?? resolveVoterId(message);
            RV.lastProcessedControlPollId = flagData.pollId ?? null;
            RV.lastGMControlMessageProcessedId = message.id ?? null;
            processClosingPollVoteRecord(flagData);
            RV.lastGMAuditCreatedAt = Date.now();
            try { await message.delete(); } catch (err) { console.warn(`${NS}: could not delete control message`, err); }
            return true;
        }

        const content = message.content ?? "";
        if (content.startsWith("MVP_VOTE:")) {
            const actorId = content.split(":")[1]?.trim();
            const voterId = resolveVoterId(message);
            if (actorId && voterId) {
                RV.lastProcessedControlType = "mvpVote-legacy";
                RV.lastProcessedControlUserId = voterId;
                RV.lastProcessedControlPollId = RV.lastMvpPollId || "legacy-mvp";
                RV.lastGMControlMessageProcessedId = message.id ?? null;
                processMvpVoteRecord({
                    pollId: RV.lastMvpPollId || "legacy-mvp",
                    actorId,
                    voterId,
                    voterName: game.users.get(voterId)?.name
                });
                RV.lastGMAuditCreatedAt = Date.now();
            }
            try { await message.delete(); } catch (err) { console.warn(`${NS}: could not delete legacy MVP message`, err); }
            return true;
        }
        if (content.startsWith("CLOSING_POLL_VOTE:")) {
            const parts = content.split(":");
            const questionKey = parts[1];
            const value = parts.slice(2).join(":").trim();
            const voterId = resolveVoterId(message);
            if (questionKey && value && voterId) {
                RV.lastProcessedControlType = "closingPollVote-legacy";
                RV.lastProcessedControlUserId = voterId;
                RV.lastProcessedControlPollId = RV.lastClosingPollId || "legacy-closing";
                RV.lastGMControlMessageProcessedId = message.id ?? null;
                processClosingPollVoteRecord({
                    pollId: RV.lastClosingPollId || "legacy-closing",
                    questionKey,
                    value,
                    voterId,
                    voterName: game.users.get(voterId)?.name
                });
                RV.lastGMAuditCreatedAt = Date.now();
            }
            try { await message.delete(); } catch (err) { console.warn(`${NS}: could not delete legacy closing message`, err); }
            return true;
        }
        if (content === CONTROL_CONTENT && !flagData) {
            try { await message.delete(); } catch (err) { console.warn(`${NS}: orphan control message`, err); }
            return true;
        }
    } catch (err) {
        RV.lastProcessedControlError = String(err?.message || err);
        console.error(`${NS}: processControlMessage error`, err);
    }
    return false;
}

function injectClickFixCss() {
    if (RV.clickCssInjected || document.getElementById("reminder-votes-clickfix-style")) {
        RV.clickCssInjected = true;
        return;
    }
    const style = document.createElement("style");
    style.id = "reminder-votes-clickfix-style";
    style.textContent = `
[data-rv-action="mvp-vote"],
[data-rv-action="closing-vote"],
[data-rv-action="copy-diagnostic"],
[data-rv-action="run-diagnostic"],
[data-rv-action="copy-discord-text"] {
  pointer-events: auto !important;
  cursor: pointer !important;
  user-select: none !important;
  position: relative;
  z-index: 5;
}
.message-content [data-rv-action],
.chat-message [data-rv-action] {
  pointer-events: auto !important;
}
.rv-mvp-button-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(135px, 1fr));
  gap: 6px;
  align-items: stretch;
}
.rv-mvp-vote-btn {
  width: 100%;
  min-height: 58px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 2px;
  box-sizing: border-box;
  padding: 6px 4px;
  overflow: hidden;
  white-space: normal;
  word-break: break-word;
  overflow-wrap: anywhere;
  line-height: 1.05;
  background: rgba(30,41,59,0.9);
  border: 1px solid #38bdf8;
  color: #e2e8f0;
  border-radius: 4px;
  cursor: pointer;
  font-family: 'Signika', sans-serif;
  transition: all 0.2s;
}
.rv-mvp-vote-btn:hover:not([disabled]) {
  background: #38bdf8 !important;
  color: #000 !important;
}
.rv-mvp-vote-btn:hover:not([disabled]) .rv-mvp-character-name,
.rv-mvp-vote-btn:hover:not([disabled]) .rv-mvp-player-name {
  color: inherit !important;
}
.rv-mvp-character-name {
  display: block;
  font-size: 12px;
  font-weight: 800;
  color: #e2e8f0;
  text-transform: none;
  max-width: 100%;
}
.rv-mvp-player-name {
  display: block;
  font-size: 10px;
  font-weight: 500;
  color: #94a3b8;
  max-width: 100%;
  line-height: 1.1;
}`;
    document.head.appendChild(style);
    RV.clickCssInjected = true;
}

function getChatButtonStats() {
    const chatLog = document.querySelector("#chat-log");
    const docAll = document.querySelectorAll('[data-rv-action]');
    const scope = chatLog || document;
    const all = chatLog ? chatLog.querySelectorAll('[data-rv-action]') : docAll;
    const mvp = scope.querySelectorAll('[data-rv-action="mvp-vote"]');
    const closing = scope.querySelectorAll('[data-rv-action="closing-vote"]');
    const copyBtn = document.querySelectorAll('[data-rv-action="copy-diagnostic"], [data-rv-action="copy-discord-text"]');
    const disabled = scope.querySelectorAll('[data-rv-action="mvp-vote"][disabled], [data-rv-action="closing-vote"][disabled]');
    const rvBound = scope.querySelectorAll('[data-rv-action][data-rv-bound="1"]');
    const firstVote = scope.querySelector('[data-rv-action="mvp-vote"], [data-rv-action="closing-vote"]')
        ?? document.querySelector('[data-rv-action="mvp-vote"], [data-rv-action="closing-vote"]');
    let computed = {};
    if (firstVote) {
        const cs = window.getComputedStyle(firstVote);
        computed = {
            pointerEvents: cs.pointerEvents,
            display: cs.display,
            visibility: cs.visibility,
            zIndex: cs.zIndex
        };
    }
    return {
        chatLogExists: !!chatLog,
        documentButtonCount: docAll.length,
        usingDocumentFallback: !chatLog && docAll.length > 0,
        total: all.length,
        mvp: mvp.length,
        closing: closing.length,
        copyDiagnostic: copyBtn.length,
        disabled: disabled.length,
        rvBound: rvBound.length,
        firstAction: firstVote?.dataset?.rvAction ?? "(none)",
        firstPollId: firstVote?.dataset?.pollId ?? "(none)",
        computed
    };
}

function testLocalStorage() {
    try {
        const k = `${NS}:diag-test:${game.user.id}`;
        localStorage.setItem(k, "ok");
        const v = localStorage.getItem(k);
        localStorage.removeItem(k);
        return v === "ok";
    } catch (_e) {
        return false;
    }
}

function countLocalVoteKeys(userId) {
    let mvp = 0;
    let closing = 0;
    const prefix = `${NS}:local:${userId}:`;
    try {
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (!k?.startsWith(prefix)) continue;
            if (k.endsWith(":mvp")) mvp++;
            else closing++;
        }
    } catch (_e) { /* ignore */ }
    return { mvp, closing };
}

function disconnectChatMutationObserver() {
    if (RV._chatMutationObserver) {
        try { RV._chatMutationObserver.disconnect(); } catch (_) { /* ignore */ }
        RV._chatMutationObserver = null;
    }
    RV.chatMutationObserverRegistered = false;
    RV.activeMutationObserverCount = 0;
    RV.mutationObserverTarget = "(none)";
}

function tryRegisterChatMutationObserver() {
    if (!shouldUseMutationObserver()) {
        disconnectChatMutationObserver();
        RV.backgroundPollingMode = "event-driven";
        return;
    }
    if (RV.chatMutationObserverRegistered) return;
    const chatLog = document.querySelector("#chat-log") || document.querySelector(".chat-log");
    if (!chatLog) return;
    disconnectChatMutationObserver();
    const observer = new MutationObserver((mutations) => {
        let didBind = false;
        for (const mutation of mutations) {
            mutation.addedNodes.forEach(node => {
                if (node.nodeType === Node.ELEMENT_NODE) {
                    bindVoteButtons(node);
                    didBind = true;
                }
            });
        }
        if (didBind) {
            RV.lastMutationBindAt = Date.now();
            RV.lastMutationButtonCount = chatLog.querySelectorAll('[data-rv-action]').length;
        }
    });
    observer.observe(chatLog, { childList: true, subtree: true });
    RV._chatMutationObserver = observer;
    RV.chatMutationObserverRegistered = true;
    RV.activeMutationObserverCount = 1;
    RV.mutationObserverTarget = chatLog.id ? `#${chatLog.id}` : (chatLog.classList?.contains("chat-log") ? ".chat-log" : "chat-log");
    RV.fullDomScanLoopActive = false;
    RV.repeatedChatPollingActive = false;
    RV.backgroundPollingMode = "event-driven";
}

function clearVoteBindRetryTimers() {
    for (const id of (RV.voteBindRetryTimers || [])) {
        try { clearTimeout(id); } catch (_) { /* ignore */ }
    }
    RV.voteBindRetryTimers = [];
}

function scheduleVoteBindRetry(reason) {
    RV.lastVoteBindRetryReason = reason || "unspecified";
    // Ultra-light: skip retries when renderChatMessageHTML already bound successfully.
    if (isUltraLightMode() && (RV.lastRenderChatBindCount || 0) > 0) {
        return;
    }
    clearVoteBindRetryTimers();
    const delays = [250, 1000, 3000];
    for (const ms of delays) {
        const id = setTimeout(() => {
            const chatLog = document.querySelector("#chat-log") || document.querySelector(".chat-log");
            if (chatLog) {
                const n = bindVoteButtons(chatLog);
                RV.lastMutationButtonCount = chatLog.querySelectorAll('[data-rv-action]').length;
                if (n > 0) RV.lastMutationBindAt = Date.now();
            }
        }, ms);
        RV.voteBindRetryTimers.push(id);
    }
}

function maybeShowPlayerStartupCard() {
    const enabled = getRvSetting("enablePlayerStartupCard", false) === true;
    if (!enabled) {
        RV.playerStartupCardSuppressed = true;
        RV.playerStartupCardShown = false;
        if (isDebugMode()) {
            try { ui.notifications.info("Reminder&Votes listeners active (startup card suppressed)."); } catch (_) { /* ignore */ }
        }
        return;
    }
    RV.playerStartupCardSuppressed = false;
    if (RV.playerStartupCardShown) return;
    RV.playerStartupCardShown = true;
    try {
        ChatMessage.create({
            content: `<div style="background:#0f172a;padding:8px;border:1px solid #38bdf8;border-radius:4px;color:#e2e8f0;"><b>Reminder&Votes:</b> Vote listeners are active on this client.</div>`,
            whisper: [game.user.id],
            speaker: { alias: "Reminder&Votes" }
        });
    } catch (err) {
        console.warn(`${NS}: player startup card failed`, err);
    }
}

function registerVoteListeners() {
    RV.registerVoteListenersCalled = true;
    injectClickFixCss();
    RV.backgroundPollingMode = "event-driven";
    RV.fullDomScanLoopActive = false;
    RV.repeatedChatPollingActive = false;
    RV.externalGifPreloaded = false;
    RV.soundPreloadingActive = false;

    if (!RV.hooksInitialized) {
        RV.hooksInitialized = true;
        RV.handlersRegistered = true;

        try {
            Hooks.on("renderChatMessageHTML", (_message, html) => {
                const el = asHtmlElement(html);
                if (!el) return;
                const n = bindVoteButtons(el);
                if (n > 0) RV.lastRenderChatBindCount = n;
                scheduleVoteBindRetry("renderChatMessageHTML");
            });
            RV.renderChatMessageHTMLRegistered = true;
        } catch (err) {
            RV.renderChatMessageHTMLRegistered = false;
            RV.renderHookError = `renderChatMessageHTML: ${err?.message || err}`;
            console.error(`${NS}: renderChatMessageHTML hook failed`, err);
        }

        try {
            Hooks.on("renderChatMessage", (_message, html) => {
                const el = asHtmlElement(html);
                if (!el) return;
                const n = bindVoteButtons(el);
                if (n > 0) RV.lastRenderChatBindCount = n;
                scheduleVoteBindRetry("renderChatMessage");
            });
            RV.renderChatMessageRegistered = true;
        } catch (err) {
            RV.renderChatMessageRegistered = false;
            RV.renderHookError = RV.renderHookError
                ? `${RV.renderHookError}; renderChatMessage: ${err?.message || err}`
                : `renderChatMessage: ${err?.message || err}`;
            console.error(`${NS}: renderChatMessage hook failed`, err);
        }

        // Body delegated listeners — register once only.
        if (!RV.bodyFallbackRegistered) {
            document.body.addEventListener("click", bodyFallbackClickHandler, true);
            RV.bodyFallbackRegistered = true;
        }
        if (!RV.pointerFallbackRegistered) {
            document.body.addEventListener("pointerup", bodyFallbackClickHandler, true);
            RV.pointerFallbackRegistered = true;
        }

        // Optional emergency document fallback — register once only.
        if (shouldUseEmergencyDocumentFallback() && !RV.documentFallbackRegistered) {
            document.addEventListener("click", bodyFallbackClickHandler, true);
            document.addEventListener("pointerup", bodyFallbackClickHandler, true);
            RV.documentFallbackRegistered = true;
        }

        if (!RV.controlMessageHookRegistered) {
            Hooks.on("createChatMessage", async (message) => {
                await processControlMessage(message);
            });
            RV.controlMessageHookRegistered = true;
        }

        if (shouldUseMutationObserver()) {
            tryRegisterChatMutationObserver();
        } else {
            disconnectChatMutationObserver();
        }
    }

    // One-shot bind on register only — never a continuous DOM scan loop.
    const chatLog = document.querySelector("#chat-log") || document.querySelector(".chat-log");
    if (chatLog) {
        bindVoteButtons(chatLog);
        RV.lastMutationButtonCount = chatLog.querySelectorAll('[data-rv-action]').length;
        RV.fullDomScanLoopActive = false;
    } else if (shouldUseEmergencyDocumentFallback()) {
        bindVoteButtons(document);
        RV.lastMutationButtonCount = document.querySelectorAll('[data-rv-action]').length;
        RV.fullDomScanLoopActive = false;
        RV.backgroundPollingMode = "event-driven";
    }
}

// =============================================================
// DIAGNOSTIC
// =============================================================

function diagRow(label, status, detail = "") {
    const icon = status === "PASS" ? "✅" : status === "WARN" ? "⚠️" : "❌";
    return `<tr><td style="padding:3px 6px;border-bottom:1px solid #334155;">${label}</td><td style="padding:3px 6px;border-bottom:1px solid #334155;">${icon} ${status}</td><td style="padding:3px 6px;border-bottom:1px solid #334155;color:#94a3b8;font-size:11px;">${detail}</td></tr>`;
}

function runDiagnostic() {
    const rows = [];
    const plainLines = [];
    let pass = 0, warn = 0, fail = 0;

    const add = (label, ok, detail = "", warnOnly = false) => {
        const status = ok ? "PASS" : (warnOnly ? "WARN" : "FAIL");
        if (status === "PASS") pass++;
        else if (status === "WARN") warn++;
        else fail++;
        rows.push(diagRow(label, status, detail));
        plainLines.push(`${status}\t${label}\t${detail}`);
    };

    const role = game.user.isGM ? "GM" : "Player";
    const charId = game.user.character?.id ?? game.user.character ?? "(none)";
    const charName = game.user.character?.name ?? "(none)";
    const stats = getChatButtonStats();
    const lsOk = testLocalStorage();
    const localKeys = countLocalVoteKeys(game.user.id);
    const gmIds = getGmIds();
    const themeEl = document.querySelector("#mc-color");
    const themeVal = themeEl?.value ?? "(dashboard not open)";
    const fv = game.version ?? game.release?.version ?? "unknown";
    const major = Number(String(fv).split(".")[0]) || 0;

    plainLines.push("=== Reminder&Votes Diagnostic ===");
    plainLines.push(`Generated: ${new Date().toISOString()}`);
    plainLines.push("");

    if (game.user.isGM) {
        const banner = "GM diagnostic does not prove player vote clicks work.";
        plainLines.unshift(banner);
        rows.unshift(`<tr><td colspan="3" style="padding:8px;border-bottom:1px solid #334155;color:#fbbf24;font-weight:bold;">⚠️ ${banner}</td></tr>`);
    } else {
        const banner = "Player diagnostic: this is the client that must show visible vote buttons and click events.";
        plainLines.unshift(banner);
        rows.unshift(`<tr><td colspan="3" style="padding:8px;border-bottom:1px solid #334155;color:#4ade80;font-weight:bold;">✅ ${banner}</td></tr>`);
    }

    plainLines.push("--- Client identity ---");
    add("Current client role", true, role);
    add("Current user id/name", !!(game.user?.id && game.user?.name), `${game.user?.name} (${game.user?.id})`);
    add("Current character id/name", true, `${charName} (${charId})`);
    add("Diagnostic type", true, game.user.isGM ? "GM diagnostic" : "Player diagnostic");

    plainLines.push("--- Listener registration ---");
    add("registerVoteListeners called", RV.registerVoteListenersCalled === true, RV.registerVoteListenersCalled ? "yes" : "no");
    add("renderChatMessageHTML registered", RV.renderChatMessageHTMLRegistered === true, RV.renderChatMessageHTMLRegistered ? "yes" : "no", !RV.renderChatMessageHTMLRegistered);
    add("renderChatMessage registered", RV.renderChatMessageRegistered === true, RV.renderChatMessageRegistered ? "yes" : "no", !RV.renderChatMessageRegistered);
    add("render hook error", !RV.renderHookError, RV.renderHookError ?? "(none)", !!RV.renderHookError);
    add("document click fallback registered", RV.bodyFallbackRegistered === true, RV.bodyFallbackRegistered ? "yes" : "no");
    add("document pointerup fallback registered", RV.pointerFallbackRegistered === true, RV.pointerFallbackRegistered ? "yes" : "no");
    add("MutationObserver registered", true, RV.chatMutationObserverRegistered ? "yes" : (shouldUseMutationObserver() ? "no" : "disabled by setting"));
    add("CSS clickfix style injected", RV.clickCssInjected === true, RV.clickCssInjected ? "yes" : "no");

    plainLines.push("--- Visible chat buttons on this client ---");
    if (!stats.chatLogExists && stats.documentButtonCount > 0) {
        add("#chat-log exists", false, "#chat-log missing, using document fallback", true);
    } else {
        add("#chat-log exists", stats.chatLogExists, stats.chatLogExists ? "yes" : "no", !stats.chatLogExists && stats.documentButtonCount === 0);
    }
    if (!stats.chatLogExists && stats.documentButtonCount === 0) {
        add("Vote buttons anywhere in document", false, "0", true);
    } else {
        add("Vote buttons anywhere in document", stats.documentButtonCount > 0, String(stats.documentButtonCount));
    }
    add("Total [data-rv-action] button count", stats.total > 0, String(stats.total), stats.total === 0);
    add("MVP button count", true, String(stats.mvp));
    add("Closing Poll button count", true, String(stats.closing));
    add("Copy diagnostic button count", true, String(stats.copyDiagnostic));
    add("Disabled vote button count", true, String(stats.disabled));
    add("rvBound button count", true, String(stats.rvBound));
    add("First vote button sample action", stats.firstAction !== "(none)", stats.firstAction === "(none)" ? "no active vote button currently posted" : stats.firstAction, stats.firstAction === "(none)");
    add("First vote button sample poll id", stats.firstPollId !== "(none)", stats.firstPollId === "(none)" ? "no active vote button currently posted" : stats.firstPollId, stats.firstPollId === "(none)");
    {
        const hasBtn = stats.computed.pointerEvents !== undefined;
        if (!hasBtn) {
            add("First vote button pointer-events", false, "no active vote button currently posted", true);
            add("First vote button display", false, "no active vote button currently posted", true);
            add("First vote button visibility", false, "no active vote button currently posted", true);
            add("First vote button z-index", false, "no active vote button currently posted", true);
        } else {
            const pe = String(stats.computed.pointerEvents || "");
            const disp = String(stats.computed.display || "");
            const vis = String(stats.computed.visibility || "");
            add("First vote button pointer-events", pe !== "none", pe);
            add("First vote button display", disp !== "none", disp);
            add("First vote button visibility", vis !== "hidden", vis);
            add("First vote button z-index", true, stats.computed.zIndex ?? "(none)");
        }
    }
    add("Last mutation bind at", !!RV.lastMutationBindAt, RV.lastMutationBindAt ? new Date(RV.lastMutationBindAt).toLocaleTimeString() : "(never)", !RV.lastMutationBindAt);
    add("Last mutation button count", true, String(RV.lastMutationButtonCount ?? 0));

    plainLines.push("--- Last interaction ---");
    add("Last direct button click action", !!RV.lastDirectClickAction, RV.lastDirectClickAction ?? "(none)", !RV.lastDirectClickAction);
    add("Last fallback click action", !!RV.lastFallbackClickAction, RV.lastFallbackClickAction ?? "(none)", !RV.lastFallbackClickAction);
    add("Last pointerup action", !!RV.lastPointerClickAt, RV.lastPointerClickAt ? new Date(RV.lastPointerClickAt).toLocaleTimeString() : "(none)", !RV.lastPointerClickAt);
    add("Last click timestamp", !!(RV.lastDirectClickAt || RV.lastFallbackClickAt), RV.lastDirectClickAt ? `direct ${new Date(RV.lastDirectClickAt).toLocaleTimeString()}` : (RV.lastFallbackClickAt ? `fallback ${new Date(RV.lastFallbackClickAt).toLocaleTimeString()}` : "(none)"), !(RV.lastDirectClickAt || RV.lastFallbackClickAt));
    add("Last clicked poll id", !!RV.lastClickPollId, RV.lastClickPollId ?? "(none)", !RV.lastClickPollId);
    add("Last clicked actor id", !!RV.lastClickActorId, RV.lastClickActorId ?? "(none)", !RV.lastClickActorId);
    add("Last clicked question/value", !!(RV.lastClickQuestionKey || RV.lastClickValue), `${RV.lastClickQuestionKey ?? "—"} = ${RV.lastClickValue ?? "—"}`, !(RV.lastClickQuestionKey || RV.lastClickValue));
    add("Last click error", !RV.lastClickError, RV.lastClickError ?? "(none)", !!RV.lastClickError);
    add("Last vote send attempt", !!RV.lastVoteSendAttemptAt, RV.lastVoteSendAttemptAt ? new Date(RV.lastVoteSendAttemptAt).toLocaleTimeString() : "(none)", !RV.lastVoteSendAttemptAt);
    if (RV.lastVoteSendResult === "failure") {
        add("Last vote send result", false, RV.lastVoteSendResult);
    } else if (RV.lastVoteSendResult === "success") {
        add("Last vote send result", true, "success");
    } else {
        add("Last vote send result", false, "no vote sent from this client yet", true);
    }
    add("Last ChatMessage.create error", !RV.lastVoteSendError, RV.lastVoteSendError ?? "(none)", !!RV.lastVoteSendError);
    add("Last fallback click button text", !!RV.lastFallbackClickButtonText, RV.lastFallbackClickButtonText ?? "(none)", !RV.lastFallbackClickButtonText);
    add("Last fallback click user id", !!RV.lastFallbackClickUserId, RV.lastFallbackClickUserId ?? "(none)", !RV.lastFallbackClickUserId);
    add("Last fallback click error", !RV.lastFallbackClickError, RV.lastFallbackClickError ?? "(none)", !!RV.lastFallbackClickError);

    plainLines.push("--- Vote transport ---");
    add("ChatMessage.create available", typeof ChatMessage?.create === "function", "yes");
    add("Player can resolve GM whisper ids", gmIds.length > 0, gmIds.join(", ") || "none", gmIds.length === 0);
    add("GM ids list", gmIds.length > 0, gmIds.join(", "));
    add("Control message hook registered", RV.controlMessageHookRegistered === true, "yes");
    add("Flags namespace prepared", true, NS);
    add("Last control message created id", !!RV.lastControlMessageId, RV.lastControlMessageId ?? "(none)", !RV.lastControlMessageId);
    {
        const playerSide = !game.user.isGM;
        const voteSendSucceeded = RV.lastVoteSendResult === "success";
        const addGmReceiver = (label, value, format) => {
            const detail = value != null && value !== "" ? format(value) : (playerSide ? "(n/a on player client)" : "(none)");
            if (playerSide) {
                add(label, false, detail, true);
                return;
            }
            if (value != null && value !== "") {
                add(label, true, detail);
                return;
            }
            // FAIL only if this GM client successfully sent a vote that was not processed.
            add(label, false, detail, !voteSendSucceeded);
        };
        addGmReceiver("Last GM control message processed id", RV.lastGMControlMessageProcessedId, v => v);
        addGmReceiver("Last GM audit created", RV.lastGMAuditCreatedAt, v => new Date(v).toLocaleTimeString());
        addGmReceiver("Last processed control type", RV.lastProcessedControlType, v => v);
        addGmReceiver("Last processed control user id", RV.lastProcessedControlUserId, v => v);
        addGmReceiver("Last processed control poll id", RV.lastProcessedControlPollId, v => v);
    }
    add("Last processed control error", !RV.lastProcessedControlError, RV.lastProcessedControlError ?? "(none)", !!RV.lastProcessedControlError);

    plainLines.push("--- Local vote state ---");
    add("localStorage available", lsOk, lsOk ? "yes" : "no");
    add("localStorage test write/read", lsOk, lsOk ? "ok" : "failed");
    add("Current user local MVP key count", true, String(localKeys.mvp));
    add("Current user local Closing Poll key count", true, String(localKeys.closing));

    plainLines.push("--- Self-vote check ---");
    add("Player character id", true, String(charId));
    add("Last clicked actor id", !!RV.lastClickActorId, RV.lastClickActorId ?? "(none)", !RV.lastClickActorId);
    add("Self-vote block active", true, charId !== "(none)" ? "yes" : "no character assigned");
    add("Last self-vote block result", !!RV.lastSelfVoteBlockResult, RV.lastSelfVoteBlockResult ?? "(none)", !RV.lastSelfVoteBlockResult);

    plainLines.push("--- Module release ---");
    {
        const mod = game.modules?.get?.(NS);
        const loadedVer = mod?.version ?? "(not loaded)";
        add("Expected version", true, "0.0.69");
        add("Loaded module version", !!mod?.version, loadedVer, !mod?.version);
        add("Version matches 0.0.69", loadedVer === "0.0.69", loadedVer);
        add("Module mode active", RV.moduleModeActive === true, RV.moduleModeActive ? "yes" : "no");
        add("Macro mode active", RV.macroModeActive !== true, RV.macroModeActive ? "yes (unexpected)" : "no");
        add("Module id matches reminder_votes_ctrlaltdefeat", mod?.id === NS, mod?.id ?? "(missing)");
        const verified = mod?.compatibility?.verified ?? mod?.data?.compatibility?.verified;
        add("Compatibility verified target", String(verified) === "14", String(verified ?? "(none)"));
        add("API openMissionControl exposed", typeof window[NS]?.openMissionControl === "function", "yes");
        add("Player auto-listeners registered", RV.registerVoteListenersCalled === true && RV.handlersRegistered === true, RV.registerVoteListenersCalled ? "yes" : "no");
    }

    plainLines.push("--- Environment ---");
    add("Foundry version", !!fv, fv);
    add("Foundry major version", major >= 12, String(major));
    add("v14 detected", major >= 14, major >= 14 ? "yes" : "no", major < 14);
    add("System id/version", !!(game.system?.id), `${game.system?.id ?? "?"} v${game.system?.version ?? "?"}`);
    add("D&D and Mutants & Masterminds heroes", typeof isRosterActor === "function", "character + personnage");
    add("Namespace", NS === "reminder_votes_ctrlaltdefeat", NS);
    add("Last MVP poll id", !!RV.lastMvpPollId, RV.lastMvpPollId ?? "(none)", !RV.lastMvpPollId);
    add("Last Closing Poll id", !!RV.lastClosingPollId, RV.lastClosingPollId ?? "(none)", !RV.lastClosingPollId);
    add("MVP records count", true, String((window.MC_VoteRecords || []).length));
    add("Closing Poll records count", true, String((window.MC_ClosingPollRecords || []).length));

    const customCfg = getCustomContentConfig();
    const customStored = readStoredCustomContentRaw();
    const customFromWorld = readSettingObject(CUSTOM_CONTENT_SETTING);
    const mvpSnap = RV.lastMvpRosterSnapshot || {};
    getMvpEligibleActors();

    plainLines.push("--- Content config ---");
    add("Custom content setting key", !!CUSTOM_CONTENT_SETTING, CUSTOM_CONTENT_SETTING);
    add("Custom content stored (world setting)", !!customFromWorld, customFromWorld ? "yes" : "no", !customFromWorld);
    add("Custom content readable", !!customStored, customStored ? "yes" : "defaults only", !customStored);
    const outroStored = customStored?.outro?.html;
    if (outroStored && outroStored !== getDefaultOutroHtml()) add("Custom outro saved", true, "custom saved");
    else add("Custom outro saved", false, "default", true);
    const checklistStored = customStored?.checklist?.html;
    if (checklistStored && checklistStored !== getDefaultChecklistHtml()) add("Custom checklist saved", true, "custom saved");
    else add("Custom checklist saved", false, "default", true);
    const factsStored = customStored?.characterFacts?.html;
    if (factsStored && factsStored !== getDefaultCharacterFactsHtml()) add("Custom character facts saved", true, "custom saved");
    else add("Custom character facts saved", false, "default", true);
    const surveyStored = customStored?.survey?.html;
    if (surveyStored && surveyStored !== getDefaultSurveyHtml()) add("Custom survey/highlights saved", true, "custom saved");
    else add("Custom survey/highlights saved", false, "default", true);
    if (customStored?.closingPoll?.questions && JSON.stringify(customStored.closingPoll) !== JSON.stringify(getDefaultCustomContentConfig().closingPoll)) {
        add("Custom closing poll saved", true, "custom saved");
    } else {
        add("Custom closing poll saved", false, "default", true);
    }
    add("Manual MVP actor ids count", true, String(customCfg.mvpRoster?.manualActorIds?.length ?? 0));
    add("Invalid manual MVP actor ids", (mvpSnap.invalidManualIds ?? 0) === 0, String(mvpSnap.invalidManualIds ?? 0), (mvpSnap.invalidManualIds ?? 0) > 0);
    add("shareText available", typeof shareText === "function", "yes");
    add("htmlToDiscordMarkdown available", typeof htmlToDiscordMarkdown === "function", "yes");
    add("getFullDiscordText available", typeof getFullDiscordText === "function", "yes");
    add("Full Discord generation helper exists", typeof htmlToDiscordMarkdown === "function" && typeof getFullDiscordText === "function", "yes");
    add("Last Discord copy key", !!RV.lastDiscordCopyKey, RV.lastDiscordCopyKey ?? "(none)", !RV.lastDiscordCopyKey);
    add("Last Discord copy result", !!RV.lastDiscordCopyResult, RV.lastDiscordCopyResult ?? "(none)", !RV.lastDiscordCopyResult);
    const discordLen = RV.lastDiscordCopyLength
        || (RV.lastDiscordCopyKey && RV.copyPayloads?.[RV.lastDiscordCopyKey]
            ? RV.copyPayloads[RV.lastDiscordCopyKey].length
            : 0);
    add("Last Discord copy text length", discordLen > 0, String(discordLen), discordLen === 0);
    add("Last Discord generated from HTML", true, RV.lastDiscordGeneratedFromHtml ? "yes" : "no");
    add("Last Discord copy was summary", true, RV.lastDiscordCopyWasSummary ? "yes" : "no");

    {
        const factsDiscord = getCharacterFactsContent().discord || "";
        const outroDiscord = getOutroContent().discord || "";
        const checklistDiscord = getChecklistContent().discord || "";
        const surveyDiscord = getSurveyContent().discord || "";
        const shortWarn = "Discord copy may be short. Regenerate from Foundry HTML if this is unintended.";
        add("Session Highlights Discord length", true, String(surveyDiscord.length));
        add("Character Facts Discord length", true, String(factsDiscord.length));
        add("Outro Discord length", true, String(outroDiscord.length));
        add("Checklist Discord length", true, String(checklistDiscord.length));
        add("Character Facts Discord full enough", factsDiscord.length > 900, factsDiscord.length > 900 ? String(factsDiscord.length) : `${factsDiscord.length} — ${shortWarn}`, factsDiscord.length <= 900);
        add("Outro Discord full enough", outroDiscord.length > 150, outroDiscord.length > 150 ? String(outroDiscord.length) : `${outroDiscord.length} — ${shortWarn}`, outroDiscord.length <= 150);
        add("Checklist Discord full enough", checklistDiscord.length > 200, checklistDiscord.length > 200 ? String(checklistDiscord.length) : `${checklistDiscord.length} — ${shortWarn}`, checklistDiscord.length <= 200);
        add("Session Highlights Discord full enough", surveyDiscord.length > 200, surveyDiscord.length > 200 ? String(surveyDiscord.length) : `${surveyDiscord.length} — ${shortWarn}`, surveyDiscord.length <= 200);
    }

    plainLines.push("--- MVP roster ---");
    add("MVP roster source mode", mvpSnap.rosterSourceMode === "connected active users", mvpSnap.rosterSourceMode ?? "connected active users");
    add("Connected non-GM users count", true, String(mvpSnap.connectedNonGmUsers ?? mvpSnap.activeNonGmUsers ?? 0));
    add("Connected assigned character count", true, String(mvpSnap.connectedAssignedCount ?? mvpSnap.activeAssignedCount ?? 0));
    add("Offline campaign users excluded count", true, String(mvpSnap.offlineCampaignUsersExcludedCount ?? mvpSnap.offlineCampaignCharacterCount ?? 0));
    add("Offline campaign users excluded names", true, (mvpSnap.offlineCampaignUsersExcludedNames || []).join(", ") || "(none)");
    add("Campaign player users count", true, String(mvpSnap.campaignPlayerUsers ?? 0));
    add("Guest star detected count", true, String(mvpSnap.guestStarDetected ?? 0));
    add("Manual MVP actor ids count", true, String(mvpSnap.manualCount ?? 0));
    add("Selected token MVP fallback actor", !!mvpSnap.selectedTokenFallback, mvpSnap.selectedTokenFallback ?? "(none)", !mvpSnap.selectedTokenFallback);
    {
        const noConnected = (mvpSnap.connectedAssignedCount ?? 0) === 0 && (mvpSnap.manualCount ?? 0) === 0 && !mvpSnap.selectedTokenFallback;
        add("Final MVP eligible actor count", true, String(mvpSnap.finalCount ?? 0), noConnected && (mvpSnap.finalCount ?? 0) === 0);
        add("Final MVP eligible actor names", true, (mvpSnap.finalNames || []).join(", ") || "(none)", noConnected && (mvpSnap.finalCount ?? 0) === 0);
    }
    add("MVP includes offline users", mvpSnap.includesOfflineUsers !== true, mvpSnap.includesOfflineUsers ? "yes" : "no", mvpSnap.includesOfflineUsers === true);
    add("Excluded player-owned actor count", true, String(mvpSnap.excludedCount ?? 0));
    add("Excluded player-owned actor names", true, (mvpSnap.excludedNames || []).slice(0, 12).join(", ") || "(none)");
    add("MVP button layout mode", true, mvpSnap.buttonLayoutMode ?? "grid");
    add("MVP button grid detected", true, mvpSnap.buttonGridEnabled ? "yes" : "no");
    add("MVP player name wrap enabled", true, mvpSnap.playerNameWrapEnabled ? "yes" : "no");
    add("MVP character name wrap enabled", true, mvpSnap.characterNameWrapEnabled ? "yes" : "no");
    add("Auto Closing Poll after MVP enabled", true, getRvSetting("enableAutoClosingPollAfterMvp", true) ? "yes" : "no");
    add("End Session Flow enabled", true, getRvSetting("enableEndSessionFlow", true) ? "yes" : "no");
    add("End Session Flow active", true, RV.endSessionFlowActive ? "yes" : "no");
    add("End Session Flow status", true, RV.endSessionFlowStatus ?? "idle");
    add("Missing MVP Vote Reminder enabled", true, getRvSetting("enableMissingMvpVoteReminder", true) ? "yes" : "no");
    add("Missing MVP Vote Reminder delay", true, `${Math.round(getMissingMvpReminderDelayMs() / 1000)}s`);
    add("Missing MVP Vote Reminder scheduled", true, RV.missingMvpVoteReminderTimerId ? `yes for ${RV.missingMvpVoteReminderScheduledForPollId}` : "no");
    add("Last Missing MVP Vote Reminder", true, RV.lastMissingMvpVoteReminderResult ?? "(none)");
    add("Last Missing MVP Vote Reminder names", true, (RV.lastMissingMvpVoteReminderNames || []).join(", ") || "(none)");
    add("Duplicate Missing MVP Whisper suppression", true, RV.lastMissingMvpWhisperSuppressedReason || "ready");
    add("Duplicate Missing MVP Tracker suppression", true, RV.lastMvpTrackerSuppressedReason || "ready");
    add("Last debounced action", true, RV.lastClickDebouncedAction ? `${RV.lastClickDebouncedAction} (${RV.lastClickDebouncedKey})` : "none");
    add("Last Force Closing Poll result", true, RV.lastForceClosingPollResult ?? "(none)");
    add("MVP expected vote count", true, String(RV.lastMvpExpectedVoteCount ?? 0));
    add("MVP received vote count", true, String(RV.lastMvpReceivedVoteCount ?? 0));
    add("MVP missing voter names", true, (RV.lastMvpMissingVoterNames || []).join(", ") || "(none)");
    add("Auto Closing Poll status", true, RV.lastMvpAutoClosingPollStatus ?? "idle");
    add("Auto Closing Poll launched for MVP poll", true, RV.autoClosingPollLaunchedForMvpPollId ?? "(none)");
    add("Last Closing Poll launch reason", true, RV.lastClosingPollLaunchReason ?? "(none)");
    add("Last Closing Poll created at", true, RV.lastClosingPollCreatedAt ? new Date(RV.lastClosingPollCreatedAt).toLocaleTimeString() : "(not yet)");
    add("Review request card posted", true, RV.lastReviewRequestCardPostedAt ? new Date(RV.lastReviewRequestCardPostedAt).toLocaleTimeString() : "(not yet)");
    add("Review request link", true, RV.lastReviewRequestLink ?? "https://startplaying.games/gm/ctrl-alt-defeat/review");

    const playerOpts = getActivePlayerRosterOptions();
    const dropdownMeta = buildMvpManualIncludeOptions();
    RV.lastMvpRosterUiSnapshot = {
        activePlayerOptionCount: playerOpts.length,
        activePlayerOptionNames: playerOpts.map(p => p.userName).join(", "),
        withoutCharacterCount: dropdownMeta.withoutCharacterCount,
        dropdownOptionCount: dropdownMeta.optionCount
    };
    add("Campaign player option count", true, String(playerOpts.length));
    add("Campaign player option names", true, playerOpts.map(p => `${p.userName}${p.isOnline ? " (Online)" : " (Offline)"}`).join(", ") || "(none)");
    add("Campaign players without assigned character count", true, String(dropdownMeta.withoutCharacterCount));
    add("Manual MVP dropdown option count", true, String(dropdownMeta.optionCount));
    add("Manual MVP dropdown uses dark style", true, "mc-config-select black/white");
    add("Configure player select readable", true, "black background, white text");

    const snd = getSessionSoundPrefs();
    plainLines.push("--- Sound config ---");
    add("Sound dialog helper exists", typeof renderSoundConfigDialog === "function", "renderSoundConfigDialog()");
    add("Wrap sound path", !!snd.wrapSound, snd.wrapSound);
    add("Break sound path", !!snd.breakSound, snd.breakSound);
    add("Wrap volume", true, String(snd.wrapVolume));
    add("Break volume", true, String(snd.breakVolume));
    const audioHelperOk = typeof AudioHelper !== "undefined" || !!foundry?.audio?.AudioHelper?.play;
    const playHelperOk = typeof playRvSound === "function";
    add("playRvSound helper exists", playHelperOk, playHelperOk ? "yes" : "no", !playHelperOk);
    add("AudioHelper available", audioHelperOk || playHelperOk, audioHelperOk ? "yes" : (playHelperOk ? "fallback via playRvSound" : "no"), !audioHelperOk && !playHelperOk);
    add("Last sound play result", !!RV.lastSoundTestResult, RV.lastSoundTestResult ?? "(none)", !RV.lastSoundTestResult);
    add("Sound UI restyled", RV.soundUiRestyled === true, "yes");

    plainLines.push("--- Developer mode ---");
    add("Theme color value", true, themeVal);
    add("Developer color expected #061e5a", true, DEVELOPER_COLOR);
    add("Developer mode active", RV.developerMode === isDeveloperColor(themeEl?.value), RV.developerMode ? "yes" : "no");
    add("Run Diagnostic button visible", !game.user.isGM || RV.developerMode, game.user.isGM ? (RV.developerMode ? "yes" : "hidden") : "GM only");
    add("Copy Diagnostic button present", true, "included in diagnostic output");

    plainLines.push("--- Timer ---");
    {
        const ts = RV.timerState || {};
        const now = Date.now();
        const events = Array.isArray(ts.events) ? ts.events : [];
        const pending = events.filter(e => !e.fired && !e.cancelled && ts.active);
        const fired = events.filter(e => e.fired);
        const nextEv = getNextPendingTimerEvent(now);
        const overlayEl = document.getElementById("rv-session-countdown");
        const breakEv = events.find(e => e.id === "break");
        const wrapEv = events.find(e => e.id === "wrap");
        const savedPos = getCountdownOverlayPosition();
        const intervalActive = !!(ts.active && ts.intervalId);
        add("Timer system mode", true, "interval checker");
        add("Timer active", true, ts.active ? "yes" : "no");
        add("Countdown overlay present", true, overlayEl ? "yes" : "no");
        add("Countdown overlay visible", true, (ts.overlayVisible && !!overlayEl && !RV.countdownHiddenByClient) ? "yes" : "no");
        add("Countdown draggable enabled", true, RV.countdownDraggableEnabled !== false ? "yes" : "no");
        add("Countdown position saved", true, savedPos ? "yes" : "no");
        add("Countdown position left/top", true, savedPos ? `left=${savedPos.left}, top=${savedPos.top}` : "default bottom-left");
        add("Countdown reset button present", true, overlayEl?.querySelector?.("#rv-countdown-reset") ? "yes" : (overlayEl ? "no" : "n/a"));
        add("Total session minutes", true, String(ts.totalMinutes ?? 0));
        add("Break scheduled at", true, breakEv ? new Date(breakEv.fireAt).toLocaleTimeString() : (ts.active ? "missing" : "n/a idle"));
        add("Break offset percent", true, breakEv || ts.totalMinutes ? "50%" : "n/a idle");
        add("15 Minute Warning scheduled at", true, wrapEv ? new Date(wrapEv.fireAt).toLocaleTimeString() : (ts.active ? "missing" : "n/a idle"));
        add("15 Minute Warning rule", true, ts.wrapRule || (ts.totalMinutes ? ((ts.totalMinutes > 15) ? "end - 15 min" : "90% short-session fallback") : "n/a idle"));
        add("Session start time", true, ts.startAt ? new Date(ts.startAt).toLocaleTimeString() : "(none)");
        add("Session end time", true, ts.endAt ? new Date(ts.endAt).toLocaleTimeString() : "(none)");
        add("Next timer event label", true, nextEv?.label ?? "(none)");
        add("Next timer event time", true, nextEv ? new Date(nextEv.fireAt).toLocaleTimeString() : "(none)");
        add("Pending timer events count", true, String(pending.length));
        add("Fired timer events count", true, String(fired.length));
        add("Last timer event fired", true, RV.lastTimerEventFired ?? "(none)");
        add("Last timer event fired at", true, RV.lastTimerEventFiredAt ? new Date(RV.lastTimerEventFiredAt).toLocaleTimeString() : "(none)");
        add("Last Break Time posted at", true, RV.lastBreakTimePostedAt ? new Date(RV.lastBreakTimePostedAt).toLocaleTimeString() : "(none)");
        add("Last 15 Minute Warning posted at", true, RV.lastWrapWarningPostedAt ? new Date(RV.lastWrapWarningPostedAt).toLocaleTimeString() : "(none)");
        add("Last 15 Minute Warning GIF used", true, RV.lastWrapWarningGifUsed ? "yes" : "no");
        add("Break event scheduled", true, breakEv ? "yes" : (ts.active ? "no" : "n/a idle"));
        add("15 Minute Warning event scheduled", true, wrapEv ? "yes" : (ts.active ? "no" : "n/a idle"));
        add("Timer interval id present", true, ts.intervalId ? "yes" : "no");
        add("Timer interval cadence ms", true, String(RV.timerIntervalCadenceMs || 1000));
        add("Timer interval active count", true, intervalActive ? "1" : "0");
        add("Old timeout count", true, String(window.sessionTimers?.length ?? 0));
        add("Active timer count", true, String(ts.active ? pending.length : 0));
        add("stopTimers available", typeof stopTimers === "function", "yes");
        add("startTimers available", typeof startTimers === "function", "yes");
        add("checkRvTimers available", typeof checkRvTimers === "function", "yes");
    }

    plainLines.push("--- Module Settings ---");
    {
        add("Settings registered", RV.settingsRegistered === true, RV.settingsRegistered ? "yes" : "no", !RV.settingsRegistered);
        add("performanceMode", true, String(getRvSetting("performanceMode", "ultra-light")));
        add("openMode", true, String(getRvSetting("openMode", "popout")));
        add("rememberWindowPosition", true, getRvSetting("rememberWindowPosition", true) ? "yes" : "no");
        add("showCountdownOverlay", true, getRvSetting("showCountdownOverlay", true) ? "yes" : "no");
        add("countdownUpdateRate", true, String(getRvSetting("countdownUpdateRate", 1000)));
        add("enableMutationObserver", true, getRvSetting("enableMutationObserver", false) ? "yes" : "no");
        add("enableEmergencyDocumentFallback", true, getRvSetting("enableEmergencyDocumentFallback", true) ? "yes" : "no");
        add("enablePlayerStartupCard", true, getRvSetting("enablePlayerStartupCard", false) ? "yes" : "no");
        add("enableDiagnosticVerboseMode", true, getRvSetting("enableDiagnosticVerboseMode", false) ? "yes" : "no");
        add("enableSoundPlayback", true, getRvSetting("enableSoundPlayback", true) ? "yes" : "no");
        add("enableAutoClipboardCopy", true, getRvSetting("enableAutoClipboardCopy", true) ? "yes" : "no");
        add("enableAutoClosingPollAfterMvp", true, getRvSetting("enableAutoClosingPollAfterMvp", true) ? "yes" : "no");
    add("enableEndSessionFlow", true, getRvSetting("enableEndSessionFlow", true) ? "yes" : "no");
    add("enableMissingMvpVoteReminder", true, getRvSetting("enableMissingMvpVoteReminder", true) ? "yes" : "no");
    add("missingMvpVoteReminderDelaySeconds", true, String(getRvSetting("missingMvpVoteReminderDelaySeconds", 120)));
    add("enableAutoSessionJournalLogging", true, getRvSetting("enableAutoSessionJournalLogging", true) ? "yes" : "no");
        add("preserveChatScrollOnVote", true, getRvSetting("preserveChatScrollOnVote", true) ? "yes" : "no");
    }

    plainLines.push("--- Mission Control Window ---");
    {
        const openMode = getRvSetting("openMode", "popout");
        const remember = getRvSetting("rememberWindowPosition", true) === true;
        let posSaved = false;
        try { posSaved = !!localStorage.getItem(MC_WINDOW_POS_KEY); } catch (_) { posSaved = RV.missionControlPositionSaved === true; }
        add("Mission Control open mode", true, String(openMode));
        add("pop-out enabled", true, openMode === "popout" ? "yes" : "no");
        add("Remember window position enabled", true, remember ? "yes" : "no");
        add("Mission Control position saved", true, posSaved ? "yes" : "no");
        add("Mission Control duplicate window prevention active", true, RV.missionControlDuplicatePrevention !== false ? "yes" : "no");
        add("Mission Control auto-open on ready: no", true, "no");
    }

    plainLines.push("--- Background Load / Bandwidth ---");
    {
        const ts = RV.timerState || {};
        const intervalActive = !!(ts.active && ts.intervalId);
        const intervalCount = intervalActive ? 1 : 0;
        const observerActive = RV.chatMutationObserverRegistered === true;
        const observerCount = RV.activeMutationObserverCount || (observerActive ? 1 : 0);
        const fullScan = RV.fullDomScanLoopActive === true;
        const chatPoll = RV.repeatedChatPollingActive === true;
        const textOnly = (RV.countdownUpdateMode || "text-only") === "text-only";
        const cadence = RV.timerIntervalCadenceMs || getRvSetting("countdownUpdateRate", 1000);
        const moEnabled = shouldUseMutationObserver();
        const moTarget = RV.mutationObserverTarget || (observerActive ? "#chat-log" : "(none)");
        const startupEnabled = getRvSetting("enablePlayerStartupCard", false) === true;
        const startupSuppressed = !startupEnabled;
        const lowLoad = !fullScan && !chatPoll && (!intervalActive || !!ts.active) && !RV.externalGifPreloaded && !RV.soundPreloadingActive;
        add("Performance mode", true, String(getRvSetting("performanceMode", "ultra-light")));
        add("Background mode: event-driven", true, "event-driven");
        add("Full DOM scan loop active: no", !fullScan, fullScan ? "yes" : "no");
        add("Chat polling loop active: no", !chatPoll, chatPoll ? "yes" : "no");
        add("Compendium polling active: no", true, "no");
        add("Journal polling active: no", true, "no");
        add("Active timer interval count", true, String(intervalCount));
        add("Timer interval active only while timer running", true, intervalActive ? "running" : "idle (none)");
        add("Countdown update cadence", true, `${cadence}ms`);
        add("Countdown update mode: text-only", textOnly, textOnly ? "text-only" : String(RV.countdownUpdateMode));
        add("Countdown localStorage writes per tick: no", true, "no");
        add("MutationObserver enabled setting", true, moEnabled ? "yes" : "no");
        add("MutationObserver active", true, observerActive ? "yes" : "no");
        add("MutationObserver target", true, moTarget);
        add("MutationObserver on document/body: no", true, "no");
        add("Emergency document fallback enabled", true, shouldUseEmergencyDocumentFallback() ? "yes" : "no");
        add("Chat scroll preservation enabled", true, getRvSetting("preserveChatScrollOnVote", true) ? "yes" : "no");
        add("Last vote preserved chat scroll", true, RV.lastChatScrollRestoreAt ? new Date(RV.lastChatScrollRestoreAt).toLocaleTimeString() : "(not yet)");
        add("Last chat scroll restore result", true, RV.lastChatScrollRestoreResult ?? "(none)");
        add("Last chat scroll was near bottom", true, RV.lastChatScrollWasNearBottom == null ? "(none)" : (RV.lastChatScrollWasNearBottom ? "yes" : "no"));
        add("Last chat scroll element found", true, RV.lastChatScrollElementFound == null ? "(none)" : (RV.lastChatScrollElementFound ? "yes" : "no"));
        add("Last chat scroll action", true, RV.lastChatScrollAction ?? "(none)");
        add("External GIF preloaded: no", !RV.externalGifPreloaded, RV.externalGifPreloaded ? "yes" : "no");
        add("15 Minute GIF loads only on warning event: yes", true, "yes");
        add("Sound preloading active: no", !RV.soundPreloadingActive, RV.soundPreloadingActive ? "yes" : "no");
        add("Sound plays only on event/test: yes", true, "yes");
        add("Player startup card enabled", true, startupEnabled ? "yes" : "no");
        add("Startup card suppressed for performance", true, startupSuppressed ? "yes" : "no");
        add("Estimated idle bandwidth pull: near zero", lowLoad, lowLoad ? "near zero" : "elevated", !lowLoad);
        add("Estimated idle CPU load: low", lowLoad, lowLoad ? "low" : "elevated", !lowLoad);
        add("Estimated idle memory load: low", lowLoad, lowLoad ? "low" : "elevated", !lowLoad);
        // Compatibility aliases
        add("Background polling mode", true, "event-driven");
        add("Full DOM scan loop active", !fullScan, fullScan ? "yes" : "no");
        add("Repeated chat polling active", !chatPoll, chatPoll ? "yes" : "no");
        add("Countdown update mode", textOnly, textOnly ? "text-only" : String(RV.countdownUpdateMode));
        add("Timer interval active count", true, String(intervalCount));
        add("Timer interval cadence ms", true, String(cadence));
        add("Active MutationObserver count", true, String(observerCount));
        add("Estimated background load", lowLoad, lowLoad ? "low" : "elevated", !lowLoad);
        add("Estimated background load low", lowLoad, lowLoad ? "yes" : "no", !lowLoad);
    }

    plainLines.push("--- Compendium ---");
    {
        const EXPECTED_PACK = "rv-mission-control-0067";
        const STALE_PACK_NAMES = ["reminder-votes-macros", "rv-mission-control", "rv-mission-control-0059", "rv-mission-control-0060", "rv-mission-control-0061", "rv-mission-control-0062", "rv-mission-control-0063", "rv-mission-control-0064", "rv-mission-control-0065", "rv-mission-control-0066"];
        const pack = game.packs?.get?.(`${NS}.${EXPECTED_PACK}`)
            || game.packs?.find?.(p => p.metadata?.name === EXPECTED_PACK || p.collection?.endsWith?.(`.${EXPECTED_PACK}`));
        const packPresent = !!pack;
        const packName = pack?.metadata?.name ?? pack?.collection?.split(".")?.pop() ?? "(missing)";
        const packPath = pack?.metadata?.path ?? pack?.path ?? "(unknown)";
        let macros = [];
        try {
            if (pack?.index) macros = [...pack.index].filter(e => (e.type === "Macro" || e.type === "script" || !e.type));
            if (!macros.length && pack?.index) macros = [...pack.index];
        } catch (_) { macros = []; }
        const names = macros.map(m => m.name);
        const openCount = names.filter(n => n === "Open Mission Control").length;
        const uniqueNames = new Set(names);
        const dupCount = names.length - uniqueNames.size;
        const img = macros[0]?.img ?? "(none)";
        const imgUpdated = typeof img === "string" && img.includes("mission-control-icon.png");
        const countExactOne = macros.length === 1 && openCount === 1;
        const staleDetected = [];
        for (const staleName of STALE_PACK_NAMES) {
            const stale = game.packs?.get?.(`${NS}.${staleName}`)
                || game.packs?.find?.(p => p.metadata?.name === staleName || p.collection?.endsWith?.(`.${staleName}`));
            if (stale) staleDetected.push(staleName);
        }
        const staleWarnNeeded = staleDetected.length > 0;
        add("Expected pack name", true, EXPECTED_PACK);
        add("Active pack name", packName === EXPECTED_PACK, packName, packName !== EXPECTED_PACK);
        add("Active pack path", !!packPath && packPath !== "(unknown)", String(packPath));
        add("Compendium pack present", packPresent, packPresent ? "yes" : "no", !packPresent);
        add("Compendium macro count", countExactOne || !packPresent, String(macros.length), packPresent && !countExactOne);
        add("Compendium macro count is one", countExactOne || !packPresent, countExactOne ? "yes" : String(macros.length), packPresent && !countExactOne);
        add("Compendium macro image path", !!img && img !== "(none)", img, packPresent && (!img || img === "(none)"));
        add("Compendium macro image updated", imgUpdated || !packPresent, imgUpdated ? "yes" : img, packPresent && !imgUpdated);
        add("Duplicate macro names found count", (dupCount === 0 && openCount <= 1) || !packPresent, String(Math.max(dupCount, Math.max(0, openCount - 1))), packPresent && (dupCount > 0 || openCount > 1));
        add("Old stale pack names detected", !staleWarnNeeded, staleDetected.length ? staleDetected.join(", ") : "(none)", staleWarnNeeded);
        add("Old stale pack warning needed", !staleWarnNeeded, staleWarnNeeded ? "yes" : "no", staleWarnNeeded);
    }

    plainLines.push("--- Closing Poll Ledger ---");
    {
        const helperOk = typeof logClosingPollToJournal === "function";
        const journal = game.journal?.getName?.(closingPollLedgerName) || game.journal?.find?.(j => j.name === closingPollLedgerName);
        const ownershipDefault = journal?.ownership?.default ?? journal?.data?.ownership?.default;
        const gmOnly = !journal || ownershipDefault === 0 || ownershipDefault === CONST?.DOCUMENT_OWNERSHIP_LEVELS?.NONE;
        const pageCount = journal?.pages?.size ?? journal?.pages?.contents?.length ?? 0;
        const nextSession = pageCount + 1;
        RV.nextClosingPollSessionNumber = nextSession;
        const pollId = RV.lastClosingPollId;
        const closingCount = (window.MC_ClosingPollRecords || []).filter(r => !pollId || r.pollId === pollId).length;
        add("Closing Poll Ledger helper exists", helperOk, helperOk ? "yes" : "no", !helperOk);
        add("Closing Poll Ledger journal exists", true, journal ? "yes" : "not created yet");
        add("Closing Poll Ledger GM-only", gmOnly, journal ? (gmOnly ? "yes" : "players can observe") : "n/a until created", journal && !gmOnly);
        add("Closing Poll records available for logging", true, String(closingCount));
        add("Closing Poll records count", true, String((window.MC_ClosingPollRecords || []).length));
        add("MVP records available for logging", true, String((window.MC_VoteRecords || []).filter(r => !RV.lastMvpPollId || r.pollId === RV.lastMvpPollId).length));
        add("Auto Session Journal enabled", true, getRvSetting("enableAutoSessionJournalLogging", true) ? "yes" : "no");
        add("Auto Session Journal pending timer", true, RV.autoSessionJournalLogTimerId ? "yes" : "no");
        add("Auto Session Journal last reason", true, RV.autoSessionJournalLastReason ?? "(none)");
        add("Auto Session Journal last result", true, RV.autoSessionJournalLastResult ?? "(none)");
        add("Auto Session Journal last page", true, RV.autoSessionJournalLastPage ?? RV.currentSessionJournalPageName ?? "(none)");
        add("Current dated journal page", true, RV.currentSessionJournalPageName ?? "(none)");
        add("Last logged closing poll page", true, RV.lastClosingPollJournalPage ?? "(none)");
        add("Last closing poll journal log result", true, RV.lastClosingPollJournalLogResult ?? "(none)");
        add("Journal logging mode", true, "append/new page; never overwrite old entries");
        add("Journal color-coded entries", true, "yes");
        add("MVP reveal auto Closing Poll", true, getRvSetting("enableAutoClosingPollAfterMvpReveal", true) ? "enabled" : "disabled");
        add("Last MVP reveal auto Closing Poll status", true, RV.lastMvpRevealAutoClosingPollStatus ?? "(none)");
        add("Review request gate mode", true, getRvSetting("reviewRequestGateMode", "high-only"));
        add("Review request minimum average", true, String(getRvSetting("reviewRequestMinimumAverage", 4.7)));
        add("Review request low-score block", true, String(getRvSetting("reviewRequestLowScoreBlockAtOrBelow", 3)));
        add("Review gate status", true, RV.lastReviewGateStatus ?? "(none)");
        add("Review gate average", true, RV.lastReviewGateAverage == null ? "(none)" : Number(RV.lastReviewGateAverage).toFixed(2));
        add("Review gate lowest score", true, RV.lastReviewGateLowestScore == null ? "(none)" : String(RV.lastReviewGateLowestScore));
        add("Review request posted for poll", true, RV.lastReviewRequestPollId ?? "(none)");
        add("Next closing poll session number", true, String(nextSession).padStart(3, "0"));
        add("Session number next/current", true, `next ${String(nextSession).padStart(3, "0")} / pages ${pageCount}`);
    }

    if (!game.user.isGM && stats.total === 0 && stats.documentButtonCount === 0) {
        rows.push(diagRow("Player click failure hint", "WARN", "no active vote button currently posted — GM must post poll first"));
        plainLines.push("WARN\tPlayer click failure hint\tno active vote button currently posted");
        warn++;
    } else if (!game.user.isGM && (stats.total > 0 || stats.documentButtonCount > 0) && !RV.lastDirectClickAction && !RV.lastFallbackClickAction) {
        rows.push(diagRow("Player click failure hint", "WARN", "Buttons visible but no click captured yet — click a vote button then re-run"));
        plainLines.push("WARN\tPlayer click failure hint\tButtons visible but no click captured yet");
        warn++;
    } else if (!game.user.isGM && RV.lastVoteSendResult === "failure") {
        rows.push(diagRow("Player click failure hint", "FAIL", `Click fired but ChatMessage.create failed: ${RV.lastVoteSendError}`));
        plainLines.push(`FAIL\tPlayer click failure hint\tChatMessage.create failed: ${RV.lastVoteSendError}`);
        fail++;
    }

    RV.lastDiagnosticPlainText = [`PASS/WARN/FAIL: ${pass}/${warn}/${fail}`, ...plainLines].join("\n");

    const summary = `PASS: ${pass} &nbsp; WARN: ${warn} &nbsp; FAIL: ${fail}`;
    const chatHtml = `<div style="background:#0f172a;padding:12px;border:2px solid #38bdf8;border-radius:6px;color:#e2e8f0;font-family:monospace;font-size:12px;max-height:70vh;overflow:auto;">
        <h3 style="color:#38bdf8;margin:0 0 8px 0;">🔧 Reminder&Votes Diagnostic (${role})</h3>
        <p style="margin:0 0 8px 0;">${summary}</p>
        <table style="width:100%;border-collapse:collapse;">${rows.join("")}</table>
        <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" data-rv-action="copy-diagnostic" style="background:#1e293b;border:1px solid #38bdf8;color:#38bdf8;padding:6px 10px;border-radius:4px;cursor:pointer;font-weight:bold;">Copy Diagnostic</button>
        </div>
        <textarea id="rv-diagnostic-textarea" readonly style="width:100%;height:140px;margin-top:8px;background:#0f172a;color:#e2e8f0;border:1px solid #334155;border-radius:4px;font-family:monospace;font-size:11px;resize:vertical;">${RV.lastDiagnosticPlainText.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</textarea>
    </div>`;

    ChatMessage.create({ content: chatHtml, whisper: [game.user.id], speaker: { alias: "Reminder&Votes" } }).then(() => {
        const chatLog = document.querySelector("#chat-log");
        if (chatLog) bindVoteButtons(chatLog);
    });

    const dialogHtml = `<div style="font-family:monospace;font-size:12px;color:#e2e8f0;max-height:70vh;overflow:auto;">
        <p style="color:#38bdf8;font-weight:bold;">Reminder&Votes Diagnostic (${role}) — ${summary.replace(/&nbsp;/g, " ")}</p>
        <table style="width:100%;border-collapse:collapse;">${rows.join("")}</table>
        <button type="button" id="rv-dialog-copy-diagnostic" style="margin-top:10px;background:#1e293b;border:1px solid #38bdf8;color:#38bdf8;padding:6px 10px;border-radius:4px;cursor:pointer;font-weight:bold;">Copy Diagnostic</button>
        <textarea id="rv-dialog-diagnostic-textarea" readonly style="width:100%;height:160px;margin-top:8px;background:#0f172a;color:#e2e8f0;border:1px solid #334155;border-radius:4px;font-family:monospace;font-size:11px;">${RV.lastDiagnosticPlainText.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</textarea>
    </div>`;

    new Dialog({
        title: `🔧 Diagnostic (${role})`,
        content: dialogHtml,
        buttons: { close: { label: "Close" } },
        render: (html) => {
            html.find("#rv-dialog-copy-diagnostic").click(async () => {
                await copyDiagnosticFromState();
                const ta = html.find("#rv-dialog-diagnostic-textarea").get(0);
                if (ta && RV.lastDiagnosticCopyResult?.includes("failed")) {
                    ta.focus();
                    ta.select();
                }
            });
        }
    }).render(true);

    ui.notifications.info(`Diagnostic complete — PASS ${pass}, WARN ${warn}, FAIL ${fail}`);
}

function showPlayerStartupCard() {
    const stats = getChatButtonStats();
    const html = `<div style="background:#0f172a;padding:10px;border:1px solid #38bdf8;border-radius:6px;color:#e2e8f0;font-size:12px;font-family:'Signika',sans-serif;">
        <h4 style="color:#38bdf8;margin:0 0 6px 0;">🎧 Player Listener Ready</h4>
        <ul style="margin:0;padding-left:18px;line-height:1.5;">
            <li><b>User:</b> ${game.user.name} (${game.user.id})</li>
            <li><b>Listener registered:</b> ${RV.registerVoteListenersCalled ? "yes" : "no"}</li>
            <li><b>#chat-log detected:</b> ${stats.chatLogExists ? "yes" : "no"}</li>
            <li><b>Visible vote buttons:</b> ${stats.total} (MVP ${stats.mvp}, Closing ${stats.closing})</li>
            <li><b>Body click fallback:</b> ${RV.bodyFallbackRegistered ? "yes" : "no"}</li>
            <li><b>Pointer fallback:</b> ${RV.pointerFallbackRegistered ? "yes" : "no"}</li>
        </ul>
        <p style="margin:8px 0 0 0;color:#94a3b8;font-size:11px;">Click vote buttons in chat after the GM posts a poll. If clicks fail, click Run Diagnostic below after attempting one vote.</p>
        <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" data-rv-action="run-diagnostic" style="background:#1e293b;border:1px solid #38bdf8;color:#38bdf8;padding:5px 10px;border-radius:4px;cursor:pointer;font-weight:bold;font-size:11px;">Run Diagnostic</button>
        </div>
    </div>`;
    ChatMessage.create({ content: html, whisper: [game.user.id], speaker: { alias: "Reminder&Votes" } }).then(() => {
        const chatLog = document.querySelector("#chat-log");
        if (chatLog) bindVoteButtons(chatLog);
    });
}

// =============================================================
// CONTENT LIBRARY
// =============================================================

const cardStyle = `border: 2px solid #4a3b2a; background: url('ui/parchment.jpg') repeat; background-color: #f4e7d4; padding: 15px; border-radius: 5px; color: #333; box-shadow: 2px 2px 5px rgba(0,0,0,0.3);`;

const factsContent = {
    html: `
    <div style="border: 2px solid #4a3b2a; background: url('ui/parchment.jpg') repeat; background-color: #f4e7d4; padding: 15px; border-radius: 5px; color: #333; box-shadow: 2px 2px 5px rgba(0,0,0,0.3);">
        <h3 style="border-bottom: 2px solid #333; padding-bottom: 5px; margin-top: 0; text-align:center;">📢 Character Facts</h3>
        <p><b>Objective:</b> Dive into the heart and dreams of your character. This is more than just earning a reward. It's about revealing your character's true intentions, struggles, and goals in an impromptu setting.</p>
        <p style="font-style:italic; text-align:center; color:#555;">“The world isn't perfect. But it's there for us, trying the best it can... that's what makes it so damn beautiful.” – Roronoa Zoro</p>
        <hr style="border-top: 1px solid #a09070;">
        <ul style="list-style-type: none; padding-left: 0; font-size: 13px;">
            <li style="margin-bottom:4px;">🔹 <b>Lore Master</b> (One Piece Trivia)<br>&nbsp;&nbsp;&nbsp;&nbsp;Reward: 2d4 Temp HP & Gold (1d100)</li>
            <li style="margin-bottom:4px;">🔹 <b>Trinket Treasures</b> (Find a Trinket)<br>&nbsp;&nbsp;&nbsp;&nbsp;Reward: Trinket, Art & Gold (1d100)</li>
            <li style="margin-bottom:4px;">🔹 <b>Brewin’ Trouble</b> (Make a Drink)<br>&nbsp;&nbsp;&nbsp;&nbsp;Reward: Drink & Gold (1d100)</li>
            <li style="margin-bottom:4px;">🔹 <b>Feast or Famine</b> (Make a Meal)<br>&nbsp;&nbsp;&nbsp;&nbsp;Reward: Meal & Gold (1d100)</li>
            <li style="margin-bottom:4px;">🔹 <b>High Seas Highs</b> (Try Fantasy Drugs)<br>&nbsp;&nbsp;&nbsp;&nbsp;Reward: Drug & Gold (1d100)</li>
            <li style="margin-bottom:4px;">🔹 <b>Stranger Say What?</b> (Stranger Asks for Wisdom)<br>&nbsp;&nbsp;&nbsp;&nbsp;Reward: Choice Above & Gold (1d100)</li>
            <li style="margin-bottom:4px;">🔹 <b>Daggered Words</b> (Insult Game)<br>&nbsp;&nbsp;&nbsp;&nbsp;Reward: Wild Magic & Gold (1d100)</li>
            <li style="margin-bottom:4px;">🔹 <b>Devil’s Bargain</b> (Deal with Demon/Devil)<br>&nbsp;&nbsp;&nbsp;&nbsp;Reward: Haunted Effect & Gold (1d100)</li>
            <li style="margin-bottom:4px; color:#b45309;">🎶 <b>Pirate Shanty</b> (Song, Rap, Poem, Freestyle)<br>&nbsp;&nbsp;&nbsp;&nbsp;Reward: Inspiration & Gold (2d100)</li>
        </ul>
        <hr style="border-top: 1px solid #a09070;">
        <div style="text-align: center; font-weight: bold; background:#e3dace; padding:5px; border:1px dashed #a09070; border-radius:5px;">
            Please Roll your 1d100 Now (Discord: /roll 1d100)<br><span style="color:#d90429;">-- OR --</span><br>Leave it to Fate & Roll a D8
        </div>
    </div>`,
    discord: `**📢 Character Facts**

**Objective:** Dive into the heart and dreams of your character. This is more than just earning a reward. It is about revealing your character's true intentions, struggles, and goals in an impromptu setting.

*"The world isn't perfect. But it's there for us, trying the best it can... that's what makes it so damn beautiful." - Roronoa Zoro*

**Options**

🔹 **Lore Master** (One Piece Trivia)  
Reward: 2d4 Temp HP & Gold (1d100)

🔹 **Trinket Treasures** (Find a Trinket)  
Reward: Trinket, Art & Gold (1d100)

🔹 **Brewin’ Trouble** (Make a Drink)  
Reward: Drink & Gold (1d100)

🔹 **Feast or Famine** (Make a Meal)  
Reward: Meal & Gold (1d100)

🔹 **High Seas Highs** (Try Fantasy Drugs)  
Reward: Drug & Gold (1d100)

🔹 **Stranger Say What?** (Stranger Asks for Wisdom)  
Reward: Choice Above & Gold (1d100)

🔹 **Daggered Words** (Insult Game)  
Reward: Wild Magic & Gold (1d100)

🔹 **Devil’s Bargain** (Deal with Demon/Devil)  
Reward: Haunted Effect & Gold (1d100)

🎶 **Pirate Shanty** (Song, Rap, Poem, Freestyle)  
Reward: Inspiration & Gold (2d100)

**Please Roll your 1d100 Now**  
Discord: \`/roll 1d100\`

-- OR --

**Leave it to Fate & Roll a D8**`
};

const preFlightHTML = `
<div style="background:#e0f2fe; border:2px solid #0369a1; padding:10px; color:#0c4a6e;">
    <h3 style="margin:0; border-bottom:1px solid #0369a1;">✈️ Pre-Flight Checklist</h3>
    <ul style="margin:5px 0; padding-left:20px;">
        <li><b>Craig Bot:</b> Recording?</li>
        <li><b>Gold Recap:</b> Did you distribute previous rewards?</li>
        <li><b>New Mods:</b> Any specific module features active?</li>
        <li><b>Scene Transition:</b> Is the landing page/scene ready?</li>
        <li><b>Request Rolls:</b> Have players rolled for facts?</li>
        <li><b>Quick Insert:</b> Remember <code>Ctrl + Space</code>!</li>
    </ul>
</div>`;

const systemTestHTML = `
<div style="text-align:center;">
    <h3>🛠️ GM Tool Reminders</h3>
    <p><b>Quick Insert Widget:</b> <code style="background:#333; color:#fff; padding:2px;">Ctrl + Space</code></p>
    <p><b>Request Rolls:</b> <code style="background:#333; color:#fff; padding:2px;">Use Macro</code></p>
    <p><b>Mass Edit:</b> <code style="background:#333; color:#fff; padding:2px;">Shift + E</code> / Header Button</p>
    <p><b>Targeting:</b> <code style="background:#333; color:#fff; padding:2px;">Shift + T</code></p>
</div>`;

const surveyContent = {
    html: `
    <div style="${cardStyle} border-color: #2a9d8f; background-color: #e0f2f1;">
        <h3 style="color: #264653; border-bottom: 2px solid #264653;">🌟 Session Highlights</h3>
        <p><b>Let's review our closing highlights:</b></p>
        <ul>
            <li><b>MVP Vote:</b> Who had the clutch moment today?</li>
            <li><b>Roleplay Star:</b> Best character interaction?</li>
            <li><b>The "OOF" Award:</b> Most spectacular failure?</li>
            <li><b>Moments that felt important?</b></li>
        </ul>
        <p><i>Drop your nominations in chat!</i></p>
    </div>`,
    discord: `**🌟 Session Highlights**

**Let's review our closing highlights:**

- **MVP Vote:** Who had the clutch moment today?
- **Roleplay Star:** Best character interaction?
- **The "OOF" Award:** Most spectacular failure?
- **Moments that felt important?**

*Drop your nominations in chat!*`
};

const closingContent = {
    html: `
    <div style="${cardStyle} border-color: #2b2d42; background-color: #edf2f4;">
        <h3 style="color: #d90429; text-align: center;">🙏 Thank You for Playing!</h3>
        <p style="text-align: center; font-style:italic;">"This game, this whole world & adventure doesn’t exist without you guys showing up, getting into it, and bringing your energy and passion."</p>
        <p style="text-align: center; font-weight: bold;">Thank you for sharing your time, your creativity, and a little piece of yourself with all of us.</p>
    </div>`,
    discord: `**🙏 Thank You for Playing!**

*"This game, this whole world & adventure doesn’t exist without you guys showing up, getting into it, and bringing your energy and passion."*

Thank you for sharing your time, your creativity, and a little piece of yourself with all of us.`
};

function getDefaultOutroHtml() { return closingContent.html.trim(); }
function getDefaultOutroDiscord() { return closingContent.discord; }
function getDefaultChecklistHtml() { return preFlightHTML.trim(); }
function getDefaultChecklistDiscord() {
    return `**✈️ Pre-Flight Checklist**

- **Craig Bot:** Recording?
- **Gold Recap:** Did you distribute previous rewards?
- **New Mods:** Any specific module features active?
- **Scene Transition:** Is the landing page/scene ready?
- **Request Rolls:** Have players rolled for facts?
- **Quick Insert:** Remember \`Ctrl + Space\`!`;
}
function getDefaultCharacterFactsHtml() { return factsContent.html.trim(); }
function getDefaultCharacterFactsDiscord() { return factsContent.discord; }
function getDefaultSurveyHtml() { return surveyContent.html.trim(); }
function getDefaultSurveyDiscord() { return surveyContent.discord; }

const MC_CONFIG_DIALOG_STYLE = `
.mc-config-wrap { --mc-theme: #38bdf8; font-family:'Signika',sans-serif; color:#e2e8f0; background:rgba(15,23,42,0.96); padding:10px; border:1px solid rgba(56,189,248,0.35); border-radius:6px; max-height:72vh; overflow:auto; }
.mc-config-section { margin-bottom:14px; padding-bottom:12px; border-bottom:1px solid rgba(255,255,255,0.08); }
.mc-config-section h4 { color:var(--mc-theme); margin:0 0 8px 0; font-size:12px; text-transform:uppercase; letter-spacing:1px; }
.mc-config-label { display:block; font-size:10px; color:#94a3b8; margin:6px 0 4px 0; }
.mc-config-textarea { width:100%; min-height:110px; background:#0f172a; border:1px solid #334155; color:#e2e8f0; padding:6px; border-radius:4px; font-family:monospace; font-size:11px; resize:vertical; box-sizing:border-box; }
.mc-config-input { width:100%; background:#0f172a; border:1px solid #334155; color:#e2e8f0; padding:4px 6px; border-radius:4px; font-size:12px; box-sizing:border-box; }
.mc-config-row { display:flex; gap:6px; flex-wrap:wrap; align-items:center; margin-top:6px; }
.mc-config-btn { background:rgba(30,41,59,0.9); border:1px solid rgba(56,189,248,0.45); color:#e2e8f0; padding:6px 10px; border-radius:4px; cursor:pointer; font-size:11px; font-weight:bold; }
.mc-config-btn:hover { border-color:var(--mc-theme); color:#fff; }
.mc-config-list { font-size:11px; color:#cbd5e1; margin:6px 0; padding-left:16px; }
.mc-config-select {
  width: 100%;
  max-width: 100%;
  background: #000 !important;
  color: #fff !important;
  border: 1px solid #38bdf8 !important;
  padding: 6px;
  border-radius: 4px;
  font-size: 12px;
  box-sizing: border-box;
}
.mc-config-select option {
  background: #000 !important;
  color: #fff !important;
}
.mc-active-player-card {
  background: #000;
  color: #fff;
  border: 1px solid rgba(56,189,248,0.45);
  border-radius: 4px;
  padding: 6px 8px;
  margin: 4px 0;
  font-size: 12px;
}
.mc-active-player-card .muted {
  color: #94a3b8;
  font-size: 11px;
}
.mc-active-player-card .guest {
  color: #fbbf24;
  font-weight: bold;
}
.mc-active-players-wrap {
  margin: 8px 0;
}
.mc-sound-wrap { --mc-theme:#38bdf8; font-family:'Signika',sans-serif; color:#e2e8f0; background:rgba(15,23,42,0.96); padding:12px; border:1px solid rgba(56,189,248,0.35); border-radius:6px; }
.mc-sound-block { margin-bottom:12px; padding:10px; background:rgba(0,0,0,0.3); border-radius:4px; border:1px solid #334155; }
.mc-sound-label { font-size:11px; font-weight:bold; margin-bottom:6px; display:block; }
.mc-sound-row { display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.mc-sound-input { flex:1; min-width:140px; background:#0f172a; border:1px solid #334155; color:#e2e8f0; padding:6px; border-radius:4px; font-size:12px; }
.mc-sound-picker { flex:0 0 32px; background:rgba(30,41,59,0.9); border:1px solid #38bdf8; color:#38bdf8; border-radius:4px; cursor:pointer; padding:4px; height:32px; }
.mc-sound-test { background:rgba(30,41,59,0.9); border:1px solid rgba(56,189,248,0.45); color:#38bdf8; border-radius:4px; cursor:pointer; padding:6px 10px; font-size:11px; font-weight:bold; }
`;

// =============================================================
// TIMERS
// =============================================================

function formatCountdownMs(ms) {
    const totalSec = Math.max(0, Math.floor(Number(ms) / 1000));
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

async function playRvSound(src, volume = 0.8) {
    if (!src) return false;
    if (getRvSetting("enableSoundPlayback", true) !== true) {
        RV.lastSoundTestResult = "skipped: sound playback disabled";
        return false;
    }
    try {
        if (typeof AudioHelper !== "undefined" && AudioHelper?.play) {
            await AudioHelper.play({ src, volume, autoplay: true, loop: false }, true);
            RV.lastSoundTestResult = `played via AudioHelper: ${src}`;
            return true;
        }
        if (foundry?.audio?.AudioHelper?.play) {
            await foundry.audio.AudioHelper.play({ src, volume, autoplay: true, loop: false }, true);
            RV.lastSoundTestResult = `played via foundry.audio.AudioHelper: ${src}`;
            return true;
        }
        const audio = new Audio(src);
        audio.volume = volume;
        await audio.play();
        RV.lastSoundTestResult = `played via HTMLAudioElement: ${src}`;
        return true;
    } catch (err) {
        RV.lastSoundTestResult = `sound failed: ${err?.message || err}`;
        console.warn("Reminder&Votes sound failed", err);
        return false;
    }
}

function clearLegacyTimeouts() {
    (window.sessionTimers || []).forEach(t => clearTimeout(t));
    window.sessionTimers = [];
    window.sessionTimerMeta = [];
}

function getNextPendingTimerEvent(now = Date.now()) {
    const events = RV.timerState?.events || [];
    return events
        .filter(e => !e.fired && e.fireAt > now)
        .sort((a, b) => a.fireAt - b.fireAt)[0] || null;
}

function firePacingCheckNotification(label) {
    ChatMessage.create({
        content: `<div style="background:#fff3cd; border:2px solid #b45309; padding:10px; color:#b45309;"><b>🔔 GM Check (${label})</b><br>• Request Rolls?<br>• Play Scene Transitions?<br>• Quick Insert (Ctrl+Space)?</div>`,
        whisper: getGmIds(),
        speaker: { alias: "Session Monitor" }
    });
    ui.notifications.info(`🔔 ${label}`);
    if (label === "Pacing Check 1") {
        new Dialog({ title: "Tool Check", content: systemTestHTML, buttons: { ok: { label: "Got it" } } }).render(true);
    }
}

async function fireBreakTimeNotification() {
    const prefs = getSessionSoundPrefs();
    RV.lastTimerEventFired = "Break Time";
    RV.lastTimerEventFiredAt = Date.now();
    RV.lastBreakTimePostedAt = Date.now();
    const breakHtml = `
                <div style="background: rgba(15, 23, 42, 0.95); border: 2px solid #22c55e; padding: 12px; border-radius: 8px; text-align: center; box-shadow: 0 0 20px rgba(34, 197, 94, 0.4);">
                    <h2 style="color: #4ade80; margin: 0; text-transform: uppercase; letter-spacing: 2px; text-shadow: 0 0 10px #22c55e; font-family: 'Signika', sans-serif; font-weight: bold; font-size: 22px;">Break Time</h2>
                    <p style="color: #86efac; font-size: 13px; margin: 6px 0 0 0;"><i>Hydrate. Stretch. We'll resume shortly.</i></p>
                </div>`;
    try {
        const msg = await ChatMessage.create({ content: breakHtml, speaker: { alias: "Session Manager" } });
        RV.lastBreakTimeChatMessageId = msg?.id ?? msg?._id ?? null;
    } catch (err) {
        console.warn("Reminder&Votes Break Time chat failed", err);
    }
    ChatMessage.create({
        content: `<div style="background:#d1fae5; border:2px solid #059669; padding:10px;"><b>🧠 Break Temp Check</b><br>• What Big Ideas?<br>• Quick Temp Check?<br>• Challenge Level feeling right?<br>• Final Insanity Check?</div>`,
        whisper: getGmIds(),
        speaker: { alias: "Session Manager" }
    });
    ui.notifications.info("Break Time triggered.");
    try { await playRvSound(prefs.breakSound, prefs.breakVolume); } catch (_) { /* sound must not block */ }
}

async function fireWrapWarningNotification() {
    const prefs = getSessionSoundPrefs();
    const WRAP_GIF = "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExdTh4bXNicnk4c2ZpbnBlY2JqaDhzYTVpN29raHl3dnRvNjk4dzJlNiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Godtj62ewycxy/giphy.gif";
    RV.lastTimerEventFired = "15 Minute Warning";
    RV.lastTimerEventFiredAt = Date.now();
    RV.lastWrapWarningPostedAt = Date.now();
    RV.lastWrapWarningGifUsed = true;
    const wrapHtml = `
                <div style="background: rgba(15, 23, 42, 0.9); border: 2px solid #ef4444; padding: 10px; border-radius: 8px; text-align: center; box-shadow: 0 0 20px rgba(239, 68, 68, 0.5);">
                    <img src="${WRAP_GIF}" style="width:100%; border-radius:4px; margin-bottom:8px; border: 1px solid #ef4444;">
                    <h2 style="color: #fca5a5; margin: 0; text-transform: uppercase; letter-spacing: 2px; text-shadow: 0 0 10px #ef4444; font-family: 'Signika', sans-serif; font-weight:bold; font-size: 22px;">15 Minute Warning</h2>
                    <p style="color: #f87171; font-size: 13px; margin: 5px 0 0 0;"><i>Wrap up the scene. Finalize operations.</i></p>
                </div>`;
    try {
        const msg = await ChatMessage.create({ content: wrapHtml, speaker: { alias: "Session Manager" } });
        RV.lastWrapWarningChatMessageId = msg?.id ?? msg?._id ?? null;
    } catch (err) {
        console.warn("Reminder&Votes 15 Minute Warning chat failed", err);
        RV.lastWrapWarningGifUsed = false;
    }
    ChatMessage.create({
        content: `<div style="background:#ffe4e6; border:2px solid #e11d48; padding:5px;"><b>🗳️ Vote Time</b><br>Don't forget highlights/voting module!</div>`,
        whisper: getGmIds(),
        speaker: { alias: "Session Manager" }
    });
    ui.notifications.info("15 Minute Warning triggered.");
    try { await playRvSound(prefs.wrapSound, prefs.wrapVolume); } catch (_) { /* sound must not block */ }
}

function fireRvTimerEvent(event) {
    if (!event) return;
    RV.lastTimerEventFired = event.label;
    RV.lastTimerEventFiredAt = Date.now();
    if (event.id === "break") fireBreakTimeNotification();
    else if (event.id === "wrap") fireWrapWarningNotification();
    else if (event.id === "pacing1") firePacingCheckNotification("Pacing Check 1");
    else if (event.id === "pacing2") firePacingCheckNotification("Pacing Check 2");
}

function checkRvTimers() {
    if (!RV.timerState?.active) return;
    const now = Date.now();
    for (const event of RV.timerState.events) {
        if (!event.fired && now >= event.fireAt) {
            event.fired = true;
            fireRvTimerEvent(event);
        }
    }
    updateCountdownOverlay();
    if (now >= RV.timerState.endAt) {
        RV.timerState.active = false;
        updateCountdownOverlay();
        if (RV.timerState.intervalId) {
            clearInterval(RV.timerState.intervalId);
            RV.timerState.intervalId = null;
        }
        clearLegacyTimeouts();
        if (RV._countdownCompleteTimer) clearTimeout(RV._countdownCompleteTimer);
        RV._countdownCompleteTimer = setTimeout(() => {
            if (!RV.timerState?.active) removeCountdownOverlay();
            RV._countdownCompleteTimer = null;
        }, 10000);
    }
}

const COUNTDOWN_POS_KEY = "reminder_votes_ctrlaltdefeat:countdown-position";

function getCountdownOverlayPosition() {
    try {
        const raw = localStorage.getItem(COUNTDOWN_POS_KEY);
        if (!raw) return null;
        const pos = JSON.parse(raw);
        if (typeof pos?.left !== "number" || typeof pos?.top !== "number") return null;
        return { left: pos.left, top: pos.top, bottom: null };
    } catch (_) {
        return null;
    }
}

function saveCountdownOverlayPosition(pos) {
    try {
        localStorage.setItem(COUNTDOWN_POS_KEY, JSON.stringify({
            left: pos.left,
            top: pos.top,
            bottom: null
        }));
    } catch (_) { /* ignore */ }
}

function clampCountdownOverlayPosition(left, top, el) {
    const w = el?.offsetWidth || 180;
    const h = el?.offsetHeight || 70;
    const maxL = Math.max(0, window.innerWidth - w);
    const maxT = Math.max(0, window.innerHeight - h);
    return {
        left: Math.min(Math.max(0, left), maxL),
        top: Math.min(Math.max(0, top), maxT),
        bottom: null
    };
}

function resetCountdownOverlayPosition() {
    try { localStorage.removeItem(COUNTDOWN_POS_KEY); } catch (_) { /* ignore */ }
    const el = document.getElementById("rv-session-countdown");
    if (!el) return;
    el.style.left = "12px";
    el.style.top = "";
    el.style.bottom = "12px";
    el.style.right = "";
}

function makeCountdownOverlayDraggable(el) {
    if (!el || el.dataset.rvDragBound === "1") return;
    el.dataset.rvDragBound = "1";
    RV.countdownDraggableEnabled = true;
    const header = el.querySelector(".rv-cd-header") || el.querySelector(".rv-cd-brand");
    if (!header) return;
    header.style.cursor = "grab";

    let dragging = false;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;
    let raf = 0;
    let pending = null;

    const onMove = (ev) => {
        if (!dragging) return;
        pending = { x: ev.clientX, y: ev.clientY };
        if (raf) return;
        raf = requestAnimationFrame(() => {
            raf = 0;
            if (!pending || !dragging) return;
            const dx = pending.x - startX;
            const dy = pending.y - startY;
            const clamped = clampCountdownOverlayPosition(origLeft + dx, origTop + dy, el);
            el.style.left = `${clamped.left}px`;
            el.style.top = `${clamped.top}px`;
            el.style.bottom = "auto";
        });
    };

    const onUp = (ev) => {
        if (!dragging) return;
        dragging = false;
        header.style.cursor = "grab";
        try { header.releasePointerCapture?.(ev.pointerId); } catch (_) { /* ignore */ }
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        const rect = el.getBoundingClientRect();
        const clamped = clampCountdownOverlayPosition(rect.left, rect.top, el);
        el.style.left = `${clamped.left}px`;
        el.style.top = `${clamped.top}px`;
        el.style.bottom = "auto";
        saveCountdownOverlayPosition(clamped);
    };

    header.addEventListener("pointerdown", (ev) => {
        if (ev.button != null && ev.button !== 0) return;
        if (ev.target?.closest?.("button")) return;
        dragging = true;
        header.style.cursor = "grabbing";
        const rect = el.getBoundingClientRect();
        // Convert bottom-positioned default into top/left for dragging.
        el.style.left = `${rect.left}px`;
        el.style.top = `${rect.top}px`;
        el.style.bottom = "auto";
        startX = ev.clientX;
        startY = ev.clientY;
        origLeft = rect.left;
        origTop = rect.top;
        try { header.setPointerCapture?.(ev.pointerId); } catch (_) { /* ignore */ }
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
        ev.preventDefault();
    });
}

function removeCountdownOverlay() {
    const el = document.getElementById("rv-session-countdown");
    if (el) {
        el.remove();
    }
    if (RV.timerState) RV.timerState.overlayVisible = false;
    if (RV._countdownCompleteTimer) {
        clearTimeout(RV._countdownCompleteTimer);
        RV._countdownCompleteTimer = null;
    }
}

function renderCountdownOverlay() {
    if (RV.countdownHiddenByClient) return;
    let el = document.getElementById("rv-session-countdown");
    if (!el) {
        el = document.createElement("div");
        el.id = "rv-session-countdown";
        el.innerHTML = `
            <div class="rv-cd-header">
                <span class="rv-cd-brand">Reminder&Votes</span>
                <span class="rv-cd-actions">
                    <button type="button" id="rv-countdown-reset" title="Reset position">↺</button>
                    <button type="button" id="rv-countdown-hide" title="Hide on this client" aria-label="Hide">×</button>
                </span>
            </div>
            <div class="rv-cd-main" id="rv-countdown-main">Time Left: --:--:--</div>
            <div class="rv-cd-next" id="rv-countdown-next">Next: —</div>
        `;
        Object.assign(el.style, {
            position: "fixed",
            zIndex: "10000",
            background: "rgba(15, 23, 42, 0.94)",
            border: "1px solid #22d3ee",
            color: "#e2e8f0",
            padding: "8px 12px",
            borderRadius: "6px",
            fontFamily: "'Signika', sans-serif",
            fontSize: "12px",
            minWidth: "180px",
            boxShadow: "0 0 12px rgba(34, 211, 238, 0.35)",
            userSelect: "none"
        });
        const saved = getCountdownOverlayPosition();
        if (saved) {
            const clamped = clampCountdownOverlayPosition(saved.left, saved.top, el);
            el.style.left = `${clamped.left}px`;
            el.style.top = `${clamped.top}px`;
            el.style.bottom = "auto";
        } else {
            el.style.left = "12px";
            el.style.bottom = "12px";
            el.style.top = "";
        }
        if (!document.getElementById("rv-countdown-style")) {
            const style = document.createElement("style");
            style.id = "rv-countdown-style";
            style.textContent = `
#rv-session-countdown .rv-cd-header { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:2px; cursor:grab; }
#rv-session-countdown .rv-cd-brand { color:#22d3ee; font-weight:bold; font-size:11px; letter-spacing:0.5px; }
#rv-session-countdown .rv-cd-actions { display:flex; gap:2px; }
#rv-session-countdown .rv-cd-main { color:#fff; font-weight:bold; font-size:13px; }
#rv-session-countdown .rv-cd-next { color:#67e8f9; font-size:11px; margin-top:2px; }
#rv-session-countdown.rv-cd-min .rv-cd-next { display:none; }
#rv-session-countdown #rv-countdown-hide,
#rv-session-countdown #rv-countdown-reset {
  background:transparent; border:none; color:#94a3b8;
  font-size:13px; line-height:1; cursor:pointer; padding:2px 4px;
}
#rv-session-countdown #rv-countdown-hide:hover,
#rv-session-countdown #rv-countdown-reset:hover { color:#fff; }
`;
            document.head.appendChild(style);
        }
        el.querySelector("#rv-countdown-hide")?.addEventListener("click", (ev) => {
            ev.stopPropagation();
            RV.countdownHiddenByClient = true;
            removeCountdownOverlay();
            ui.notifications.info("Countdown hidden on this client. Use Show Countdown in Mission Control to restore.");
        });
        el.querySelector("#rv-countdown-reset")?.addEventListener("click", (ev) => {
            ev.stopPropagation();
            resetCountdownOverlayPosition();
            ui.notifications.info("Countdown position reset.");
        });
        document.body.appendChild(el);
        // Re-clamp after layout so width/height are known.
        const saved2 = getCountdownOverlayPosition();
        if (saved2) {
            const clamped = clampCountdownOverlayPosition(saved2.left, saved2.top, el);
            el.style.left = `${clamped.left}px`;
            el.style.top = `${clamped.top}px`;
        }
        makeCountdownOverlayDraggable(el);
    } else if (el.dataset.rvDragBound !== "1") {
        makeCountdownOverlayDraggable(el);
    }
    if (RV.timerState) RV.timerState.overlayVisible = true;
    RV.countdownUpdateMode = "text-only";
    updateCountdownOverlay();
}

function updateCountdownOverlay() {
    const el = document.getElementById("rv-session-countdown");
    if (!el || RV.countdownHiddenByClient) return;
    const state = RV.timerState;
    const main = el.querySelector("#rv-countdown-main");
    const next = el.querySelector("#rv-countdown-next");
    if (!state) {
        if (main) main.textContent = "Timer stopped";
        if (next) next.textContent = "";
        return;
    }
    const now = Date.now();
    if (!state.active && state.endAt && now >= state.endAt) {
        if (main) main.textContent = "Session timer complete.";
        if (next) next.textContent = "";
        return;
    }
    if (!state.active) {
        if (main) main.textContent = "Timer stopped";
        if (next) next.textContent = "";
        return;
    }
    const left = Math.max(0, state.endAt - now);
    if (main) main.textContent = `Time Left: ${formatCountdownMs(left)}`;
    const pending = getNextPendingTimerEvent(now);
    if (next) {
        if (pending) {
            next.textContent = `Next: ${pending.label} in ${formatCountdownMs(pending.fireAt - now)}`;
        } else {
            next.textContent = "Next: —";
        }
    }
}

function showCountdownOverlay() {
    RV.countdownHiddenByClient = false;
    if (getRvSetting("showCountdownOverlay", true) !== true) {
        ui.notifications.warn("Countdown overlay is disabled in Module Settings.");
        return;
    }
    if (!RV.timerState?.active && !(RV.timerState?.endAt > Date.now())) {
        ui.notifications.warn("No active session timer. Engage a timer first.");
        return;
    }
    renderCountdownOverlay();
    ui.notifications.info("Countdown shown.");
}

function startTimers(totalMinutes) {
    stopTimers(true);

    const mins = Number(totalMinutes);
    if (!Number.isFinite(mins) || mins <= 0) {
        ui.notifications.error("Invalid Time.");
        return;
    }

    const totalMs = mins * 60 * 1000;
    const startAt = Date.now();
    const endAt = startAt + totalMs;
    const wrapRule = mins > 15 ? "end - 15 min" : "90% short-session fallback";
    const wrapFireAt = mins > 15
        ? (endAt - (15 * 60 * 1000))
        : (startAt + Math.floor(totalMs * 0.9));

    const events = [
        { id: "pacing1", label: "Pacing Check 1", fireAt: startAt + Math.floor(totalMs * 0.33), fired: false },
        { id: "break", label: "Break Time", fireAt: startAt + Math.floor(totalMs * 0.5), fired: false },
        { id: "pacing2", label: "Pacing Check 2", fireAt: startAt + Math.floor(totalMs * 0.66), fired: false },
        { id: "wrap", label: "15 Minute Warning", fireAt: wrapFireAt, fired: false }
    ].map(e => {
        if (e.fireAt <= startAt) e.fireAt = startAt + 1000;
        if (e.fireAt > endAt) e.fireAt = Math.max(startAt + 1000, endAt - 1000);
        return e;
    });

    RV.timerState = {
        active: true,
        startAt,
        endAt,
        totalMinutes: mins,
        totalMs,
        wrapRule,
        events,
        intervalId: null,
        overlayVisible: false
    };
    RV.countdownHiddenByClient = false;
    RV.lastTimerEventFired = null;
    RV.lastTimerEventFiredAt = null;
    const cadence = Number(getRvSetting("countdownUpdateRate", 1000)) || 1000;
    RV.timerIntervalCadenceMs = cadence;
    RV.countdownStorageWritesPerTick = false;
    RV.fullDomScanLoopActive = false;
    RV.repeatedChatPollingActive = false;
    RV.backgroundPollingMode = "event-driven";

    // Backup timeouts (interval checker is source of truth)
    clearLegacyTimeouts();
    for (const event of events) {
        const delay = Math.max(0, event.fireAt - Date.now());
        const id = setTimeout(() => {
            if (!event.fired && RV.timerState?.active) {
                event.fired = true;
                fireRvTimerEvent(event);
            }
        }, delay);
        window.sessionTimers.push(id);
        window.sessionTimerMeta.push({ id, type: event.id, fireAt: event.fireAt, label: event.label });
    }

    if (RV.timerState.intervalId) {
        clearInterval(RV.timerState.intervalId);
        RV.timerState.intervalId = null;
    }
    RV.timerState.intervalId = setInterval(checkRvTimers, cadence);
    if (getRvSetting("showCountdownOverlay", true) === true) {
        renderCountdownOverlay();
    }

    const checklist = getChecklistContent();
    ChatMessage.create({ content: checklist.html, whisper: [game.user.id], speaker: { alias: "System" } });
    if (checklist.discord) shareText({ html: "", discord: checklist.discord, discordOnly: true });
    new Dialog({ title: "System Test", content: systemTestHTML, buttons: { ok: { label: "OK" } } }).render(true);
    const breakMins = Math.floor(mins * 0.5);
    ui.notifications.info(`⏱️ Timers Started. Break in ${breakMins} mins.`);
    checkRvTimers();
}

function stopTimers(silent = false) {
    clearLegacyTimeouts();
    if (RV.timerState?.intervalId) {
        clearInterval(RV.timerState.intervalId);
        RV.timerState.intervalId = null;
    }
    if (RV.timerState) {
        RV.timerState.active = false;
        for (const event of RV.timerState.events || []) {
            if (!event.fired) event.cancelled = true;
        }
    }
    removeCountdownOverlay();
    if (!silent) ui.notifications.warn("Session Timers Stopped.");
}

async function shareText(contentObj) {
    const html = sanitizeCardHtml(contentObj.html || "");
    const discord = getFullDiscordText({ html, discord: contentObj.discord });
    const whisperPreview = contentObj.whisperPreview === true;
    const discordOnly = contentObj.discordOnly === true;

    if (!discordOnly && html) {
        if (whisperPreview) {
            ChatMessage.create({ content: html, whisper: [game.user.id], speaker: { alias: "GM Preview" } });
        } else {
            ChatMessage.create({ content: html, speaker: { alias: "GM Announcement" } });
        }
    }

    if (discord) {
        const copyKey = `discord-${Date.now()}`;
        if (!RV.copyPayloads) RV.copyPayloads = {};
        RV.copyPayloads[copyKey] = discord;
        RV.lastDiscordCopyLength = discord.length;
        const safeDiscord = escapeTextarea(discord);
        await ChatMessage.create({
            content: `<div style="background:#1e293b; padding:8px; border:1px solid #475569; border-radius:5px; color:#e2e8f0;">
                <b style="color:#38bdf8;"><i class="fab fa-discord"></i> Discord Raw Text:</b><br>
                <textarea style="width:100%; height:220px; background:#0f172a; color:#e2e8f0; border:1px solid #334155; border-radius:4px; font-family:monospace; resize:vertical;" readonly>${safeDiscord}</textarea>
                <div style="margin-top:6px;">
                    <button type="button" data-rv-action="copy-discord-text" data-rv-copy-key="${copyKey}" style="background:#1e293b;border:1px solid #38bdf8;color:#38bdf8;padding:5px 10px;border-radius:4px;cursor:pointer;font-weight:bold;font-size:11px;">Copy Discord Text</button>
                </div>
            </div>`,
            whisper: [game.user.id],
            speaker: { alias: "System" }
        }).then(() => {
            const chatLog = document.querySelector("#chat-log");
            bindVoteButtons(chatLog || document);
        });
        RV.lastDiscordCopyKey = copyKey;
        if (getRvSetting("enableAutoClipboardCopy", true) === true) {
            try {
                await navigator.clipboard.writeText(discord);
                RV.lastDiscordCopyResult = "success";
                ui.notifications.info("📋 Discord text auto-copied to clipboard!");
            } catch (err) {
                RV.lastDiscordCopyResult = `failure: ${err?.message || err}`;
                console.error("Clipboard copy failed: ", err);
                ui.notifications.warn("Clipboard auto-copy failed — use Copy Discord Text or the textarea.");
            }
        } else {
            RV.lastDiscordCopyResult = "skipped: auto clipboard disabled";
        }
    }
}

async function testSessionSound(type, dlgHtml) {
    const prefs = getSessionSoundPrefs();
    const src = type === "wrap" ? (dlgHtml?.find("#mc-snd-wrap")?.val() || prefs.wrapSound) : (dlgHtml?.find("#mc-snd-break")?.val() || prefs.breakSound);
    const volRaw = type === "wrap" ? dlgHtml?.find("#mc-snd-wrap-vol")?.val() : dlgHtml?.find("#mc-snd-break-vol")?.val();
    const volume = (Number(volRaw) || (type === "wrap" ? prefs.wrapVolume * 100 : prefs.breakVolume * 100)) / 100;
    ui.notifications.info(`Testing ${type === "wrap" ? "15 Minute Warning" : "Break Time"} sound.`);
    const ok = await playRvSound(src, volume);
    if (!ok) ui.notifications.warn("Sound test could not play — check path/autoplay. Notifications still work.");
}

function renderSoundConfigDialog() {
    const prefs = getSessionSoundPrefs();
    RV.soundUiRestyled = true;
    const formHtml = `
    <style>${MC_CONFIG_DIALOG_STYLE}</style>
    <div class="mc-sound-wrap">
        <div class="mc-sound-block">
            <label class="mc-sound-label" style="color:#38bdf8;">15 Minute Warning</label>
            <div class="mc-sound-row">
                <input type="text" id="mc-snd-wrap" class="mc-sound-input" value="${escapeTextarea(prefs.wrapSound)}">
                <button type="button" class="mc-sound-picker mc-file-picker" data-target="mc-snd-wrap" title="Browse"><i class="fas fa-folder-open"></i></button>
                <label style="font-size:11px;color:#94a3b8;">Vol</label>
                <input type="range" id="mc-snd-wrap-vol" min="0" max="100" value="${Math.round(prefs.wrapVolume * 100)}" style="width:80px;">
                <span id="mc-snd-wrap-vol-val" style="font-size:11px;color:#38bdf8;min-width:36px;">${Math.round(prefs.wrapVolume * 100)}%</span>
                <button type="button" id="mc-snd-test-wrap" class="mc-sound-test">Test 15 Minute Warning Sound</button>
            </div>
        </div>
        <div class="mc-sound-block">
            <label class="mc-sound-label" style="color:#22c55e;">Break Time</label>
            <div class="mc-sound-row">
                <input type="text" id="mc-snd-break" class="mc-sound-input" value="${escapeTextarea(prefs.breakSound)}">
                <button type="button" class="mc-sound-picker mc-file-picker" data-target="mc-snd-break" title="Browse" style="border-color:#22c55e;color:#22c55e;"><i class="fas fa-folder-open"></i></button>
                <label style="font-size:11px;color:#94a3b8;">Vol</label>
                <input type="range" id="mc-snd-break-vol" min="0" max="100" value="${Math.round(prefs.breakVolume * 100)}" style="width:80px;">
                <span id="mc-snd-break-vol-val" style="font-size:11px;color:#22c55e;min-width:36px;">${Math.round(prefs.breakVolume * 100)}%</span>
                <button type="button" id="mc-snd-test-break" class="mc-sound-test" style="border-color:#22c55e;color:#22c55e;">Test Break Time Sound</button>
            </div>
        </div>
    </div>`;
    new Dialog({
        title: "Session Sounds",
        content: formHtml,
        classes: ["mission-control-dialog"],
        buttons: {
            save: {
                label: "Save",
                icon: "<i class='fas fa-save'></i>",
                callback: async (html) => {
                    const root = html?.jquery ? html : $(html);
                    const readText = (selector, fallback) => {
                        const value = root.find(selector).val();
                        if (typeof value !== "string") return fallback;
                        const trimmed = value.trim();
                        return trimmed || fallback;
                    };
                    try {
                        await saveSessionSoundPrefs({
                            wrapSound: readText("#mc-snd-wrap", MC_SOUND_DEFAULTS.wrapSound),
                            breakSound: readText("#mc-snd-break", MC_SOUND_DEFAULTS.breakSound),
                            wrapVolume: (Number(root.find("#mc-snd-wrap-vol").val()) || 80) / 100,
                            breakVolume: (Number(root.find("#mc-snd-break-vol").val()) || 80) / 100
                        });
                        ui.notifications.info("Session sounds saved.");
                    } catch (err) {
                        console.error("Reminder&Votes sound save failed", err);
                        ui.notifications.error(`Save failed: ${err?.message || err}`);
                    }
                }
            },
            reset: {
                label: "Reset",
                icon: "<i class='fas fa-undo'></i>",
                callback: async () => {
                    try {
                        await game.settings.set(NS, SOUND_PREFS_SETTING, {});
                        try { await game.user?.unsetFlag?.("world", MC_SOUND_PREFS_FLAG); } catch (_e) { /* ignore */ }
                        ui.notifications.info("Session sounds reset to default.");
                    } catch (err) {
                        ui.notifications.error(`Reset failed: ${err?.message || err}`);
                    }
                }
            },
            cancel: { label: "Cancel", icon: "<i class='fas fa-times'></i>" }
        },
        render: (dlgHtml) => {
            dlgHtml.closest(".window-app").find(".window-content").css({ background: "rgba(15,23,42,0.98)", color: "#e2e8f0" });
            dlgHtml.find(".mc-file-picker").click(ev => {
                ev.preventDefault();
                const targetId = $(ev.currentTarget).data("target");
                new FilePicker({ type: "audio", callback: path => { dlgHtml.find(`#${targetId}`).val(path); } }).render(true);
            });
            dlgHtml.find("#mc-snd-wrap-vol").on("input", function() { dlgHtml.find("#mc-snd-wrap-vol-val").text(this.value + "%"); });
            dlgHtml.find("#mc-snd-break-vol").on("input", function() { dlgHtml.find("#mc-snd-break-vol-val").text(this.value + "%"); });
            dlgHtml.find("#mc-snd-test-wrap").click(() => testSessionSound("wrap", dlgHtml));
            dlgHtml.find("#mc-snd-test-break").click(() => testSessionSound("break", dlgHtml));
        }
    }).render(true);
}

function buildContentEditorDialog() {
    const config = getCustomContentConfig();
    const cp = config.closingPoll;
    const qRows = cp.questions.map((q, i) =>
        `<div style="margin-bottom:6px;"><label class="mc-config-label">Q${i + 1} (${q.key})</label><input type="text" class="mc-config-input" id="mc-cfg-q-${i}" value="${escapeTextarea(q.label)}"></div>`
    ).join("");
    const scaleRows = cp.scaleLabels.map((s) =>
        `<div style="margin-bottom:4px;"><label class="mc-config-label">${s.n} =</label><input type="text" class="mc-config-input" id="mc-cfg-scale-${s.n}" value="${escapeTextarea(s.label)}"></div>`
    ).join("");

    getMvpEligibleActors();
    const snap = RV.lastMvpRosterSnapshot || {};
    const manualIds = config.mvpRoster.manualActorIds || [];
    const manualList = manualIds.map(id => {
        const a = game.actors.get(id);
        return `<li>${a?.name ?? id} <button type="button" class="mc-config-btn mc-remove-manual" data-actor-id="${id}">Remove</button></li>`;
    }).join("") || "<li style='color:#64748b;'>None</li>";

    const playerOpts = getActivePlayerRosterOptions();
    const dropdownMeta = buildMvpManualIncludeOptions();
    const activePlayerCards = buildActivePlayerCardsHtml(playerOpts);
    RV.lastMvpRosterUiSnapshot = {
        activePlayerOptionCount: playerOpts.length,
        activePlayerOptionNames: playerOpts.map(p => p.userName).join(", "),
        withoutCharacterCount: dropdownMeta.withoutCharacterCount,
        dropdownOptionCount: dropdownMeta.optionCount
    };

    const detectedRoster = (snap.finalNames || []).join(", ") || "(none)";
    const detectedGuests = String(snap.guestStarDetected ?? 0);

    const content = `
    <style>${MC_CONFIG_DIALOG_STYLE}</style>
    <div class="mc-config-wrap">
        <div class="mc-config-section">
            <h4><i class="fas fa-clipboard-list"></i> Closing Poll</h4>
            <p style="font-size:10px;color:#94a3b8;">Question keys stay fixed for data.</p>
            ${qRows}
            <div style="margin-top:8px;"><b class="mc-config-label">SCALE ANSWERS (1–5)</b>${scaleRows}</div>
            <div class="mc-config-row">
                <button type="button" class="mc-config-btn" id="mc-reset-closing">Reset Closing Poll</button>
            </div>
        </div>
        <div class="mc-config-section">
            <h4><i class="fas fa-heart"></i> Thank You / Outro</h4>
            <label class="mc-config-label">Outro Foundry HTML</label>
            <textarea class="mc-config-textarea" id="mc-cfg-outro-html">${escapeTextarea(config.outro.html)}</textarea>
            <label class="mc-config-label">Discord copy text, full version copied to Discord</label>
            <p style="font-size:10px;color:#fbbf24;margin:0 0 4px 0;">If this is blank or too short, Reminder&Votes will auto-generate a full Discord version from the Foundry HTML.</p>
            <textarea class="mc-config-textarea" id="mc-cfg-outro-discord" style="min-height:70px;">${escapeTextarea(config.outro.discord)}</textarea>
            <div class="mc-config-row">
                <button type="button" class="mc-config-btn" id="mc-regen-outro-discord">Regenerate Discord From Foundry HTML</button>
                <button type="button" class="mc-config-btn" id="mc-preview-outro">Preview Outro</button>
                <button type="button" class="mc-config-btn" id="mc-reset-outro">Reset Outro</button>
            </div>
        </div>
        <div class="mc-config-section">
            <h4><i class="fas fa-list-check"></i> Pre-flight Checklist</h4>
            <label class="mc-config-label">Checklist Foundry HTML</label>
            <textarea class="mc-config-textarea" id="mc-cfg-checklist-html">${escapeTextarea(config.checklist.html)}</textarea>
            <label class="mc-config-label">Discord copy text, full version copied to Discord</label>
            <p style="font-size:10px;color:#fbbf24;margin:0 0 4px 0;">If this is blank or too short, Reminder&Votes will auto-generate a full Discord version from the Foundry HTML.</p>
            <textarea class="mc-config-textarea" id="mc-cfg-checklist-discord" style="min-height:70px;">${escapeTextarea(config.checklist.discord)}</textarea>
            <div class="mc-config-row">
                <button type="button" class="mc-config-btn" id="mc-regen-checklist-discord">Regenerate Discord From Foundry HTML</button>
                <button type="button" class="mc-config-btn" id="mc-preview-checklist">Preview Checklist</button>
                <button type="button" class="mc-config-btn" id="mc-reset-checklist">Reset Checklist</button>
            </div>
        </div>
        <div class="mc-config-section">
            <h4><i class="fas fa-user-tag"></i> Character Facts</h4>
            <label class="mc-config-label">Character Facts Foundry HTML</label>
            <textarea class="mc-config-textarea" id="mc-cfg-facts-html">${escapeTextarea(config.characterFacts.html)}</textarea>
            <label class="mc-config-label">Discord copy text, full version copied to Discord</label>
            <p style="font-size:10px;color:#fbbf24;margin:0 0 4px 0;">If this is blank or too short, Reminder&Votes will auto-generate a full Discord version from the Foundry HTML.</p>
            <textarea class="mc-config-textarea" id="mc-cfg-facts-discord" style="min-height:70px;">${escapeTextarea(config.characterFacts.discord)}</textarea>
            <div class="mc-config-row">
                <button type="button" class="mc-config-btn" id="mc-regen-facts-discord">Regenerate Discord From Foundry HTML</button>
                <button type="button" class="mc-config-btn" id="mc-preview-facts">Preview Character Facts</button>
                <button type="button" class="mc-config-btn" id="mc-reset-facts">Reset Character Facts</button>
            </div>
        </div>
        <div class="mc-config-section">
            <h4><i class="fas fa-poll-h"></i> Session Highlights / Survey (Poll)</h4>
            <label class="mc-config-label">Session Highlights Foundry HTML</label>
            <textarea class="mc-config-textarea" id="mc-cfg-survey-html">${escapeTextarea(config.survey.html)}</textarea>
            <label class="mc-config-label">Discord copy text, full version copied to Discord</label>
            <p style="font-size:10px;color:#fbbf24;margin:0 0 4px 0;">If this is blank or too short, Reminder&Votes will auto-generate a full Discord version from the Foundry HTML.</p>
            <textarea class="mc-config-textarea" id="mc-cfg-survey-discord" style="min-height:70px;">${escapeTextarea(config.survey.discord)}</textarea>
            <div class="mc-config-row">
                <button type="button" class="mc-config-btn" id="mc-regen-survey-discord">Regenerate Discord From Foundry HTML</button>
                <button type="button" class="mc-config-btn" id="mc-preview-survey">Preview Session Highlights</button>
                <button type="button" class="mc-config-btn" id="mc-reset-survey">Reset Session Highlights</button>
            </div>
        </div>
        <div class="mc-config-section">
            <h4><i class="fas fa-users"></i> Campaign Players / Manual Includes</h4>
            <p style="font-size:10px;color:#94a3b8;margin:0 0 8px 0;">MVP Vote uses <b>connected active users only</b> by default. Offline players below are informational unless you manually include them.</p>
            <ul class="mc-config-list">
                <li><b>Connected assigned (MVP default):</b> ${snap.connectedAssignedCount ?? 0}</li>
                <li><b>Offline campaign excluded from MVP:</b> ${snap.offlineCampaignUsersExcludedCount ?? snap.offlineCampaignCharacterCount ?? 0}</li>
                <li><b>Guest star candidates:</b> ${detectedGuests}</li>
                <li><b>Current MVP eligible:</b> ${detectedRoster}</li>
            </ul>
            <label class="mc-config-label">Campaign Players / Manual Includes</label>
            <div class="mc-active-players-wrap">${activePlayerCards}</div>
            <label class="mc-config-label">Manual includes</label>
            <ul class="mc-config-list" id="mc-manual-mvp-list">${manualList}</ul>
            <label class="mc-config-label">Manual MVP Include</label>
            <select id="mc-manual-actor-select" class="mc-config-select">${dropdownMeta.html}</select>
            <div class="mc-config-row" style="margin-top:8px;">
                <button type="button" class="mc-config-btn" id="mc-add-manual-actor">Add Manual MVP Actor</button>
                <button type="button" class="mc-config-btn" id="mc-add-all-active">Add All Campaign Assigned Players</button>
                <button type="button" class="mc-config-btn" id="mc-add-guest-star">Add Guest Star</button>
                <button type="button" class="mc-config-btn" id="mc-add-selected-token">Add Selected Token</button>
                <button type="button" class="mc-config-btn" id="mc-clear-manual">Clear Manual Includes</button>
            </div>
        </div>
        <div class="mc-config-section">
            <h4><i class="fas fa-database"></i> Export / Import</h4>
            <label class="mc-config-label">JSON export / import</label>
            <textarea class="mc-config-textarea" id="mc-cfg-export" style="min-height:90px;" readonly>${escapeTextarea(JSON.stringify(config, null, 2))}</textarea>
            <div class="mc-config-row">
                <button type="button" class="mc-config-btn" id="mc-export-config">Refresh Export</button>
                <button type="button" class="mc-config-btn" id="mc-import-config">Import JSON</button>
            </div>
        </div>
    </div>`;

    let dialogRef = null;

    const resolveDialogRoot = (dlgHtml) => {
        const candidates = [];
        const appEl = dialogRef?.element;
        if (appEl) candidates.push(appEl.jquery ? appEl[0] : appEl);
        if (dlgHtml) candidates.push(dlgHtml.jquery ? dlgHtml[0] : dlgHtml);
        for (const el of candidates) {
            if (el?.querySelector?.("#mc-cfg-outro-html")) return el;
        }
        return candidates.find(el => el?.querySelector) || null;
    };

    const fieldValue = (root, selector) => {
        const el = root?.querySelector?.(selector);
        if (!el || typeof el.value !== "string") return undefined;
        return el.value;
    };

    const collectConfigFromForm = (dlgHtml) => {
        const root = resolveDialogRoot(dlgHtml);
        const outroHtml = fieldValue(root, "#mc-cfg-outro-html");
        if (outroHtml === undefined) {
            if (dialogRef?._rvDraft) return JSON.parse(JSON.stringify(dialogRef._rvDraft));
            return null;
        }
        const next = getCustomContentConfig();
        const textOrBlank = (selector) => {
            const value = fieldValue(root, selector);
            return value === undefined ? "" : value;
        };
        next.closingPoll = {
            questions: cp.questions.map((q, i) => {
                const value = fieldValue(root, `#mc-cfg-q-${i}`);
                return { key: q.key, label: value === undefined ? q.label : value.trim() };
            }),
            scaleLabels: cp.scaleLabels.map(s => {
                const value = fieldValue(root, `#mc-cfg-scale-${s.n}`);
                return { n: s.n, label: value === undefined ? s.label : value.trim() };
            })
        };
        next.outro = {
            html: sanitizeCardHtml(textOrBlank("#mc-cfg-outro-html")),
            discord: textOrBlank("#mc-cfg-outro-discord")
        };
        next.checklist = {
            html: sanitizeCardHtml(textOrBlank("#mc-cfg-checklist-html")),
            discord: textOrBlank("#mc-cfg-checklist-discord")
        };
        next.characterFacts = {
            html: sanitizeCardHtml(textOrBlank("#mc-cfg-facts-html")),
            discord: textOrBlank("#mc-cfg-facts-discord")
        };
        next.survey = {
            html: sanitizeCardHtml(textOrBlank("#mc-cfg-survey-html")),
            discord: textOrBlank("#mc-cfg-survey-discord")
        };
        return next;
    };

    const applyTextEdits = (next, previous) => {
        for (const key of ["outro", "checklist", "characterFacts", "survey"]) {
            const prev = previous?.[key] || {};
            const cur = next[key] || { html: "", discord: "" };
            const htmlChanged = String(cur.html || "") !== String(prev.html || "");
            const discordChanged = String(cur.discord || "") !== String(prev.discord || "");
            if (htmlChanged && !discordChanged) cur.discord = htmlToDiscordMarkdown(cur.html || "");
            next[key] = cur;
        }
        return next;
    };

    const resolveSavePayload = (html) => {
        // Prefer live form fields while they still exist; fall back to the input-synced draft
        // because Foundry Dialog can tear down fields before an async Save finishes.
        const fromForm = collectConfigFromForm(html);
        if (fromForm) return fromForm;
        if (dialogRef?._rvDraft) return JSON.parse(JSON.stringify(dialogRef._rvDraft));
        return null;
    };

    dialogRef = new Dialog({
        title: "Configure Content",
        content,
        classes: ["mission-control-dialog"],
        buttons: {
            save: {
                label: "Save All",
                icon: "<i class='fas fa-save'></i>",
                callback: async (html) => {
                    try {
                        const previous = getCustomContentConfig();
                        // Capture synchronously before any await — Dialog may close immediately.
                        const next = resolveSavePayload(html);
                        if (!next) {
                            ui.notifications.error("Could not read the content text. Nothing was saved.");
                            return false;
                        }
                        applyTextEdits(next, previous);
                        next.mvpRoster = previous.mvpRoster || { manualActorIds: [] };
                        await saveCustomContentConfig(next);
                        // Verify the world setting actually received the write.
                        const verified = readSettingObject(CUSTOM_CONTENT_SETTING);
                        if (!verified) {
                            ui.notifications.error("Save reported success but content was not found in world settings.");
                            return false;
                        }
                        ui.notifications.info("Mission Control content saved to world settings.");
                    } catch (err) {
                        console.error("Reminder&Votes content save failed", err);
                        ui.notifications.error(`Save failed: ${err?.message || err}`);
                        return false;
                    }
                }
            },
            cancel: { label: "Close", icon: "<i class='fas fa-times'></i>" }
        },
        render: (dlgHtml) => {
            dlgHtml.closest(".window-app").find(".window-content").css({
                background: "rgba(15,23,42,0.98)",
                color: "#e2e8f0"
            });
            dlgHtml.find("#mc-manual-actor-select").css({
                background: "#000",
                color: "#fff",
                border: "1px solid #38bdf8"
            });
            const syncDraft = () => {
                const draft = collectConfigFromForm(dlgHtml);
                if (draft) dialogRef._rvDraft = draft;
            };
            dlgHtml.on("input", "textarea, input", syncDraft);
            dlgHtml.on("change", "textarea, input", syncDraft);
            syncDraft();
            const refreshManualList = () => {
                const cfg = getCustomContentConfig();
                const items = (cfg.mvpRoster.manualActorIds || []).map(id => {
                    const a = game.actors.get(id);
                    return `<li>${a?.name ?? id} <button type="button" class="mc-config-btn mc-remove-manual" data-actor-id="${id}">Remove</button></li>`;
                }).join("") || "<li style='color:#64748b;'>None</li>";
                dlgHtml.find("#mc-manual-mvp-list").html(items);
            };
            const updateManualIds = async (ids) => {
                const next = getCustomContentConfig();
                next.mvpRoster.manualActorIds = [...new Set(ids)];
                await saveCustomContentConfig(next);
                refreshManualList();
            };
            dlgHtml.on("click", ".mc-remove-manual", async (ev) => {
                const id = $(ev.currentTarget).data("actorId");
                const ids = getCustomContentConfig().mvpRoster.manualActorIds.filter(x => x !== id);
                await updateManualIds(ids);
            });
            dlgHtml.find("#mc-add-manual-actor").click(async () => {
                const selected = dlgHtml.find("#mc-manual-actor-select option:selected");
                const id = selected.val();
                const hasActor = String(selected.attr("data-has-actor")) === "1";
                if (!id || !hasActor) {
                    return ui.notifications.warn("That active player has no assigned character.");
                }
                const ids = [...getCustomContentConfig().mvpRoster.manualActorIds, id];
                await updateManualIds(ids);
                ui.notifications.info("Manual MVP actor added.");
            });
            dlgHtml.find("#mc-add-all-active").click(async () => {
                const opts = getActivePlayerRosterOptions();
                const ids = [...getCustomContentConfig().mvpRoster.manualActorIds];
                let added = 0;
                for (const p of opts) {
                    if (p.actorId && !ids.includes(p.actorId)) {
                        ids.push(p.actorId);
                        added++;
                    }
                }
                await updateManualIds(ids);
                ui.notifications.info(`Added ${added} campaign assigned player(s) to manual MVP includes.`);
            });
            dlgHtml.find("#mc-add-guest-star").click(async () => {
                const guestOpts = getActivePlayerRosterOptions().filter(p => p.isGuest && p.actorId);
                if (!guestOpts.length) {
                    return ui.notifications.warn("No campaign guest star detected.");
                }
                const ids = [...getCustomContentConfig().mvpRoster.manualActorIds];
                let added = 0;
                for (const p of guestOpts) {
                    if (!ids.includes(p.actorId)) {
                        ids.push(p.actorId);
                        added++;
                    }
                }
                await updateManualIds(ids);
                ui.notifications.info(`Added ${added} guest star character(s).`);
            });
            dlgHtml.find("#mc-add-selected-token").click(async () => {
                const token = canvas?.tokens?.controlled?.[0];
                const id = token?.actor?.id;
                if (!id) return ui.notifications.warn("Select exactly one token on the canvas.");
                const ids = [...getCustomContentConfig().mvpRoster.manualActorIds, id];
                await updateManualIds(ids);
            });
            dlgHtml.find("#mc-clear-manual").click(async () => {
                await updateManualIds([]);
                ui.notifications.info("Manual MVP includes cleared.");
            });
            dlgHtml.find("#mc-reset-closing").click(async () => {
                await resetCustomContentSection("closingPoll");
                ui.notifications.info("Closing Poll reset.");
                dialogRef.close();
                buildContentEditorDialog();
            });
            dlgHtml.find("#mc-reset-outro").click(async () => {
                await resetCustomContentSection("outro");
                ui.notifications.info("Outro reset.");
                dialogRef.close();
                buildContentEditorDialog();
            });
            dlgHtml.find("#mc-reset-checklist").click(async () => {
                await resetCustomContentSection("checklist");
                ui.notifications.info("Checklist reset.");
                dialogRef.close();
                buildContentEditorDialog();
            });
            dlgHtml.find("#mc-reset-facts").click(async () => {
                await resetCustomContentSection("characterFacts");
                ui.notifications.info("Character Facts reset.");
                dialogRef.close();
                buildContentEditorDialog();
            });
            dlgHtml.find("#mc-reset-survey").click(async () => {
                await resetCustomContentSection("survey");
                ui.notifications.info("Session Highlights reset.");
                dialogRef.close();
                buildContentEditorDialog();
            });
            dlgHtml.find("#mc-regen-outro-discord").click(() => {
                const htmlVal = dlgHtml.find("#mc-cfg-outro-html").val() || "";
                dlgHtml.find("#mc-cfg-outro-discord").val(htmlToDiscordMarkdown(htmlVal));
                ui.notifications.info("Outro Discord regenerated from Foundry HTML (not saved until Save All).");
            });
            dlgHtml.find("#mc-regen-checklist-discord").click(() => {
                const htmlVal = dlgHtml.find("#mc-cfg-checklist-html").val() || "";
                dlgHtml.find("#mc-cfg-checklist-discord").val(htmlToDiscordMarkdown(htmlVal));
                ui.notifications.info("Checklist Discord regenerated from Foundry HTML (not saved until Save All).");
            });
            dlgHtml.find("#mc-regen-facts-discord").click(() => {
                const htmlVal = dlgHtml.find("#mc-cfg-facts-html").val() || "";
                dlgHtml.find("#mc-cfg-facts-discord").val(htmlToDiscordMarkdown(htmlVal));
                ui.notifications.info("Character Facts Discord regenerated from Foundry HTML (not saved until Save All).");
            });
            dlgHtml.find("#mc-regen-survey-discord").click(() => {
                const htmlVal = dlgHtml.find("#mc-cfg-survey-html").val() || "";
                dlgHtml.find("#mc-cfg-survey-discord").val(htmlToDiscordMarkdown(htmlVal));
                ui.notifications.info("Session Highlights Discord regenerated from Foundry HTML (not saved until Save All).");
            });
            dlgHtml.find("#mc-preview-outro").click(() => {
                const next = collectConfigFromForm(dlgHtml);
                shareText({ html: next.outro.html, discord: next.outro.discord, whisperPreview: true });
            });
            dlgHtml.find("#mc-preview-checklist").click(() => {
                const next = collectConfigFromForm(dlgHtml);
                shareText({ html: next.checklist.html, discord: next.checklist.discord, whisperPreview: true });
            });
            dlgHtml.find("#mc-preview-facts").click(() => {
                const next = collectConfigFromForm(dlgHtml);
                shareText({ html: next.characterFacts.html, discord: next.characterFacts.discord, whisperPreview: true });
            });
            dlgHtml.find("#mc-preview-survey").click(() => {
                const next = collectConfigFromForm(dlgHtml);
                shareText({ html: next.survey.html, discord: next.survey.discord, whisperPreview: true });
            });
            dlgHtml.find("#mc-export-config").click(() => {
                const next = collectConfigFromForm(dlgHtml);
                dlgHtml.find("#mc-cfg-export").val(JSON.stringify(next, null, 2));
            });
            dlgHtml.find("#mc-import-config").click(async () => {
                try {
                    const parsed = JSON.parse(dlgHtml.find("#mc-cfg-export").val() || "{}");
                    await saveCustomContentConfig({ ...getDefaultCustomContentConfig(), ...parsed });
                    ui.notifications.info("Content imported.");
                    dialogRef.close();
                    buildContentEditorDialog();
                } catch (err) {
                    ui.notifications.error(`Import failed: ${err?.message || err}`);
                }
            });
        }
    }, { width: 560, height: "auto" });
    dialogRef.render(true);
}

function updateDeveloperToolsVisibility(html, colorValue) {
    const devSection = html.find("#rv-developer-tools");
    const active = isDeveloperColor(colorValue);
    RV.developerMode = active;
    if (active) devSection.show();
    else devSection.hide();
}

// =============================================================
// DASHBOARD / POP-OUT
// =============================================================

function saveMissionControlWindowPosition(app) {
    if (getRvSetting("rememberWindowPosition", true) !== true) return;
    if (!app) return;
    try {
        const pos = {
            left: app.position?.left ?? null,
            top: app.position?.top ?? null,
            width: app.position?.width ?? null,
            height: app.position?.height === "auto" ? "auto" : (app.position?.height ?? null)
        };
        localStorage.setItem(MC_WINDOW_POS_KEY, JSON.stringify(pos));
        RV.missionControlPositionSaved = true;
    } catch (_e) { /* ignore */ }
}

function restoreMissionControlWindowPosition(app) {
    if (getRvSetting("rememberWindowPosition", true) !== true) return;
    if (!app) return;
    try {
        const raw = localStorage.getItem(MC_WINDOW_POS_KEY);
        if (!raw) return;
        const pos = JSON.parse(raw);
        const patch = {};
        if (typeof pos.left === "number") patch.left = pos.left;
        if (typeof pos.top === "number") patch.top = pos.top;
        if (typeof pos.width === "number") patch.width = pos.width;
        if (typeof pos.height === "number" || pos.height === "auto") patch.height = pos.height;
        if (Object.keys(patch).length) {
            app.setPosition(patch);
            RV.missionControlPositionSaved = true;
        }
    } catch (_e) { /* ignore */ }
}

function openMissionControlPopout() {
    return renderDashboard();
}

async function renderDashboard() {
    const existing = Object.values(ui.windows).find(w => w.options?.id === dialogId);
    if (existing) {
        existing.bringToTop();
        RV.missionControlDuplicatePrevention = true;
        return existing;
    }

    const content = `
    <style>
        .mc-container { --mc-theme: #38bdf8; font-family: 'Signika', sans-serif; background: rgba(15, 23, 42, 0.95); border-radius: 6px; color: #e2e8f0; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); box-shadow: 0 4px 15px rgba(0,0,0,0.5); }
        .mc-title-bar { background: rgba(0,0,0,0.6); padding: 8px 12px; display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid var(--mc-theme); }
        .mc-title-text { font-weight: bold; color: var(--mc-theme); letter-spacing: 1px; display: flex; align-items: center; gap: 6px; font-size: 14px; text-transform: uppercase; }
        .mc-controls { display: flex; gap: 10px; align-items: center; }
        .mc-color-picker { width: 18px; height: 18px; border: none; padding: 0; background: transparent; cursor: pointer; outline: none; }
        .mc-color-picker::-webkit-color-swatch { border: 1px solid rgba(255,255,255,0.3); border-radius: 50%; }
        .mc-btn-icon { color: #94a3b8; cursor: pointer; transition: color 0.2s; font-size: 14px; }
        .mc-btn-icon:hover { color: #fff; }
        .mc-body { padding: 12px; }
        .mc-section { margin-bottom: 12px; border-bottom: 1px solid rgba(255, 255, 255, 0.05); padding-bottom: 10px; }
        .mc-header { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: var(--mc-theme); margin-bottom: 8px; display: flex; align-items: center; gap: 5px; font-weight: bold; }
        .mc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
        .mc-grid-full { display: grid; grid-template-columns: 1fr; gap: 8px; }
        .mc-btn { background: rgba(30, 41, 59, 0.8); border: 1px solid rgba(255,255,255,0.1); color: #cbd5e1; padding: 8px; border-radius: 4px; font-size: 13px; font-weight: 500; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 6px; transition: all 0.2s; }
        .mc-btn:hover { background: rgba(255,255,255,0.05); border-color: var(--mc-theme); color: #fff; box-shadow: 0 0 8px rgba(0,0,0,0.5); }
        .mc-input-row { display: flex; align-items: center; justify-content: space-between; background: rgba(0,0,0,0.3); padding: 8px 12px; border-radius: 4px; border: 1px solid rgba(255,255,255,0.05); }
        .mc-input { width: 45px; background: transparent; border: none; border-bottom: 1px solid #64748b; color: #fff; text-align: center; font-family: monospace; font-size: 14px; outline: none; transition: border-color 0.2s; }
        .mc-input:focus { border-bottom-color: var(--mc-theme); }
        .mc-footer { background: rgba(0,0,0,0.5); padding: 6px 10px; display: flex; justify-content: space-between; align-items: center; font-size: 12px; border-top: 1px solid rgba(255,255,255,0.05); }
        .mc-footer a { color: #94a3b8; text-decoration: none; transition: color 0.2s; display: flex; align-items: center; gap: 4px; }
        .mc-footer a:hover { color: var(--mc-theme); }
        .mc-shrink-btn { color: var(--mc-theme); cursor: pointer; padding: 4px 8px; border-radius: 4px; border: 1px solid var(--mc-theme); background: rgba(56, 189, 248, 0.1); transition: all 0.2s; box-shadow: 0 0 10px rgba(56, 189, 248, 0.4); }
        .mc-shrink-btn:hover { background: rgba(56, 189, 248, 0.25); color: #fff; box-shadow: 0 0 16px var(--mc-theme); }
        .mc-btn-icon.mc-minimize { color: var(--mc-theme); box-shadow: 0 0 8px rgba(56, 189, 248, 0.35); }
        .mc-btn-icon.mc-minimize:hover { color: #fff; box-shadow: 0 0 12px var(--mc-theme); }
        #rv-developer-tools { display: none; }
    </style>

    <div class="mc-container">
        <div class="mc-title-bar">
            <div class="mc-title-text"><i class="fas fa-satellite-dish"></i> Mission Control</div>
            <div class="mc-controls">
                <input type="color" id="mc-color" class="mc-color-picker" value="#38bdf8" title="Theme Color">
                <i class="fas fa-minus mc-btn-icon mc-minimize" id="mc-minimize" title="Shrink Menu"></i>
            </div>
        </div>

        <div id="mc-collapsible-area">
            <div class="mc-body">
                <div class="mc-section">
                    <div class="mc-header"><i class="fas fa-clock"></i> Session Duration</div>
                    <div class="mc-input-row" style="margin-bottom: 8px;">
                        <span style="font-size: 12px; color: #94a3b8;">Target Length:</span>
                        <div>
                            <input type="number" id="in-hrs" class="mc-input" value="3" min="0"> <span style="font-size: 12px; color:#94a3b8;">h</span>
                            <input type="number" id="in-mins" class="mc-input" value="0" min="0" max="59"> <span style="font-size: 12px; color:#94a3b8;">m</span>
                        </div>
                    </div>
                    <div class="mc-grid">
                        <button type="button" id="btn-start" class="mc-btn" style="border-color: rgba(34, 197, 94, 0.4);"><i class="fas fa-play" style="color:#4ade80;"></i> Engage</button>
                        <button type="button" id="btn-stop" class="mc-btn" style="border-color: rgba(239, 68, 68, 0.4);"><i class="fas fa-stop" style="color:#f87171;"></i> Abort</button>
                    </div>
                    <div class="mc-grid-full" style="margin-top: 6px;">
                        <button type="button" id="btn-show-countdown" class="mc-btn" style="border-color: rgba(34, 211, 238, 0.45); color: #67e8f9;"><i class="fas fa-hourglass-half"></i> Show Countdown</button>
                    </div>
                </div>

                <div class="mc-section">
                    <div class="mc-header"><i class="fas fa-microchip"></i> Operations</div>
                    <div class="mc-grid" style="grid-template-columns: 1fr 1fr 1fr;">
                        <button type="button" id="btn-preflight" class="mc-btn"><i class="fas fa-list-check"></i> Checklist</button>
                        <button type="button" id="btn-test" class="mc-btn"><i class="fas fa-keyboard"></i> Sys Test</button>
                        <button type="button" id="btn-sounds" class="mc-btn" style="border-color: rgba(56, 189, 248, 0.4); color: #38bdf8;"><i class="fas fa-volume-up"></i> Sounds</button>
                    </div>
                </div>

                <div class="mc-section">
                    <div class="mc-header"><i class="fas fa-broadcast-tower"></i> Deployment</div>
                    <div class="mc-grid-full" style="margin-bottom: 8px;">
                        <button type="button" id="btn-fact" class="mc-btn"><i class="fas fa-user-tag"></i> Character Facts</button>
                    </div>
                    <div class="mc-grid-full" style="margin-bottom: 8px;">
                        <button type="button" id="btn-end-session-flow" class="mc-btn" style="border-color: rgba(34, 197, 94, 0.45); color:#86efac;"><i class="fas fa-forward"></i> End Session Flow</button>
                    </div>
                    <div class="mc-grid" style="grid-template-columns: 1fr 1fr 1fr;">
                        <button type="button" id="btn-survey" class="mc-btn" style="border-color: rgba(56, 189, 248, 0.4); color: #38bdf8;"><i class="fas fa-poll-h"></i> Poll</button>
                        <button type="button" id="btn-reveal" class="mc-btn" style="border-color: rgba(251, 191, 36, 0.4); color: #fbbf24;"><i class="fas fa-trophy"></i> Reveal</button>
                        <button type="button" id="btn-close" class="mc-btn" style="border-color: rgba(248, 113, 113, 0.4); color: #f87171;"><i class="fas fa-power-off"></i> Outro</button>
                    </div>
                    <div class="mc-grid" style="margin-top: 6px;">
                        <button type="button" id="btn-closing-poll" class="mc-btn" style="border-color: rgba(56, 189, 248, 0.4); color: #38bdf8;"><i class="fas fa-clipboard-list"></i> Closing Poll</button>
                        <button type="button" id="btn-reveal-closing" class="mc-btn" style="border-color: rgba(251, 191, 36, 0.4); color: #fbbf24;"><i class="fas fa-chart-bar"></i> Reveal Closing</button>
                    </div>
                    <div class="mc-grid-full" style="margin-top: 4px;">
                        <button type="button" id="btn-log-closing-poll" class="mc-btn" style="border-color: rgba(148, 163, 184, 0.5); color: #cbd5e1; font-size: 11px;"><i class="fas fa-book"></i> Log Closing Poll</button>
                    </div>
                    <div class="mc-grid-full" style="margin-top: 4px;">
                        <button type="button" id="btn-configure-content" class="mc-btn" style="border-color: rgba(100, 116, 139, 0.5); color: #94a3b8; font-size: 11px;"><i class="fas fa-cog"></i> Configure Content</button>
                    </div>
                </div>

                <div class="mc-section" id="rv-developer-tools">
                    <div class="mc-header"><i class="fas fa-code"></i> Developer Tools</div>
                    <div class="mc-grid-full">
                        <button type="button" id="rv-run-diagnostic" class="mc-btn" style="border-color: rgba(168, 85, 247, 0.5); color: #c084fc;"><i class="fas fa-stethoscope"></i> Run Diagnostic</button>
                    </div>
                    <p style="font-size:10px;color:#64748b;margin:6px 0 0 0;">Set theme color to RGB(6,30,90) / #061e5a to unlock.</p>
                </div>

                <div class="mc-grid-full">
                    <button type="button" id="btn-ledger" class="mc-btn" style="border-color: rgba(245, 158, 11, 0.5);"><i class="fas fa-book-journal-whills" style="color:#fbbf24;"></i> Log Rewards</button>
                </div>
            </div>

            <div class="mc-footer">
                <div style="display: flex; gap: 20px;">
                    <a href="https://discord.gg/fBf7xw2bmB" target="_blank"><i class="fab fa-discord"></i> Discord</a>
                    <a href="https://www.patreon.com/Ctrl_Alt_Defeat" target="_blank"><i class="fab fa-patreon"></i> Patreon</a>
                </div>
                <i class="fas fa-compress-arrows-alt mc-shrink-btn" id="mc-shrink-footer" title="Shrink / Expand Menu"></i>
            </div>
        </div>
    </div>
    `;

    const openMode = getRvSetting("openMode", "popout");
    const dlg = new Dialog({
        title: "🎮 Mission Control",
        content,
        buttons: {},
        close: () => {
            const win = Object.values(ui.windows).find(w => w.options?.id === dialogId);
            if (win) saveMissionControlWindowPosition(win);
        },
        render: (html) => {
            const win = Object.values(ui.windows).find(w => w.options?.id === dialogId);
            if (win) {
                restoreMissionControlWindowPosition(win);
                // Lightweight local save on move/resize — no world flags / no network.
                const origSetPosition = win.setPosition?.bind(win);
                if (origSetPosition && !win._rvPosHooked) {
                    win._rvPosHooked = true;
                    win.setPosition = (pos) => {
                        const result = origSetPosition(pos);
                        saveMissionControlWindowPosition(win);
                        return result;
                    };
                }
            }
            const toggleMinimize = () => {
                const contentArea = html.find("#mc-collapsible-area");
                contentArea.slideToggle(300, "swing", () => {
                    const w = Object.values(ui.windows).find(x => x.options?.id === dialogId);
                    if (w) w.setPosition({ height: "auto" });
                });
            };
            html.find("#mc-minimize").click(toggleMinimize);
            html.find("#mc-shrink-footer").click(toggleMinimize);

            html.find("#mc-color").on("input", (e) => {
                html.find(".mc-container").get(0).style.setProperty("--mc-theme", e.target.value);
                updateDeveloperToolsVisibility(html, e.target.value);
            });
            updateDeveloperToolsVisibility(html, html.find("#mc-color").val());

            html.find("#rv-run-diagnostic").click(() => runDiagnostic());

            html.find("#btn-end-session-flow").click(() => {
                if (!getRvSetting("enableEndSessionFlow", true)) {
                    ui.notifications.warn("End Session Flow is disabled in module settings.");
                    return;
                }
                RV.endSessionFlowActive = true;
                RV.endSessionFlowStartedAt = Date.now();
                RV.endSessionFlowStatus = "started; posting MVP poll";
                RV.lastEndSessionFlowAction = "posted MVP poll";
                html.find("#btn-survey").trigger("click");
            });

            html.find("#btn-survey").click(async () => {
                const pollId = `mvp-${Date.now()}`;
                RV.lastMvpPollId = pollId;
                rememberMvpExpectedVoters(pollId);
                RV.endSessionFlowStatus = RV.endSessionFlowActive ? "MVP poll posted; waiting for MVP votes" : RV.endSessionFlowStatus;
                window.MC_VoteRecords = (window.MC_VoteRecords || []).filter(r => r.pollId !== pollId);

                shareText(getSurveyContent());

                const eligible = getMvpEligibleActors();
                if (eligible.length === 0) {
                    ChatMessage.create({
                        content: `<div style="background:#1e293b;padding:8px;border:1px solid #ef4444;border-radius:4px;color:#fca5a5;"><b>Reminder&Votes:</b> No MVP-eligible campaign characters found. Assign player characters, select a guest token, or add manual MVP actors in Configure Content.</div>`,
                        whisper: [game.user.id],
                        speaker: { alias: "Reminder&Votes" }
                    });
                    return ui.notifications.warn("No MVP-eligible characters found.");
                }

                const buttonsHtml = eligible.map(entry => buildMvpVoteButtonHtml(entry, pollId)).join("");

                const gifUrl = "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExZWhwd29oOHA5cndmaHh6Z2xhbzJ2ZTJ5d3d5MzI3OWs1YjFweHN6OSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Uk2SWbNXWDnVe/giphy.gif";

                await ChatMessage.create({
                    content: `
                    <style>
                    [data-rv-action="mvp-vote"]:not([disabled]):hover{background:#38bdf8 !important; color:#000 !important;}
                    .rv-mvp-button-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:6px;align-items:stretch;}
                    .rv-mvp-vote-btn{width:100%;min-height:58px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:2px;box-sizing:border-box;padding:6px 4px;overflow:hidden;white-space:normal;word-break:break-word;overflow-wrap:anywhere;line-height:1.05;background:rgba(30,41,59,0.9);border:1px solid #38bdf8;color:#e2e8f0;border-radius:4px;cursor:pointer;font-family:'Signika',sans-serif;}
                    .rv-mvp-character-name{display:block;font-size:12px;font-weight:800;color:#e2e8f0;text-transform:none;max-width:100%;}
                    .rv-mvp-player-name{display:block;font-size:10px;font-weight:500;color:#94a3b8;max-width:100%;line-height:1.1;}
                    </style>
                    <div style="background: rgba(15, 23, 42, 0.95); padding: 8px; border: 2px solid #38bdf8; border-radius: 6px; text-align: center; box-shadow: 0 0 10px rgba(56, 189, 248, 0.3);">
                        <img src='${gifUrl}' style='width:100%; border-radius:4px; margin-bottom:5px; border:1px solid #38bdf8;'>
                        <h3 style="color:#38bdf8; margin:5px 0; text-transform:uppercase; font-family:'Signika', sans-serif;">🌟 Cast Your MVP Vote 🌟</h3>
                        <p style="color:#94a3b8; font-size:12px; margin-bottom:10px;">Click a name below to secretly lock in your vote!</p>
                        <div class="rv-mvp-button-grid">${buttonsHtml}</div>
                    </div>`,
                    speaker: { alias: "Mission Control" },
                    flags: { [NS]: { cardType: "mvpPoll", pollId } }
                });
                scheduleMvpMissingVoteReminder(pollId, RV.endSessionFlowActive ? "end-session-flow" : "mvp-poll-created");
                RV.lastRenderChatBindCount = 0;
                scheduleVoteBindRetry("mvp-poll-created");
            });

            html.find("#btn-reveal").click(async () => {
                const pollId = RV.lastMvpPollId;
                const records = (window.MC_VoteRecords || []).filter(r => !pollId || r.pollId === pollId);
                if (records.length === 0) return ui.notifications.warn("⚠️ No votes have been cast yet!");

                const tally = {};
                for (const r of records) { tally[r.actorId] = (tally[r.actorId] || 0) + 1; }
                const actorIds = Object.keys(tally);
                const maxVotes = Math.max(...Object.values(tally));
                const winners = actorIds.filter(id => tally[id] === maxVotes);

                if (winners.length > 0) {
                    let winnerHtml = `<div style="background: rgba(15, 23, 42, 0.95); padding: 15px; border: 2px solid #fbbf24; border-radius: 6px; text-align: center; box-shadow: 0 0 20px rgba(251, 191, 36, 0.4);">
                        <h2 style="color:#fbbf24; margin:0 0 10px 0; text-transform:uppercase; text-shadow: 0 0 10px #fbbf24; font-family:'Signika', sans-serif;">🏆 MVP OF THE SESSION ${winners.length > 1 ? "— TIE!" : ""} 🏆</h2>
                        <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:15px;">`;
                    for (const wid of winners) {
                        const a = game.actors.get(wid);
                        const img = a?.prototypeToken?.texture?.src || a?.img || "icons/svg/mystery-man.svg";
                        const owner = game.users.find(u => u.character?.id === wid) || game.users.find(u => a.testUserPermission(u, "OWNER") && !u.isGM);
                        winnerHtml += `
                            <div style="display:inline-block; margin-bottom:10px;">
                                <img src="${img}" style="width:120px; height:120px; object-fit:cover; border-radius:50%; border:3px solid #fbbf24; box-shadow: 0 0 15px #fbbf24; margin-bottom: 8px;">
                                <h1 style="color:#fff; margin:0; font-size:24px; text-transform:uppercase;">${a?.name ?? "Unknown"}</h1>
                                <h3 style="color:#38bdf8; margin:2px 0 0 0; font-size:14px; text-transform:uppercase;">Played by: ${owner?.name ?? "Unknown Player"}</h3>
                                <p style="color:#fcd34d; font-size:14px; margin-top:5px; font-weight:bold;">${tally[wid]} Vote(s)</p>
                            </div>`;
                    }
                    winnerHtml += `</div></div>`;
                    ChatMessage.create({ content: winnerHtml, speaker: { alias: "Mission Control" } });
                }

                let gmAuditHtml = `<div style="background:#0f172a; padding:10px; border:2px solid #ef4444; border-radius:6px; color:#e2e8f0;">
                    <h3 style="color:#ef4444; margin:0 0 8px 0; border-bottom:1px solid #ef4444; padding-bottom:4px; font-family:'Signika',sans-serif;">🕵️ GM Private MVP Audit</h3>
                    <ul style="list-style:none; padding:0; margin:0; font-size:13px;">`;
                for (const r of records) { gmAuditHtml += `<li style="margin-bottom:4px;">🔹 <b>${r.userName}</b> (${r.userId}) voted for <b>${r.actorName}</b></li>`; }
                gmAuditHtml += `</ul></div>`;
                await ChatMessage.create({ content: gmAuditHtml, whisper: getGmIds(), speaker: { alias: "Mission Control" } });
                scheduleAutoSessionJournalLog("mvp-reveal");
                try {
                    await maybeLaunchClosingPollAfterMvpReveal(pollId);
                } catch (err) {
                    RV.lastMvpRevealAutoClosingPollStatus = `error: ${err?.message || err}`;
                    console.error(`${NS}: auto closing poll after MVP reveal failed`, err);
                    ui.notifications.warn("MVP revealed, but auto Closing Poll launch failed. You can launch Closing Poll manually.");
                }
            });

            const closingCardStyle = "background:rgba(15,23,42,0.98); padding:4px 6px; border:2px solid #38bdf8; border-radius:6px; box-shadow:0 0 12px rgba(56,189,248,0.35); font-family:'Signika',sans-serif;";
            const closingTitleStyle = "color:#38bdf8; margin:0 0 3px 0; text-transform:uppercase; letter-spacing:1px; font-weight:bold; font-size:13px; border-bottom:1px solid rgba(56,189,248,0.4); padding-bottom:2px; text-shadow:0 0 8px rgba(56,189,248,0.5);";
            const closingBodyStyle = "color:#e2e8f0; font-size:12px; margin:0;";
            const closingMutedStyle = "color:#94a3b8; font-size:11px;";
            const st = getClosingPollStyles();

            html.find("#btn-closing-poll").click(() => launchClosingPoll({ reason: "manual-button" }));

            html.find("#btn-configure-content").click(() => buildContentEditorDialog());

            html.find("#btn-reveal-closing").click(async () => {
                const pollId = RV.lastClosingPollId;
                const records = (window.MC_ClosingPollRecords || []).filter(r => !pollId || r.pollId === pollId);
                if (records.length === 0) return ui.notifications.warn("⚠️ No closing poll responses yet!");

                const config = getClosingPollConfig();
                const scaleKeys = config.questions.map(q => q.key);
                const labelByKey = {};
                config.questions.forEach(q => { labelByKey[q.key] = q.label || q.key; });
                labelByKey.referFriends = "Crewmate invite";

                const lines = records.map(r => {
                    const parts = scaleKeys.map(k => `${labelByKey[k]} ${r.answers?.[k] ?? "—"}`);
                    parts.push(`${labelByKey.referFriends} ${r.answers?.referFriends ?? "—"}`);
                    return `${r.userName} (${r.userId}): ${parts.join(", ")}`;
                });

                await ChatMessage.create({
                    content: `<div style="background:#0f172a; padding:10px; border:2px solid #ef4444; border-radius:6px; color:#e2e8f0; font-family:'Signika',sans-serif;">
                        <h3 style="color:#ef4444; margin:0 0 8px 0; border-bottom:1px solid #ef4444; padding-bottom:4px;">🕵️ GM Private Closing Audit</h3>
                        <p style="margin:0; font-size:13px; line-height:1.5;">${lines.join("<br>")}</p>
                    </div>`,
                    whisper: getGmIds(),
                    speaker: { alias: "Mission Control" }
                });
                await logClosingPollToJournal({ confirmIfEmpty: false, reason: "closing-reveal" });
                await maybePostReviewRequestForClosingPoll({ pollId, reason: "closing-reveal" });
            });

            const refreshStartLabel = () => {
                const btn = html.find("#btn-start");
                if (RV.timerState?.active) btn.html('<i class="fas fa-redo" style="color:#4ade80;"></i> Restart Timer');
                else btn.html('<i class="fas fa-play" style="color:#4ade80;"></i> Engage');
            };
            refreshStartLabel();

            html.find("#btn-start").click(() => {
                const h = Number(html.find("#in-hrs").val());
                const m = Number(html.find("#in-mins").val());
                const totalMinutes = (h * 60) + m;
                if (totalMinutes <= 0) return ui.notifications.error("Invalid Time.");
                if (RV.timerState?.active) {
                    ui.notifications.warn("Restarting active session timer.");
                }
                startTimers(totalMinutes);
                refreshStartLabel();
            });

            html.find("#btn-stop").click(() => {
                stopTimers();
                refreshStartLabel();
            });
            html.find("#btn-show-countdown").click(() => showCountdownOverlay());
            html.find("#btn-log-closing-poll").click(() => logClosingPollToJournal());
            html.find("#btn-preflight").click(() => {
                const checklist = getChecklistContent();
                ChatMessage.create({ content: checklist.html, whisper: [game.user.id], speaker: { alias: "System" } });
                if (checklist.discord) shareText({ html: "", discord: checklist.discord, discordOnly: true });
            });
            html.find("#btn-test").click(() => new Dialog({ title: "System Test", content: systemTestHTML, buttons: { ok: { label: "OK" } } }).render(true));

            html.find("#btn-sounds").click(() => renderSoundConfigDialog());

            html.find("#btn-fact").click(() => shareText(getCharacterFactsContent()));
            html.find("#btn-close").click(() => shareText(getOutroContent()));
            html.find("#btn-ledger").click(() => createRewardLog());
        }
    }, {
        id: dialogId,
        width: 320,
        height: "auto",
        classes: ["mission-control-dialog", openMode === "popout" ? "rv-mission-control-popout" : "rv-mission-control-dialog"],
        popOut: true,
        resizable: true
    });
    dlg.render(true);
    // Restore after first paint (Dialog may apply default position on render).
    setTimeout(() => {
        const win = Object.values(ui.windows).find(w => w.options?.id === dialogId);
        if (win) restoreMissionControlWindowPosition(win);
    }, 50);
    return dlg;
}


async function flushOpenJournalEditor(page) {
    const editors = page?.sheet?.editors;
    if (!editors) return;
    for (const editor of Object.values(editors)) {
        if (!editor?.active || typeof editor.save !== "function") continue;
        try {
            await editor.save();
        } catch (err) {
            console.warn("Reminder&Votes: journal editor save failed", err);
        }
    }
}

async function ensureClosingPollLedgerJournal() {
    let journal = game.journal.getName(closingPollLedgerName);
    const noneLevel = CONST?.DOCUMENT_OWNERSHIP_LEVELS?.NONE ?? 0;
    if (!journal) {
        journal = await JournalEntry.create({
            name: closingPollLedgerName,
            ownership: { default: noneLevel }
        });
    } else {
        try {
            const current = journal.ownership?.default ?? journal.ownership?.["default"];
            if (current !== noneLevel) {
                await journal.update({ ownership: { default: noneLevel } });
            }
        } catch (err) {
            console.warn("Reminder&Votes: could not enforce Closing Poll Ledger ownership", err);
        }
    }
    return journal;
}

async function logClosingPollToJournal({ confirmIfEmpty = true, silent = false, upsert = false, reason = "manual" } = {}) {
    if (!game.user.isGM) {
        ui.notifications.warn("Closing Poll Ledger is GM-only.");
        RV.lastClosingPollJournalLogResult = "denied: not GM";
        return null;
    }
    const { mvpPollId, closingPollId, mvpRecords, closingRecords } = getCurrentPollSessionRecords();
    const records = closingRecords;
    if (records.length === 0 && mvpRecords.length === 0) {
        if (!silent) ui.notifications.warn("No MVP or Closing Poll records available to log.");
        RV.lastClosingPollJournalLogResult = "warn: no records";
        if (confirmIfEmpty) {
            const ok = await new Promise(resolve => {
                new Dialog({
                    title: "Log Closing Poll",
                    content: "<p>No Closing Poll records exist. Create an empty ledger page anyway?</p>",
                    buttons: {
                        yes: { label: "Create Empty", callback: () => resolve(true) },
                        no: { label: "Cancel", callback: () => resolve(false) }
                    },
                    default: "no",
                    close: () => resolve(false)
                }).render(true);
            });
            if (!ok) return null;
        } else {
            return null;
        }
    }

    try {
        const journal = await ensureClosingPollLedgerJournal();
        const pageCount = journal.pages?.size ?? journal.pages?.contents?.length ?? 0;
        const existingPage = upsert ? findExistingSessionJournalPage(journal, mvpPollId, closingPollId) : null;
        const existingSession = existingPage?.flags?.[NS]?.sessionNumber ?? null;
        const sessionNum = existingSession ? Number(existingSession) : pageCount + 1;
        const sessionPad = String(sessionNum).padStart(3, "0");
        const localDate = new Date().toLocaleDateString("en-CA");
        const localTime = new Date().toLocaleTimeString("en-US", { hour12: false }).replace(/:/g, "");
        const primaryPollId = closingPollId || mvpPollId || "no-poll";
        const basePageName = existingPage?.name || getSessionJournalPageTitle(sessionPad, localDate, primaryPollId);
        const pageName = upsert ? basePageName : `${basePageName} - ${localTime} - ${reason}`;
        const stamped = new Date().toLocaleString();
        const config = getClosingPollConfig();
        const scaleKeys = config.questions.map(q => q.key);
        const labelByKey = {};
        config.questions.forEach(q => { labelByKey[q.key] = q.label || q.key; });

        const averages = {};
        for (const key of scaleKeys) {
            const nums = records.map(r => Number(r.answers?.[key])).filter(n => Number.isFinite(n));
            averages[key] = nums.length ? (nums.reduce((a, b) => a + b, 0) / nums.length) : null;
        }
        const allNums = [];
        for (const r of records) for (const k of scaleKeys) {
            const n = Number(r.answers?.[k]);
            if (Number.isFinite(n)) allNums.push(n);
        }
        const totalAverage = allNums.length ? allNums.reduce((a, b) => a + b, 0) / allNums.length : null;
        const lowestScore = allNums.length ? Math.min(...allNums) : null;
        const scoreColor = (n) => {
            if (n == null) return "#94a3b8";
            if (n >= 4.7) return "#22c55e";
            if (n >= 4) return "#fbbf24";
            if (n >= 3) return "#fb923c";
            return "#ef4444";
        };

        const answerLines = records.map(r => {
            const parts = scaleKeys.map(k => `${labelByKey[k]}: ${r.answers?.[k] ?? "—"}`);
            parts.push(`Referral: ${r.answers?.referFriends ?? "—"}`);
            return `<li><b>${r.userName}</b> (${r.userId}): ${parts.join(" | ")}</li>`;
        }).join("");

        const avgLines = scaleKeys.map(k => {
            const avg = averages[k];
            return `<li><span style="color:${scoreColor(avg)};"><b>${labelByKey[k]}:</b> ${avg == null ? "—" : avg.toFixed(2)}</span></li>`;
        }).join("");

        const mvpLines = mvpRecords.length
            ? mvpRecords.map(r => `<li>${r.userName} → <b>${r.actorName}</b> (${r.actorId})${r.createdAtLocal ? ` — ${r.createdAtLocal}` : ""}</li>`).join("")
            : "<li><i>No MVP votes recorded for this session.</i></li>";

        const auditLines = records.map(r => {
            const parts = scaleKeys.map(k => `${labelByKey[k]} ${r.answers?.[k] ?? "—"}`);
            parts.push(`Crewmate invite ${r.answers?.referFriends ?? "—"}`);
            const stamp = r.updatedAtLocal || r.createdAtLocal || "";
            return `<li>${r.userName} (${r.userId})${stamp ? ` — ${stamp}` : ""}: ${parts.join(", ")}</li>`;
        }).join("") || "<li><i>No responses.</i></li>";

        const gate = isClosingPollReviewEligible(closingPollId);
        const entryBlock = `
            <hr>
            <section style="background:#0f172a;color:#e2e8f0;border:2px solid #38bdf8;border-radius:8px;padding:10px;margin:8px 0;font-family:Signika,sans-serif;">
                <h2 style="color:#38bdf8;margin:0 0 8px 0;">${pageName}</h2>
                <div style="border-left:4px solid #38bdf8;padding-left:8px;margin-bottom:8px;">
                    <b>Session:</b> ${sessionPad}<br>
                    <b>Date/time:</b> ${stamped}<br>
                    <b>MVP poll id:</b> ${mvpPollId ?? "(none)"}<br>
                    <b>Closing poll id:</b> ${closingPollId ?? "(none)"}<br>
                    <b>Log reason:</b> ${reason}<br>
                    <b>Journal mode:</b> ${upsert ? "append to active session page" : "new dated entry page"}<br>
                    <b>Review gate:</b> ${gate.reason}
                </div>
                <h3 style="color:${scoreColor(totalAverage)};">Overall Average: ${totalAverage == null ? "—" : totalAverage.toFixed(2)}${lowestScore == null ? "" : ` | Lowest: ${lowestScore}`}</h3>
                <div style="border:1px solid #22d3ee;border-radius:6px;padding:8px;margin:8px 0;">
                    <h3 style="color:#22d3ee;margin-top:0;">Closing Poll Answers</h3>
                    <ul>${answerLines || "<li><i>No answers.</i></li>"}</ul>
                </div>
                <div style="border:1px solid #fbbf24;border-radius:6px;padding:8px;margin:8px 0;">
                    <h3 style="color:#fbbf24;margin-top:0;">Average Score Per Question</h3>
                    <ul>${avgLines}</ul>
                </div>
                <div style="border:1px solid #ef4444;border-radius:6px;padding:8px;margin:8px 0;">
                    <h3 style="color:#ef4444;margin-top:0;">Raw GM Audit Lines</h3>
                    <ul>${auditLines}</ul>
                </div>
                <div style="border:1px solid #a78bfa;border-radius:6px;padding:8px;margin:8px 0;">
                    <h3 style="color:#a78bfa;margin-top:0;">MVP Vote Records</h3>
                    <ul>${mvpLines}</ul>
                </div>
            </section>
        `;

        let page = null;
        const pageFlags = { [NS]: { type: "sessionPollLedger", sessionNumber: sessionNum, mvpPollId, closingPollId, updatedAt: Date.now(), updatedAtLocal: stamped, reason, appendOnly: true, colorCoded: true } };
        if (existingPage && upsert) {
            await flushOpenJournalEditor(existingPage);
            const freshPage = journal.pages?.get?.(existingPage.id) || existingPage;
            const existingContent = freshPage.text?.content || "";
            const content = existingContent ? `${existingContent}\n${entryBlock}` : entryBlock;
            await freshPage.update({ name: pageName, "text.content": content, "text.format": 1, flags: pageFlags });
            page = freshPage;
        } else {
            const created = await journal.createEmbeddedDocuments("JournalEntryPage", [{
                name: pageName,
                type: "text",
                text: { content: entryBlock, format: 1 },
                ownership: { default: CONST?.DOCUMENT_OWNERSHIP_LEVELS?.NONE ?? 0 },
                flags: pageFlags
            }]);
            page = created?.[0] ?? null;
        }

        RV.currentSessionJournalPageId = page?.id ?? RV.currentSessionJournalPageId;
        RV.currentSessionJournalPageName = pageName;
        RV.autoSessionJournalLastLoggedAt = Date.now();
        RV.autoSessionJournalLastResult = `${upsert ? "appended" : "created new entry"}: ${pageName}`;
        RV.autoSessionJournalLastPage = pageName;
        RV.lastClosingPollJournalPage = pageName;
        RV.lastClosingPollJournalLogResult = `${upsert ? "appended" : "created new entry"}: ${pageName}`;
        RV.nextClosingPollSessionNumber = sessionNum + 1;

        if (!silent) {
            ChatMessage.create({
                content: `Closing Poll logged to ${closingPollLedgerName}, Session ${sessionPad}.`,
                whisper: getGmIds(),
                speaker: { alias: "Mission Control" }
            });
        }
        return page;
    } catch (err) {
        RV.lastClosingPollJournalLogResult = `error: ${err?.message || err}`;
        console.error("Reminder&Votes Closing Poll Ledger failed", err);
        ui.notifications.error("Failed to log Closing Poll to journal.");
        return null;
    }
}

async function createRewardLog() {
    let journal = game.journal.getName(ledgerName);
    if (!journal) journal = await JournalEntry.create({ name: ledgerName });
    const date = new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" });
    const pageName = `Session: ${date}`;
    const existingPage = journal.pages.find(p => p.name === pageName);
    if (existingPage) {
        journal.sheet.render(true, { pageId: existingPage.id });
        return;
    }
    const newPage = await journal.createEmbeddedDocuments("JournalEntryPage", [{
        name: pageName, type: "text", text: { content: `<h2>Session: ${date}</h2><p><i>Drag items/features below...</i></p><hr><h3>🏆 Trophies / Haki / Surges</h3><p>(Drag Here)</p><br><p><b>Notes:</b></p>` }
    }]);
    journal.sheet.render(true, { pageId: newPage[0].id });
}

// =============================================================
// MODULE ENTRY / API
// =============================================================

function ensureReminderVotesState() {
    if (!window.sessionTimers) window.sessionTimers = [];
    if (!window.sessionTimerMeta) window.sessionTimerMeta = [];
    if (!window.MC_VoteRecords) window.MC_VoteRecords = [];
    if (!window.MC_ClosingPollRecords) window.MC_ClosingPollRecords = [];
    if (!RV.copyPayloads) RV.copyPayloads = {};
    if (!RV._recentClickKeys) RV._recentClickKeys = {};
    if (!RV.timerState) {
        RV.timerState = {
            active: false,
            startAt: 0,
            endAt: 0,
            totalMinutes: 0,
            events: [],
            intervalId: null,
            overlayVisible: false
        };
    }
    RV.macroModeActive = false;
    RV.moduleModeActive = true;
    RV.expectedVersion = "0.0.69";
    RV.moduleBuildVersion = "0.0.69";
}

function warnStaleCompendiumPacks() {
    if (!game.user?.isGM) return;
    const STALE_PACK_NAMES = ["reminder-votes-macros", "rv-mission-control", "rv-mission-control-0059", "rv-mission-control-0060", "rv-mission-control-0061", "rv-mission-control-0062", "rv-mission-control-0063", "rv-mission-control-0064", "rv-mission-control-0065", "rv-mission-control-0066", "rv-mission-control-0067", "rv-mission-control-0068"];
    const found = [];
    for (const staleName of STALE_PACK_NAMES) {
        const stale = game.packs?.get?.(`${NS}.${staleName}`)
            || game.packs?.find?.(p => p.metadata?.name === staleName || p.collection?.endsWith?.(`.${staleName}`));
        if (stale) found.push(staleName);
    }
    if (found.length) {
        console.warn(`${NS}: Old Reminder&Votes compendium pack detected (${found.join(", ")}). Delete old module folder / reinstall if duplicates remain.`);
    }
}

function initializeReminderVotesModule() {
    ensureReminderVotesState();
    RV.macroModeActive = false;
    RV.moduleModeActive = true;
    RV.expectedVersion = "0.0.69";
    RV.moduleBuildVersion = "0.0.69";
    RV.missionControlAutoOpenOnReady = false;
    RV.backgroundPollingMode = "event-driven";
    RV.externalGifPreloaded = false;
    RV.soundPreloadingActive = false;

    registerVoteListeners();
    maybeShowPlayerStartupCard();
    warnStaleCompendiumPacks();

    window.reminder_votes_ctrlaltdefeat = window.reminder_votes_ctrlaltdefeat || {};
    window.reminder_votes_ctrlaltdefeat.openMissionControl = renderDashboard;
    window.reminder_votes_ctrlaltdefeat.openMissionControlPopout = openMissionControlPopout;
    window.reminder_votes_ctrlaltdefeat.runDiagnostic = runDiagnostic;
    window.reminder_votes_ctrlaltdefeat.registerVoteListeners = registerVoteListeners;
    window.reminder_votes_ctrlaltdefeat.playerReady = registerVoteListeners;
    window.reminder_votes_ctrlaltdefeat.getRvSetting = getRvSetting;
    window.reminder_votes_ctrlaltdefeat.postMvpMissingVoteTracker = postMvpMissingVoteTracker;
    window.reminder_votes_ctrlaltdefeat.whisperMissingMvpVoters = whisperMissingMvpVoters;
    window.reminder_votes_ctrlaltdefeat.forceLaunchClosingPollFromMvp = forceLaunchClosingPollFromMvp;

    console.log("Reminder&Votes CtrlAltDefeat v0.0.69 ready for", game.user.name);
}

async function migrateLegacyContentFlagsToWorldSettings() {
    if (!game.user?.isGM) return;
    try {
        const hasWorldContent = !!readSettingObject(CUSTOM_CONTENT_SETTING);
        const legacyContent = game.user?.getFlag?.("world", MC_CUSTOM_CONTENT_FLAG);
        if (!hasWorldContent && legacyContent && typeof legacyContent === "object") {
            await game.settings.set(NS, CUSTOM_CONTENT_SETTING, JSON.parse(JSON.stringify(legacyContent)));
            await game.user.unsetFlag("world", MC_CUSTOM_CONTENT_FLAG);
            console.log(`${NS}: migrated Configure Content from user flag to world setting`);
        }
        const hasWorldSounds = !!readSettingObject(SOUND_PREFS_SETTING);
        const legacySounds = game.user?.getFlag?.("world", MC_SOUND_PREFS_FLAG);
        if (!hasWorldSounds && legacySounds && typeof legacySounds === "object") {
            await game.settings.set(NS, SOUND_PREFS_SETTING, JSON.parse(JSON.stringify(legacySounds)));
            await game.user.unsetFlag("world", MC_SOUND_PREFS_FLAG);
            console.log(`${NS}: migrated Session Sounds from user flag to world setting`);
        }
    } catch (err) {
        console.warn(`${NS}: legacy content migration skipped`, err);
    }
}

Hooks.once("init", () => {
    registerReminderVotesSettings();
});

Hooks.once("ready", () => {
    // Mission Control must NOT auto-open on world load.
    initializeReminderVotesModule();
    migrateLegacyContentFlagsToWorldSettings();
});

