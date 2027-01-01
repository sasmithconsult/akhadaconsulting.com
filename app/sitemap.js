export default function sitemap() {
  const base = "https://akhadaconsulting.com";
  const paths = [
    "",
    "/offshore",
    "/advisory",
    "/insights",
    "/offshore-team-key-person-dependency",
    "/reviewing-offshore-work",
    "/offshore-team-cost-savings",
    "/founder-keeps-changing-priorities",
    "/why-outsourcing-fails-and-how-to-fix-it",
    "/new-manager-still-doing-old-job",
    "/employee-keeps-missing-deadlines",
    "/how-to-find-the-real-constraint",
    "/reducing-founder-dependency",
    "/why-managers-escalate-decisions",
    "/when-to-hire-a-coo",
    "/execution",
    "/execution/global-teams",
    "/why-offshore-teams-fail",
    "/execution/global-teams/dedicated-operator",
    "/affordable-housing-advisory",
    "/podcast",
    "/scott-smith",
    "/contact",
    "/privacy-policy",
    "/terms-of-service",
  ];

  return paths.map((path) => ({
    url: `${base}${path}`,
    ...(path === "/offshore-team-key-person-dependency" ? { lastModified: "2026-12-31" } : {}),
    ...(path === "/reviewing-offshore-work" ? { lastModified: "2026-12-14" } : {}),
    ...(path === "/offshore-team-cost-savings" ? { lastModified: "2026-11-30" } : {}),
  }));
}

