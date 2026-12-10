import { describe, expect, it } from "vitest";
import profileData from "@content/source/profile.json";
import { profileSchema } from "@content/schema/profile.schema";
import { STUDIO_PROJECTS, VERIFIED_SKILLS } from "@content/projects";
import { usePortfolioStore } from "@/stores/usePortfolioStore";

describe("Profile & Content Data Integrity", () => {
  it("validates profile.json against profileSchema", () => {
    const result = profileSchema.safeParse(profileData);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Nurten Osmanova");
      expect(result.data.projects.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("ensures every ArtStation project has EN and AZ copy plus real renders", () => {
    expect(STUDIO_PROJECTS.length).toBeGreaterThanOrEqual(2);
    for (const project of STUDIO_PROJECTS) {
      expect(project.verified).toBe(true);
      expect(project.en.title.length).toBeGreaterThan(0);
      expect(project.az.title.length).toBeGreaterThan(0);
      expect(project.gallery.length).toBeGreaterThan(0);
    }
  });

  it("includes verified skills in both EN and AZ", () => {
    expect(VERIFIED_SKILLS.length).toBeGreaterThanOrEqual(8);
    for (const skill of VERIFIED_SKILLS) {
      expect(skill.en.length).toBeGreaterThan(0);
      expect(skill.az.length).toBeGreaterThan(0);
    }
  });

  it("updates Zustand portfolio shader mode and quality tiers", () => {
    const store = usePortfolioStore.getState();
    store.setShaderMode("clay");
    expect(usePortfolioStore.getState().shaderMode).toBe("clay");
    store.setQuality("medium");
    expect(usePortfolioStore.getState().quality).toBe("medium");
    store.setShaderMode("final");
    store.setQuality("high");
  });
});
