import { readFileSync } from "fs";
import path from "path";
import { describe, expect, it } from "vitest";

import {
  AnnouncementDateSource,
  AnnouncementToken,
  EMPTY_ANNOUNCEMENT_FILL,
  getDatesForYear,
  getTemplateTokens,
  getUnknownTemplateTokens,
  hasUnfilledTokens,
  renderAnnouncementBody,
} from "./announcements";

// Read from the migration itself, so the test covers the wording that is
// actually seeded rather than a copy that could drift from it.
const readSeededBody = (migration: string) => {
  const sql = readFileSync(
    path.resolve(__dirname, "../supabase/migrations", migration),
    "utf8"
  );
  const match = sql.match(/\$body\$([\s\S]*?)\$body\$/);
  if (!match) {
    throw new Error(`No $body$ block in ${migration}`);
  }
  return match[1];
};

describe("winter holidays announcement", () => {
  const body = readSeededBody(
    "20261222120000_add_winter_holidays_announcement.sql"
  );
  const template = {
    id: 1,
    body,
    fixed_month: null,
    fixed_day: null,
    default_duration_days: 5,
  };

  it("asks for a from date and a to date, and nothing it cannot fill", () => {
    expect(getTemplateTokens(body)).toEqual([
      AnnouncementToken.StartDate,
      AnnouncementToken.EndDate,
      AnnouncementToken.ReturnDate,
      AnnouncementToken.ReturnDay,
    ]);
    expect(getUnknownTemplateTokens(body)).toEqual([]);
  });

  it("has no dates of its own, so they are always picked by hand", () => {
    expect(getDatesForYear(template, 2026)).toMatchObject({
      startDate: "",
      endDate: "",
      source: AnnouncementDateSource.None,
    });
  });

  it("announces 28 December – 1 January off and Monday, 4 January back", () => {
    const fill = {
      ...EMPTY_ANNOUNCEMENT_FILL,
      startDate: "2026-12-28",
      endDate: "2027-01-01",
    };
    const message = renderAnnouncementBody(body, fill);

    // The last day off is a Friday and is kept as picked: the weekend after
    // it is not folded into the stated break.
    expect(message).toContain(
      "from 28 December 2026 to 1 January 2027."
    );
    // The weekend is skipped when working out the first day back.
    expect(message).toContain(
      "Office operations will resume on Monday, 4 January 2027"
    );
    expect(hasUnfilledTokens(body, fill)).toBe(false);
  });

  it("leaves the tokens showing until both dates are picked", () => {
    expect(hasUnfilledTokens(body, EMPTY_ANNOUNCEMENT_FILL)).toBe(true);
    expect(
      hasUnfilledTokens(body, {
        ...EMPTY_ANNOUNCEMENT_FILL,
        startDate: "2026-12-28",
      })
    ).toBe(true);
  });
});
