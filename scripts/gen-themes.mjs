// Generates the 5 Eye Care color theme JSON files for VS Code.
//
// Each theme is a light ("vs") theme. The shared syntax highlighting
// (tokenColors + semanticTokenColors) lives in eye-care-base.json and is
// pulled in via the theme file's "include" field, while each per-tint file
// only overrides the workbench colors with its soft background tint.
//
// Run with:  node scripts/gen-themes.mjs
//
// Tints mirror the IntelliJ source presets:
//   Light Green #C7EDCC | Almond Yellow #FAF9DE | Pink Sand #FDE6E0
//   Sky Blue #DCEAF5    | Lavender #E6E6FA

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const themesDir = resolve(here, "..", "themes");
mkdirSync(themesDir, { recursive: true });

// ---- shared syntax highlighting (VS Code default light palette) -------------
const base = {
  name: "Eye Care Base",
  semanticHighlighting: true,
  semanticTokenColors: {
    variable: "#001080",
    property: "#0451A5",
    function: "#795E26",
    method: "#795E26",
    class: "#267F99",
    interface: "#267F99",
    enum: "#267F99",
    struct: "#267F99",
    type: "#267F99",
    namespace: "#267F99",
    parameter: "#001080",
    enumMember: "#0070C1",
    typeParameter: "#267F99",
    string: "#A31515",
    number: "#098658",
    keyword: "#0000FF",
    comment: "#008000",
    macro: "#AF00DB",
    label: "#0000FF",
  },
  tokenColors: [
    { scope: ["comment", "punctuation.definition.comment", "string.comment"], settings: { foreground: "#6A9955", fontStyle: "italic" } },
    { scope: ["string", "constant.other.symbol", "entity.other.inherited-class", "markup.heading", "markup.inserted"], settings: { foreground: "#A31515" } },
    { scope: ["constant.numeric", "constant.language", "variable.other.constant", "meta.definition.variable"], settings: { foreground: "#098658" } },
    { scope: ["keyword", "storage.modifier", "storage.type", "keyword.control", "keyword.operator"], settings: { foreground: "#0000FF" } },
    { scope: ["storage", "entity.name.function", "support.function", "keyword.other"], settings: { foreground: "#795E26" } },
    { scope: ["entity.name.type", "entity.name.class", "entity.name.namespace", "support.class", "support.type"], settings: { foreground: "#267F99" } },
    { scope: ["variable", "meta.definition.variable.name"], settings: { foreground: "#001080" } },
    { scope: ["entity.name.tag", "meta.tag"], settings: { foreground: "#800000" } },
    { scope: ["entity.other.attribute-name"], settings: { foreground: "#FF0000" } },
    { scope: ["support.type.property-name", "meta.object-literal.key"], settings: { foreground: "#0451A5" } },
    { scope: ["invalid"], settings: { foreground: "#CD3131" } },
    { scope: ["markup.bold"], settings: { fontStyle: "bold" } },
    { scope: ["markup.italic"], settings: { fontStyle: "italic" } },
  ],
};

// ---- per-tint palettes ------------------------------------------------------
// bg   = editor background (soft tint lightened toward white)
// dk   = chrome surfaces (side bar, tabs, activity bar, panels)
// dk2  = stronger chrome (title bar, status bar, editor group)
// cur  = editor/terminal cursor
// btn  = primary button, a dark shade of the tint's hue
// btnHover = darker hover state of the primary button
// bd   = active/focus borders, a darker shade of the tint's hue
const tints = {
  green:   { label: "Eye Care Light Green",  bg: "#DDF4E0", dk: "#B3D5B7", dk2: "#A6CBAD", cur: "#2E8B57", btn: "#2D6A4F", btnHover: "#245741", bd: "#6A9B7E" },
  yellow:  { label: "Eye Care Almond Yellow", bg: "#FCFBEB", dk: "#E1E0C7", dk2: "#D6D5BC", cur: "#B58900", btn: "#8A6A00", btnHover: "#6E5400", bd: "#B0A05E" },
  pink:    { label: "Eye Care Pink Sand",     bg: "#FEF0EC", dk: "#E3CFC9", dk2: "#D9C2BC", cur: "#C97B6E", btn: "#A65447", btnHover: "#8A4136", bd: "#C08B82" },
  blue:    { label: "Eye Care Sky Blue",      bg: "#EAF2F9", dk: "#C6D2DC", dk2: "#BCC9D4", cur: "#3B8EEA", btn: "#2B6CB0", btnHover: "#235690", bd: "#749BC2" },
  lavender: { label: "Eye Care Lavender",    bg: "#F0F0FC", dk: "#CFCFE1", dk2: "#C4C4D7", cur: "#7E7EC9", btn: "#5B5BA8", btnHover: "#494986", bd: "#9090C0" },
};

// subtle overlays (work on any light background)
const HL = "#0000000A";   // line highlight
const SEL = "#0000001A";  // selection
const HOVER = "#0000000D";
const SEL_IN = "#00000014";
const BORDER = "#00000038";
const BORDER_STRONG = "#00000052";
const FG = "#2B2B2B";
const FG_DIM = "#595959";
const ACCENT = "#007ACC";

function workbenchColors(t) {
  return {
    foreground: FG,
    focusBorder: t.bd,
    "contrastBorder": "#00000000",

    "editor.background": t.bg,
    "editor.foreground": FG,
    "editorLineNumber.foreground": "#737373",
    "editorLineNumber.activeForeground": FG,
    "editor.selectionBackground": SEL,
    "editor.inactiveSelectionBackground": SEL_IN,
    "editor.lineHighlightBackground": HL,
    "editor.lineHighlightBorder": "#00000000",
    "editorCursor.foreground": t.cur,
    "editorWhitespace.foreground": BORDER,
    "editorIndentGuide.background": BORDER,
    "editorIndentGuide.activeBackground": BORDER_STRONG,
    "editorGutter.background": t.bg,
    "editorWidget.background": t.dk,
    "editorWidget.border": BORDER,
    "editorSuggestWidget.background": t.dk,
    "editorSuggestWidget.border": BORDER,
    "editorSuggestWidget.selectedBackground": HOVER,
    "editorHoverWidget.background": t.dk,
    "editorHoverWidget.border": BORDER,
    "editorMarkerNavigation.background": t.dk,
    "editorRuler.foreground": BORDER,
    "editorBracketMatch.background": SEL,
    "editorBracketMatch.border": BORDER,
    "editorOverviewRuler.border": BORDER,
    "editorError.foreground": "#CD3131",
    "editorWarning.foreground": "#B8A000",
    "editorInfo.foreground": ACCENT,

    "activityBar.background": t.dk,
    "activityBar.foreground": FG,
    "activityBar.inactiveForeground": FG_DIM,
    "activityBarBadge.background": ACCENT,
    "activityBarBadge.foreground": "#FFFFFF",
    "activityBar.activeBorder": t.bd,

    "sideBar.background": t.dk,
    "sideBar.foreground": FG,
    "sideBarTitle.foreground": FG,
    "sideBarSectionHeader.background": HL,

    "tab.activeBackground": t.bg,
    "tab.inactiveBackground": t.dk,
    "tab.activeForeground": FG,
    "tab.inactiveForeground": FG_DIM,
    "tab.border": BORDER,
    "tab.activeBorder": t.bd,
    "tab.unfocusedActiveBackground": t.bg,
    "tab.unfocusedInactiveBackground": t.dk,
    "tab.unfocusedActiveForeground": FG,
    "tab.unfocusedInactiveForeground": FG_DIM,

    "titleBar.activeBackground": t.dk2,
    "titleBar.activeForeground": FG,
    "titleBar.inactiveBackground": t.dk,
    "titleBar.inactiveForeground": FG_DIM,
    "titleBar.border": BORDER,

    "statusBar.background": t.dk2,
    "statusBar.foreground": FG,
    "statusBar.noFolderBackground": t.dk2,
    "statusBar.debuggingBackground": ACCENT,
    "statusBarItem.hoverBackground": SEL,
    "statusBar.border": BORDER,

    "panel.background": t.dk,
    "panel.border": BORDER,
    "panelTitle.activeForeground": FG,
    "panelTitle.inactiveForeground": FG_DIM,

    "editorGroup.background": t.dk2,
    "editorGroup.border": BORDER,
    "editorGroupHeader.tabsBackground": t.dk,
    "editorGroupHeader.noTabsBackground": t.dk,

    "banner.background": t.dk,
    "banner.foreground": FG,
    "banner.border": BORDER,

    "button.background": t.btn,
    "button.foreground": "#FFFFFF",
    "button.hoverBackground": t.btnHover,
    "button.secondaryBackground": t.dk,
    "button.secondaryForeground": FG,
    "button.secondaryHoverBackground": SEL,

    "dropdown.background": t.dk,
    "dropdown.foreground": FG,
    "dropdown.border": BORDER,

    "input.background": t.bg,
    "input.foreground": FG,
    "input.border": BORDER,
    "input.placeholderForeground": FG_DIM,
    "inputOption.activeBorder": ACCENT,
    "inputValidation.infoBackground": t.dk,
    "inputValidation.infoForeground": FG,
    "inputValidation.infoBorder": ACCENT,
    "inputValidation.warningBackground": "#FCE6A8",
    "inputValidation.warningForeground": "#6B5B00",
    "inputValidation.warningBorder": "#B8A000",
    "inputValidation.errorBackground": "#F2B8B5",
    "inputValidation.errorForeground": "#5A1A17",
    "inputValidation.errorBorder": "#CD3131",

    "list.activeSelectionBackground": SEL,
    "list.activeSelectionForeground": FG,
    "list.inactiveSelectionBackground": SEL_IN,
    "list.inactiveSelectionForeground": FG,
    "list.hoverBackground": HOVER,
    "list.focusBackground": SEL_IN,
    "list.highlightForeground": ACCENT,
    "list.dropBackground": SEL,

    "menu.background": t.dk,
    "menu.foreground": FG,
    "menu.selectionBackground": SEL,
    "menu.selectionForeground": FG,
    "menu.separatorBackground": BORDER,
    "menubar.selectionBackground": SEL,
    "menubar.selectionForeground": FG,

    "notification.background": t.dk,
    "notification.foreground": FG,
    "notification.border": BORDER,
    "notificationCenter.border": BORDER,

    "peekView.background": t.dk,
    "peekView.border": BORDER,
    "peekViewEditor.background": t.bg,
    "peekViewTitle.background": t.dk,
    "peekViewResult.background": t.dk,

    "terminal.background": t.bg,
    "terminal.foreground": FG,
    "terminalCursor.foreground": t.cur,
    "terminal.ansiBlack": "#2B2B2B",
    "terminal.ansiRed": "#CD3131",
    "terminal.ansiGreen": "#098658",
    "terminal.ansiYellow": "#B8A000",
    "terminal.ansiBlue": "#0451A5",
    "terminal.ansiMagenta": "#BC05BC",
    "terminal.ansiCyan": "#0598BC",
    "terminal.ansiWhite": "#595959",
    "terminal.ansiBrightBlack": "#666666",
    "terminal.ansiBrightRed": "#F14C4C",
    "terminal.ansiBrightGreen": "#19C63B",
    "terminal.ansiBrightYellow": "#E5E510",
    "terminal.ansiBrightBlue": "#3B8EEA",
    "terminal.ansiBrightMagenta": "#E647E6",
    "terminal.ansiBrightCyan": "#29B8DB",
    "terminal.ansiBrightWhite": "#A0A0A0",

    "widget.shadow": BORDER_STRONG,
    "scrollbarShadow": BORDER_STRONG,
    "scrollbarSlider.background": BORDER,
    "scrollbarSlider.hoverBackground": BORDER_STRONG,
    "scrollbarSlider.activeBackground": "#0000004D",

    "badge.background": ACCENT,
    "badge.foreground": "#FFFFFF",

    "progressBar.background": ACCENT,

    "textLink.foreground": "#0055B3",
    "textLink.activeForeground": "#0055B3",
    "textPreformat.foreground": "#A31515",
    "textBlockQuote.background": HL,
    "textBlockQuote.border": BORDER,
    "textCodeBlock.background": HL,

    "debugToolBar.background": t.dk,
    "debugExceptionWidget.background": t.dk,
    "debugExceptionWidget.border": BORDER,

    "editorInlayHint.foreground": FG_DIM,
    "editorInlayHint.background": HL,

    "walkThrough.embeddedEditorBackground": t.bg,
    "gitDecoration.addedResourceForeground": "#098658",
    "gitDecoration.modifiedResourceForeground": "#0451A5",
    "gitDecoration.deletedResourceForeground": "#CD3131",
    "gitDecoration.untrackedResourceForeground": "#098658",
    "gitDecoration.ignoredResourceForeground": FG_DIM,
    "diffEditor.insertedTextBackground": "#09865833",
    "diffEditor.removedTextBackground": "#CD313133",
    "merge.currentHeaderBackground": "#09865833",
    "merge.incomingHeaderBackground": "#0451A533",
  };
}

writeFileSync(resolve(themesDir, "eye-care-base.json"), JSON.stringify(base, null, 2) + "\n");

for (const [key, t] of Object.entries(tints)) {
  const theme = {
    name: t.label,
    include: "./eye-care-base.json",
    colors: workbenchColors(t),
  };
  writeFileSync(resolve(themesDir, `eye-care-${key}.json`), JSON.stringify(theme, null, 2) + "\n");
  console.log(`wrote themes/eye-care-${key}.json (${t.label})`);
}
