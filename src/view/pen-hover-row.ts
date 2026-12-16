/**
 * Pen settings' switch for the cursor under a hovering pen, on Android only.
 *
 * Many e-ink readers (Boox, Viwoods) show nothing while their EMR pen
 * hovers; with the switch on, the page draws the pen's cursor there itself,
 * as it does on the iPad (`drawsPenHoverCursor`). Marked Beta.
 */

import { t } from "../i18n/translate";
import type { PenPreferences } from "../settings-data";
import { switchRow } from "./switch-row";

/**
 * The switch, where `on` is not null (Android). A flip is saved, then
 * `redraw` empties and draws the page again: the cursor row comes and goes
 * with it.
 */
export function hoverCursorRow(
  body: HTMLElement,
  on: boolean | null,
  save: (patch: Partial<PenPreferences>) => void,
  redraw: () => void,
): void {
  if (on === null) return;
  const list = body.createDiv({ cls: "goodobsidian-switch-list" });
  const row = switchRow(list, t("toolbar.pen.hoverCursor"), on, (next) => {
    save({ hoverCursor: next });
    body.empty();
    redraw();
  });
  row.querySelector(".goodobsidian-switch-label")?.createSpan({
    cls: "goodobsidian-beta-tag",
    text: t("notebooks.importModal.beta"),
  });
}
