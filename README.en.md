# Pink minimal theme

A blossom pink palette for the DeepSeek Harness web UI: pink sidebar on the left, clean white conversation panel, colors only 鈥?no layout changes.

![Theme preview](docs/preview.svg)

## Highlights

- **Colors only**: overrides 22 `--dsw-*` design tokens through `ctx.theme.overrideTokens`; no layout, no overlays, no interaction changes
- **Light and dark**: the dark side is a soft plum night, not pure black
- **Instant**: applies as soon as it is installed, no restart; disabling the plugin restores the built-in palette
- **No dependencies**: a few KB, nothing to build

## Palette

| Use | Light | Dark |
| --- | --- | --- |
| Sidebar | `#FFC4DE` blossom pink | `#2E1B27` |
| Conversation panel | `#FFFFFF` white | `#1B1419` |
| Header | `#FFF7FB` | `#241A20` |
| Brand | `#E05C90` | `#F7A0C4` |
| Text | `#4A2E3C` | `#F8EDF3` |
| Sky-blue accent | `#2E86C8` | `#86C8EE` |

## Install

Use **Add plugin** on the Plugins page, or:

```sh
dsh plugin --profile <profile> add @xiaotuzi/dsh-theme-pink-minimal
```

## Notes

- To go back to the built-in look, disable the plugin on the Plugins page.
- To tweak the colors, edit the `TOKENS` table in `client.js`; each token carries a `light` and a `dark` value.

## Compatibility

- Requires a DeepSeek Harness with web client plugins (`dsh.client.platform: "web"`)
- Uses the `theme` service only

## License

MIT
