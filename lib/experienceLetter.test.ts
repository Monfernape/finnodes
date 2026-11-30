import { describe, expect, it } from "vitest";

import { buildExperienceLetterContent } from "@/lib/experienceLetter";

const letter = {
  employee_name: "Example Employee",
  designation: "Junior Business Developer",
  date_of_joining: "2024-01-15",
  served_until: null,
  technologies: ["grafana", "datadog"],
  mentions_client: true,
};
const signOff = { signOffName: "Muhammad Usman", signOffTitle: "Co-Founder" };

describe("experience letter role wording", () => {
  it("uses sales responsibilities even when an existing letter has engineering technologies", () => {
    const content = buildExperienceLetterContent(letter, signOff);
    const text = JSON.stringify(content);

    expect(content.opening).toContain("Junior Business Developer");
    expect(content.assignment).toContain("sales and business development");
    expect(content.responsibilities.join(" ")).toContain("qualifying leads");
    expect(content.responsibilities.join(" ")).toContain("business proposals");
    expect(text).not.toMatch(/Grafana|Datadog|backend|code reviews|technical proficiency|assigned to work with/i);
    expect(content.opening).toContain("15 January 2024");
    expect(content.signOffName).toBe(signOff.signOffName);
  });

  it("supports former sales employees without engineering claims", () => {
    const content = buildExperienceLetterContent(
      { ...letter, designation: "Sales Executive", served_until: "2026-02-01", technologies: [] },
      signOff,
    );

    expect(content.opening).toContain("until 1 February 2026");
    expect(content.assignment).toContain("supported DevNodes");
    expect(content.responsibilitiesLead).toBe("His primary responsibilities included:");
    expect(content.closing[0]).toContain("demonstrated communication");
    expect(JSON.stringify(content)).not.toContain("currently serving");
  });

  it("preserves the engineering letter for technical roles", () => {
    const content = buildExperienceLetterContent(
      { ...letter, designation: "Software Engineer", technologies: ["react", "nodejs"] },
      signOff,
    );

    expect(content.assignment).toContain("backend infrastructure");
    expect(content.responsibilities.join(" ")).toContain("React");
    expect(content.responsibilities.join(" ")).toContain("code reviews");
    expect(content.closing[0]).toContain("technical proficiency");
  });
});
