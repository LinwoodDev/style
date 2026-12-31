# `@linwooddev/style`

A lightweight, customizable SCSS design system for Linwood web projects. It
ships SCSS source and compiled CSS, with no client-side JavaScript dependency.

[Browse the live component showcase](https://style.linwood.dev)

## Installation

```sh
pnpm add @linwooddev/style
```

## Usage

```scss
@use "@linwooddev/style";
```

Customize the theme with Sass's module configuration:

```scss
@use "@linwooddev/style" with (
  $color-primary: #7c5cff,
  $color-background: #18181b,
  $color-background-text: #e4e4e7,
  $border-radius: 0.75rem
);
```

The main configuration options include colors, breakpoints, spacing, sizing,
typography, border radius, and the `$enable-default-styling` switch. See
[`scss/_vars.scss`](scss/_vars.scss) for the complete list and defaults.

### Color schemes

The default palette follows the system color scheme. Set `data-theme="light"`
or `data-theme="dark"` on `<html>` to override it. Remove the attribute to
resume automatic updates. No JavaScript is required for system mode.

The Sass color variables configure the dark palette. Override the `--ls-*`
properties after importing the stylesheet to customize both schemes.

### Mixins only

Reusable button, input, and typography mixins are available from the mixin
entry point:

```scss
@use "@linwooddev/style/scss/mixins.scss" as linwood;

.my-action {
  @include linwood.button-base;
}
```

### Plain CSS

Bundlers that understand a package's `style` field can load the compiled CSS
directly:

```js
import "@linwooddev/style/css/main.css";
```

## Accessibility defaults

Linwood Style keeps native control behavior and provides visible keyboard focus,
44px minimum control heights, selectable read-only fields, reduced-motion
support, and forced-colors borders. Disabled controls remain discoverable to
pointer users instead of suppressing pointer events.

Responsive `.show-*` and `.hide-*` utilities use container queries. Place them
inside a `.container` or `.container-{breakpoint}` element, or establish your
own ancestor with `container-type: inline-size`.

## Development

From the repository root, use `pnpm build` to compile the package or
`pnpm --filter @linwooddev/style watch` while editing SCSS.

This package is released under the [MIT License](../../LICENSE).

## Shared site components

Use the main stylesheet, or load just these components and their color tokens
with `@use "@linwooddev/style/scss/components";`.

```html
<ul class="ls-project-grid">
  <li>
    <a class="ls-project-card" href="/flow/" style="--ls-accent: #35cdef">
      <img src="/logos/flow.svg" alt="" width="100" height="100" />
      Flow
    </a>
  </li>
</ul>
```

- Place an optional `.ls-status` inside the card or next to a heading. Give an icon-only status an accessible name.
- Use `.ls-feature` with `.ls-feature__copy` and `.ls-feature__visual` for text and a screenshot. Add `.ls-feature--reverse` to show the image first on wide screens. Keep the text first in the DOM.
- Use `.ls-footer` for a brand or social links alongside a wrapping `.ls-footer__group` of legal links. An optional `.ls-footer__meta` row spans the full width.

### Astro footer

Import `SiteFooter` from `@linwooddev/style/components/SiteFooter.astro` alongside the web stylesheet. Supply a local logo URL and the project home link. The optional default slot accepts extra links. Social icons use inline Phosphor glyphs.

```astro
<SiteFooter name="Linwood Flow" logo="/img/logo.svg" href="/de/"
  imprint="Impressum" privacy="Datenschutzerklärung" />
```

The shared Sass defaults are `$border-radius` (0.75rem) for controls and images, `$card-radius` (1rem) for cards and `$feature-radius` (1.5rem) for feature sections.
