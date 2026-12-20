import mockOtt from "@/data/mockOtt.json";

export async function getWeeklyOttReleases() {
  return [...mockOtt].sort((a, b) => (a.priority ?? 2) - (b.priority ?? 2));
}

export function getOttPlatforms(releases = []) {
  return ["All", ...new Set(releases.map((item) => item.platform))];
}
