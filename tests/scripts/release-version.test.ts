import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  bumpVersion,
  decideBump,
  insertChangelogEntry,
  parseCommit,
  pickHighestTag,
} from "../../scripts/release-version.mjs";

const bumpOf = (...subjects: string[]) =>
  decideBump(subjects.map((subject) => parseCommit({ subject })));

const release = {
  version: "9.9.9",
  tag: "v9.9.9",
  previousTag: "v9.9.8",
  date: "2026-12-17",
  notes: "### Fixes\n\n- `abc1234` a fix\n",
  repoUrl: "https://example.com/repo",
};

describe("release-version", () => {
  it("derives the bump from the strongest commit in the range", () => {
    expect(bumpOf("chore: a", "docs: b", "plain subject")).toBeNull();
    expect(bumpOf("chore: a", "fix(ui): b")).toBe("patch");
    expect(bumpOf("feat: a", "fix: b")).toBe("minor");
    expect(bumpOf("feat: a", "fix!: b")).toBe("major");
    const body = "why\n\nBREAKING CHANGE: the path moved";
    expect(decideBump([parseCommit({ subject: "fix: a", body })])).toBe(
      "major"
    );
  });

  it("resets the lower parts of the version", () => {
    expect(bumpVersion("1.2.3", "patch")).toBe("1.2.4");
    expect(bumpVersion("1.2.3", "minor")).toBe("1.3.0");
    expect(bumpVersion("1.2.3", "major")).toBe("2.0.0");
  });

  it("compares tags as numbers, not as text", () => {
    expect(pickHighestTag(["v0.9.0", "v0.10.0", "v0.2.11", "nightly"])).toBe(
      "v0.10.0"
    );
    expect(pickHighestTag([])).toBeNull();
  });

  // The v0.2.0 release died here, after its tag was already public: the real
  // file has to stay insertable.
  it("puts the entry between Unreleased and the last release, once", () => {
    const changelog = readFileSync("CHANGELOG.md", "utf8");
    const next = insertChangelogEntry(changelog, release);
    const headings = (text: string) => text.match(/^## \[.*$/gm) ?? [];

    expect(headings(next)).toEqual([
      "## [Unreleased]",
      "## [9.9.9] - 2026-12-17",
      ...headings(changelog).slice(1),
    ]);
    expect(next).toContain("- `abc1234` a fix");
    expect(insertChangelogEntry(next, release)).toBe(next);
  });

  it("refuses a changelog without the Unreleased heading", () => {
    expect(() => insertChangelogEntry("# Changelog\n", release)).toThrow(
      /Unreleased/
    );
  });
});
