/**
 * Client half of the pastel melody skin.
 *
 * A single token override layer recolors the active theme in place, so both the
 * light and dark palettes pick up the pastel skin without touching the built-in
 * theme registry. Nothing else is mounted: no extra DOM, no floating artwork, so
 * the skin stays harmonious with the app's own layout.
 */
window.__ModuleLoader__.load({
  id: '@xiaotuzi/dsh-theme-pink-minimal',
  factory(require) {
    const PACKAGE_ID = '@xiaotuzi/dsh-theme-pink-minimal';

    // A blossom-pink sidebar beside a clean white conversation panel, with
    // Cinnamoroll blue only as an accent. Unknown token names are harmless:
    // they simply never match a CSS variable.
    const TOKENS = {
      '--dsw-alias-bg-base': { light: '#FFFFFF', dark: '#1B1419' },
      '--dsw-alias-bg-layer-1': { light: '#FFFFFF', dark: '#241A20' },
      '--dsw-alias-bg-layer-2': { light: '#FFF7FB', dark: '#2B1F26' },
      '--dsw-alias-bg-overlay': { light: '#FFFFFF', dark: '#2A1E24' },
      '--dsw-specific-sidebar-fill': { light: '#FFC4DE', dark: '#2E1B27' },
      '--dsw-alias-border-l1': { light: '#F6E6EE', dark: '#3E2C37' },
      '--dsw-alias-border-l2': { light: '#EAC4D7', dark: '#553C4A' },
      '--dsw-alias-border-selected': { light: '#E27CA6', dark: '#C07E9E' },
      '--dsw-alias-brand-primary': { light: '#E05C90', dark: '#F7A0C4' },
      '--dsw-alias-label-primary': { light: '#4A2E3C', dark: '#F8EDF3' },
      '--dsw-alias-label-secondary': { light: '#9A7183', dark: '#C6AEC0' },
      '--dsw-alias-label-on-color': { light: '#FFFFFF', dark: '#2B1B25' },
      '--dsw-alias-state-error-primary': { light: '#D6466E', dark: '#FF93A8' },
      '--dsw-alias-state-idle-primary': { light: '#CBAFBE', dark: '#947E8C' },
      '--dsw-alias-state-success-primary': { light: '#45A98C', dark: '#7AD6BC' },
      '--dsw-alias-state-warn-primary': { light: '#D99A2F', dark: '#F0B76A' },
      '--dsw-alias-state-business-primary': { light: '#2E86C8', dark: '#86C8EE' },
      '--dsw-alias-menu-icon': { light: '#B07C95', dark: '#C6AEC0' },
      '--dsw-alias-bg-document-selection': {
        light: 'rgba(224, 92, 144, 0.2)',
        dark: 'rgba(247, 160, 196, 0.28)',
      },
      '--dsw-alias-card-fill': { light: '#FFFFFF', dark: '#2B1F26' },
      '--dsw-alias-card-fill-hover': { light: '#FFF0F7', dark: '#34252D' },
      '--dsw-alias-card-tile-fill': { light: '#FFE4F0', dark: '#38272F' },
    };

    // Leftovers from earlier builds of this plugin (floating artwork, debug
    // boxes) are removed on load so an upgrade leaves no orphaned nodes behind.
    // Browsers normalise inline colors to `rgb(...)`, so the debug boxes are
    // matched on their computed background instead of the authored hex.
    const LEGACY_IDS = ['melody-pastel-cloud', 'melody-pastel-decor', 'melody-pastel-root'];

    function isDebugBox(node) {
      const background = node.style && node.style.backgroundColor;
      return background === 'rgb(255, 0, 128)' || background === '#ff0080';
    }

    function removeLegacyNodes() {
      for (const id of LEGACY_IDS) document.getElementById(id)?.remove();
      for (const node of Array.from(document.querySelectorAll('div'))) {
        if (isDebugBox(node)) node.remove();
      }
    }

    return {
      inject: ['theme'],
      apply(ctx) {
        removeLegacyNodes();

        ctx.effect(() => ctx.theme.overrideTokens(PACKAGE_ID, TOKENS));
      },
    };
  },
});
