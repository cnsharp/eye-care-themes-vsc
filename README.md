# Eye Care Themes

[![VS Code Marketplace](https://img.shields.io/visual-studio-marketplace/v/cnsharp.eye-care-themes?label=VS%20Code%20Marketplace)](https://marketplace.visualstudio.com/items?itemName=cnsharp.eye-care-themes)
[![GitHub](https://img.shields.io/badge/GitHub-cnsharp%2Feye--care--themes--vsc-blue?logo=github)](https://github.com/cnsharp/eye-care-themes-vsc)

A set of soft, low-glare **light** color themes for Visual Studio Code, ported
from the [Eye Care Themes](https://github.com/cnsharp/eye-care-themes) IntelliJ
plugin. Compared with the default all-white UI, the softer background tints
reduce glare and feel gentler on the eyes during daytime use.

* Publisher: `cnsharp`
* Category: Themes

## Presets

| Theme | Background |
| ----- | ---------- |
| Eye Care Light Green  | `#C7EDCC` |
| Eye Care Almond Yellow | `#FAF9DE` |
| Eye Care Pink Sand    | `#FDE6E0` |
| Eye Care Sky Blue     | `#DCEAF5` |
| Eye Care Lavender     | `#E6E6FA` |

All five are light themes (`uiTheme: "vs"`). The syntax highlighting uses the
VS Code default light palette; only the workbench / editor background and
chrome are tinted.

## Usage

1. Open the Command Palette (`Ctrl/Cmd+Shift+P`).
2. Run **Preferences: Color Theme** (or **Code ▸ Settings ▸ Theme ▸ Color Theme**).
3. Pick any **Eye Care …** theme.

## Custom colors (no extension needed)

VS Code can tint any theme **natively** via `workbench.colorCustomizations`
in your `settings.json` — no extra extension required. This covers the same
ground as the IntelliJ plugin's "custom color": it recolors the UI chrome and
the editor background.

1. Make sure an **Eye Care** theme is active (**Preferences: Color Theme**).
2. Open **Settings** and search `colorCustomizations`, or add a scoped block
   to `settings.json`:

```jsonc
{
  "workbench.colorCustomizations": {
    "[Eye Care Light Green]": {
      "editor.background": "#C7EDCC",
      "activityBar.background": "#B3D5B7",
      "sideBar.background": "#B3D5B7",
      "tab.activeBackground": "#C7EDCC",
      "tab.inactiveBackground": "#B3D5B7",
      "titleBar.activeBackground": "#A6CBAD",
      "statusBar.background": "#A6CBAD",
      "editorCursor.foreground": "#2E8B57"
      // …add any key from themes/eye-care-green.json → "colors"
    }
  }
}
```

Notes:

- **Full key list:** copy the entire `colors` object from any file in
  `themes/` and paste it inside the `[Theme Name]` block, then change the hex
  values. Every workbench color key is supported.
- **Scoping:** the `[Theme Name]` wrapper limits your tint to that theme so it
  won't leak onto dark themes. Omit it to apply globally.
- **Visual picker:** in the Settings UI, every color value shows a swatch you
  can click to pick a color.
- **Syntax colors** (code highlighting) live in the theme's `tokenColors` and
  can't be overridden here — only the UI / editor chrome is recolored. This is
  the same scope as the IntelliJ custom color.

## Building from source

The themes are plain JSON, so no build step is required. To package a
`.vsix` for local install or Marketplace publish:

```bash
npm install -g @vscode/vsce
vsce package
code --install-extension eye-care-themes-1.0.0.vsix
```

The theme JSON files are generated from `scripts/gen-themes.mjs` (the shared
syntax highlighting lives in `themes/eye-care-base.json` and is merged into
each preset via the theme `include` field). Regenerate with:

```bash
node scripts/gen-themes.mjs
```

## Notes

- The IntelliJ source ships a **custom color picker** that tints the whole IDE.
  That relies on IntelliJ-platform LaF APIs and has no direct VS Code
  equivalent, so it is intentionally out of scope for this port.

## License

MIT — see [LICENSE](LICENSE).
