import type { Plugin } from "vite";
import { profile } from "./src/profile";

const { links, website, profileUrl, openSource } = profile;
const guide = `# ${profile.name}

> ${profile.jobTitle}, ${profile.affiliation}. ${profile.summary}

## Profile and research

- [Complete public profile (JSON)](${profileUrl}): Biography, skills, experience, education, recognition, papers, teaching, seminars, writing and projects. No JavaScript required.
- [Academic CV (PDF)](${links.cv}): Qualifications, technical skills, industry experience and academic record.
- [Research library](${links.research}): ${profile.papers.length} selected works. The JSON includes all entries, even those behind “Show all”. Accepted papers and working papers are distinct from published articles.
- [Google Scholar](${links.googleScholar}): Additional publications and citations.
- [Coauthorship path](${profile.erdosNumber.calculationUrl}): How the Erdős number was computed.

## Skills and experience

- [MathEconLib](${openSource.url}): Lean proofs, Rust estimators, code review and roadmap proposals. Merged work and open proposals are listed separately.
- [Industry and consulting](${links.industryAndConsulting}): Amazon, the World Bank and public sector work.
- [Teaching](${links.teaching}): Courses, interactive classes and case studies.
- [Seminars and external lectures](${links.seminars}): Invited talks and courses.
- [Public writing](${links.publicWriting}): Essays on AI, economics and agency.
${profile.experiments.map((item) => `- [${item.name}](${item.url}): ${item.description}`).join("\n")}

## Identity and contact

- [Homepage](${website}): Official personal website.
- [SFU faculty profile](${links.faculty}): University affiliation.
- [GitHub](${links.github}): Open source work.
- [LinkedIn](${links.linkedIn}): Professional profile.
- [Contact](${profile.contact.url}): ${profile.contact.email}
`;

// Serve identical static resources in Vite development and on GitHub Pages.
export function agentFiles(): Plugin {
  const json = JSON.stringify(profile, null, 2) + "\n";
  const files = {
    "profile.json": json,
    "agents.txt": json,
    "llms.txt": guide,
    "llm.txt": guide,
  };
  return {
    name: "public-agent-files",
    configureServer(server) {
      for (const [fileName, source] of Object.entries(files)) {
        server.middlewares.use("/" + fileName, (_request, response) => {
          const type = fileName.endsWith(".json") ? "application/json" : "text/plain";
          response.setHeader("Content-Type", type + "; charset=utf-8");
          response.end(source);
        });
      }
    },
    generateBundle() {
      for (const [fileName, source] of Object.entries(files)) {
        this.emitFile({ type: "asset", fileName, source });
      }
    },
    transformIndexHtml() {
      return [
        { tag: "link", attrs: { rel: "describedby", type: "text/plain", href: "/llms.txt" } },
        { tag: "link", attrs: { rel: "describedby", type: "application/json", href: "/profile.json" } },
      ];
    },
  };
}
