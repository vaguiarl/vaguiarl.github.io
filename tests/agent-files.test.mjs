import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (file) => readFileSync(new URL("../dist/" + file, import.meta.url), "utf8");
const profile = JSON.parse(read("profile.json"));

test("agents can discover the profile without executing JavaScript", () => {
  assert.equal(read("agents.txt"), read("profile.json"));
  assert.equal(read("llm.txt"), read("llms.txt"));
  assert.ok(read("llms.txt").includes(profile.profileUrl));
  for (const page of ["", "matheconlib/", "erdos/", "conscious-life/", "moral-life/"]) {
    const html = read(page + "index.html");
    assert.match(html, /rel="describedby"[^>]*href="\/profile\.json"/);
    assert.match(html, /rel="describedby"[^>]*href="\/llms\.txt"/);
  }
});

test("research records are complete, unambiguous and not limited to the first screen", () => {
  assert.ok(profile.papers.length >= 22);
  assert.equal(new Set(profile.papers.map((paper) => paper.title)).size, profile.papers.length);
  for (const paper of profile.papers) {
    assert.ok(paper.authors.includes(profile.name), paper.title);
    assert.ok(Number.isInteger(paper.year) && paper.venue, paper.title);
    assert.ok(["accepted", "working paper", "published"].includes(paper.status));
    assert.equal(new URL(paper.url).protocol, "https:");
    if (paper.doi) assert.equal(paper.url, "https://doi.org/" + paper.doi);
    if (paper.arxivId) assert.equal(paper.url, "https://arxiv.org/abs/" + paper.arxivId);
  }
  const entangled = profile.papers.find((paper) => paper.title === "Entangled vs. Separable Choice");
  assert.deepEqual(entangled.authors, ["Nail Kashaev", "Martin Plávala", profile.name]);
  for (const link of [entangled.slidesUrl, entangled.slidesPdfUrl, entangled.appendixUrl, profile.links.cv]) {
    const path = new URL(link).pathname.slice(1);
    assert.ok(read(path.endsWith("/") ? path + "index.html" : path).length);
  }
});
