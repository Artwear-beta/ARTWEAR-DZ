# V96.1 — Global Font Size Controls Fix

The small/large font controls now affect all visible store text, including elements with fixed px font sizes and dynamically-rendered content.

- Small scale: 80–125%, applied to computed text sizes <= 18px.
- Large scale: 80–125%, applied to computed text sizes > 18px.
- Original computed sizes are preserved so repeated updates do not compound.
- MutationObserver applies the settings to dynamically-created product/cart/checkout content.
- Existing custom TTF font and saved `storeFontSizes` settings remain compatible.
