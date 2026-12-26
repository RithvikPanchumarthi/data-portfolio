#!/usr/bin/env python3
"""Build src/data/knowledge.json for the "Ask about Rithvik" chat widget.

Reads the site's own content (src/data/portfolioData.js, loaded through Node because it is a
pure-data ES module, and src/data/github.json) and turns it into question/answer entries the
widget matches against in the browser. Answers only restate that data: nothing is invented.

Run: npm run build:knowledge   (also runs in CI after sync:github, before the build)
Standard library only.
"""

from __future__ import annotations

import json
import re
import subprocess
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "src" / "data"
OUT = DATA / "knowledge.json"

STOPWORDS = {
    "a", "an", "and", "the", "of", "for", "to", "in", "on", "with", "at", "by", "from", "or",
    "is", "are", "was", "his", "he", "him", "rithvik", "panchumarthi", "what", "which", "who",
    "does", "do", "did", "about", "me", "tell", "&", "—", "-", "|", "/",
}


def load_portfolio() -> dict:
    script = (
        "import('./src/data/portfolioData.js')"
        ".then(m => process.stdout.write(JSON.stringify(m.portfolioData)))"
    )
    out = subprocess.run(
        ["node", "--input-type=module", "-e", script],
        cwd=ROOT, check=True, capture_output=True, text=True,
    )
    return json.loads(out.stdout)


def load_github() -> dict:
    path = DATA / "github.json"
    return json.loads(path.read_text()) if path.exists() else {"repos": []}


def words(*texts: str) -> list[str]:
    """Lower-cased tokens from titles, technologies and names, minus filler words."""
    found: list[str] = []
    for text in texts:
        for token in re.findall(r"[a-z0-9+#.]+", (text or "").lower()):
            token = token.strip(".")
            if len(token) > 1 and token not in STOPWORDS and token not in found:
                found.append(token)
    return found


def link(label: str, href: str | None) -> list[dict]:
    return [{"label": label, "href": href}] if href else []


def span(start: str | None, end: str | None) -> str:
    return f"{start or '?'} – {end or 'present'}"


def entry(entry_id: str, topic: str, keywords: list[str], answer: str, links: list[dict] | None = None) -> dict:
    return {"id": entry_id, "topic": topic, "keywords": keywords, "answer": answer, "links": links or []}


def recruiter_answers(data: dict) -> list[dict]:
    profile, site = data["profile"], data["site"]
    base = site["editions"]["liveUrl"]
    pipelines = data["pipelines"]
    stages = {stage["key"]: stage for stage in pipelines["stages"]}
    curi = next(role for role in profile["experience"] if role["company"] == "Curi")
    martian = next(project for project in data["projects"] if project["id"] == 9)
    stack = profile["headline"].split(" | ", 1)[1].removesuffix(", BI")
    skills = [skill["name"] for skill in site["about"]["skills"]]
    bi = [name for name in skills if name in {"Power BI", "Tableau"}]
    gcp = next(name for name in skills if name.startswith("GCP "))
    certs = [cert["name"] for cert in profile["certifications"] if cert.get("featured") and not cert.get("hidden")]
    contact = {row["label"]: row for row in site["contact"]["rows"]}
    name = site["header"]["name"]
    gates = "; ".join(gate["name"] for gate in data["workbench"]["qualityGates"])

    return [
        entry(
            "aeo-databricks-medallion", "How does Rithvik build Databricks medallion lakehouse pipelines?",
            ["build", "databricks", "medallion", "lakehouse", "bronze", "silver", "gold", "pipelines"],
            f"{name} works on {curi['company']}'s Databricks medallion platform. "
            f"{pipelines['context']['summary']} Bronze: {stages['bronze']['summary']} "
            f"Silver: {stages['silver']['summary']} Gold: {stages['gold']['summary']} "
            "Only data that passes the Silver checks moves to Gold.",
            link("Curi medallion pipelines", f"{base}#pipelines"),
        ),
        entry(
            "aeo-insurance-modeling", "How does Rithvik model insurance and healthcare data in Silver and Gold?",
            ["model", "modeling", "insurance", "healthcare", "medical", "silver", "gold", "claims", "policy"],
            f"On {curi['company']}'s platform for insurance and medical data, {name} builds Silver Delta "
            f"tables with SQL conversion notebooks. The insurance model includes {', '.join(stages['silver']['entities'])}. "
            f"Gold is the analytics-ready layer and receives data only after Silver checks pass: {gates}.",
            link("Silver entities and data quality gates", f"{base}#pipelines"),
        ),
        entry(
            "aeo-cloud-stack", "What cloud platforms, languages and BI tools does Rithvik work with?",
            ["cloud", "platforms", "languages", "bi", "tools", "stack", "azure", "databricks",
             "snowflake", "gcp", "sql", "python", "power", "tableau"],
            f"{name}'s core data engineering stack includes {stack}. His BI tools include "
            f"{' and '.join(bi)}. The portfolio lists {gcp} among his skills.",
            link("Portfolio profile and skills", base),
        ),
        entry(
            "aeo-location-contact", "Where is Rithvik based and how can recruiters contact him about availability?",
            ["location", "based", "minneapolis", "usa", "recruiters", "contact", "availability", "available", "hire"],
            f"{name} is based in {contact['Location']['value']}. For recruiting inquiries or to confirm "
            "availability, use the portfolio contact form, email or LinkedIn.",
            link("Portfolio contact form", f"{base}#contact")
            + link("Email", contact["Email"]["href"]) + link("LinkedIn", contact["LinkedIn"]["href"]),
        ),
        entry(
            "aeo-microsoft-certifications", "Which Microsoft certifications does Rithvik list?",
            ["microsoft", "certifications", "certified", "dp-203", "dp-600", "dp-900"],
            f"{name} lists these featured Microsoft certifications: {'; '.join(certs)}.",
            link("Portfolio training and certifications", f"{base}#contact"),
        ),
        entry(
            "aeo-agentic-engineering", "What AI and multi-agent data engineering work has Rithvik done?",
            ["ai", "agentic", "multi-agent", "agents", "martian", "dynamics"],
            f"{name} showcases {martian['title']}, a Git-backed AI data team with a human merge gate. "
            + " ".join(martian["highlights"][:2]),
            link("Portfolio projects", f"{base}#projects"),
        ),
    ]


def build(data: dict, github: dict) -> dict:
    profile, site = data["profile"], data["site"]
    socials = {s["label"]: s["href"] for s in site["header"]["socialLinks"]}
    linkedin = profile.get("linkedinUrl") or socials.get("LinkedIn")
    entries: list[dict] = []

    # Who he is
    about = site["about"]
    entries.append(entry(
        "intro", "Who is Rithvik",
        ["who", "introduce", "introduction", "summary", "overview", "background", "yourself", "bio"],
        f"Rithvik Panchumarthi is a {profile['headline'].split(' | ')[0]} based in {site['hero']['location']}. "
        + " ".join(f"{f['title']}: {f['text']}" for f in about.get("focus", []))
        + f" Core stack: {profile['headline'].split(' | ', 1)[-1]}.",
        link("LinkedIn", linkedin),
    ))

    # Current role and full experience
    experience = profile.get("experience", [])
    current = [e for e in experience if not e.get("end")]
    if current:
        role = current[0]
        entries.append(entry(
            "current-role", "Current role",
            ["current", "currently", "now", "today", "job", "work", "works", "working", "role", "company",
             "employer", "position"] + words(role["company"], role["role"]),
            f"Rithvik is a {role['role']} at {role['company']} (since {role['start']}). "
            + " ".join(role.get("highlights", [])[:2]),
            link("LinkedIn", linkedin),
        ))
    for index, role in enumerate(experience):
        highlights = " ".join(role.get("highlights", []))
        entries.append(entry(
            f"experience-{index}", f"{role['role']} at {role['company']}",
            ["experience"] + words(role["company"], role["role"], role.get("location", "")),
            f"{role['role']} at {role['company']} ({span(role.get('start'), role.get('end'))}"
            + (f", {role['location']}" if role.get("location") else "") + ")."
            + (f" {highlights}" if highlights else ""),
        ))
    if experience:
        lines = "; ".join(f"{e['role']}, {e['company']} ({span(e.get('start'), e.get('end'))})" for e in experience)
        entries.append(entry(
            "experience", "Work history",
            ["experience", "history", "career", "previous", "past", "roles", "jobs", "worked", "years", "resume", "cv"],
            f"Work history, newest first: {lines}.",
            link("LinkedIn", linkedin),
        ))

    # Education and certifications
    education = profile.get("education", [])
    if education:
        lines = "; ".join(f"{e['degree']}, {e['school']} ({e['start']} – {e['end']})" for e in education)
        entries.append(entry(
            "education", "Education",
            ["education", "degree", "degrees", "university", "college", "school", "study", "studied", "masters",
             "master's", "bachelor", "btech"] + words(*(e["school"] for e in education)),
            f"Education: {lines}.",
        ))
    certifications = profile.get("certifications", [])
    if certifications:
        names = "; ".join(c["name"] + (f" ({c['issuer']})" if c.get("issuer") else "") for c in certifications)
        entries.append(entry(
            "certifications", "Certifications",
            ["certification", "certifications", "certified", "certificate", "certificates", "cert", "certs",
             "dp-203", "dp-900", "dp-600", "dp203", "dp900", "dp600", "microsoft", "azure"],
            f"Certifications: {names}.",
            link("LinkedIn", linkedin),
        ))

    # Skills
    skills = [s["name"] for s in about.get("skills", [])]
    if skills:
        entries.append(entry(
            "skills", "Skills",
            ["skills", "skill", "tools", "stack", "technologies", "tech", "expertise", "know", "languages",
             "good"] + words(*skills),
            "Skills: " + ", ".join(skills) + ".",
        ))

    # Projects, one entry each plus an overview
    projects = data.get("projects", [])
    for project in projects:
        links = link("Code", project.get("github")) + link("Live demo", project.get("demo"))
        entries.append(entry(
            f"project-{project['id']}", project["title"],
            ["project"] + words(project["title"], *project.get("technologies", [])),
            f"{project['title']}: {project['description']}"
            + (f" Highlights: {' '.join(project.get('highlights') or [])}" if project.get("highlights") else "")
            + f" Built with {', '.join(project.get('technologies', []))}.",
            links,
        ))
    if projects:
        featured = [p["title"] for p in projects if p.get("featured")]
        others = [p["title"] for p in projects if not p.get("featured")]
        entries.append(entry(
            "projects", "Projects",
            ["projects", "project", "portfolio", "built", "build", "examples", "showcase", "featured"],
            f"Featured projects: {'; '.join(featured)}." + (f" Also: {'; '.join(others)}." if others else "")
            + " Ask about any of them by name.",
            link("Projects section", "#projects"),
        ))

    # Pipelines (the Curi medallion)
    pipelines = data.get("pipelines")
    if pipelines:
        stages = " → ".join(s["name"] for s in pipelines.get("stages", []))
        entries.append(entry(
            "pipelines", "Data pipelines",
            ["pipeline", "pipelines", "medallion", "bronze", "silver", "gold", "databricks", "spark", "airflow",
             "architecture", "etl", "elt", "delta", "lakehouse"],
            f"{pipelines['context']['role']}: {pipelines['context']['summary']} Stages: {stages}.",
            link("Pipelines section", "#pipelines"),
        ))

    # GitHub
    repos = [r for r in github.get("repos", []) if not r.get("fork")]
    user = github.get("user") or {}
    if repos:
        names = ", ".join(r["name"] for r in repos[:8])
        entries.append(entry(
            "github", "GitHub",
            ["github", "repo", "repos", "repositories", "code", "source", "open"],
            f"{user.get('publicRepos', len(repos))} public repositories on GitHub. Recently active: {names}.",
            link("GitHub", user.get("htmlUrl") or socials.get("GitHub")),
        ))

    # Building with AI
    cursor = (data.get("aiStats") or {}).get("cursor") or {}
    facts = []
    if cursor.get("tokens"):
        facts.append(f"{cursor['tokens'] / 1e6:.1f}M tokens")
    if cursor.get("agents"):
        facts.append(f"{cursor['agents']} agents")
    if cursor.get("longestRunningAgent"):
        facts.append(f"longest-running agent {cursor['longestRunningAgent']}")
    if cursor.get("models"):
        facts.append("models " + ", ".join(cursor["models"]))
    if facts:
        entries.append(entry(
            "ai", "Building with AI",
            ["ai", "agent", "agents", "agentic", "cursor", "claude", "llm", "tokens", "models", "genai"],
            f"Builds with AI coding agents. Cursor stats (as of {cursor.get('asOf', 'n/a')}): {', '.join(facts)}.",
        ))

    # Contact, resume, location
    email = socials.get("Email")
    contact_links = link("LinkedIn", linkedin) + link("GitHub", socials.get("GitHub")) + link("Email", email)
    entries.append(entry(
        "contact", "Contact",
        ["contact", "reach", "email", "mail", "hire", "hiring", "message", "connect", "touch", "linkedin",
         "talk", "available", "availability", "opportunity", "opportunities"],
        "Reach Rithvik through the contact form on this page, by email, or on LinkedIn.",
        link("Contact form", "#contact") + contact_links,
    ))
    resume = site["hero"].get("resume") or {}
    if resume.get("href"):
        entries.append(entry(
            "resume", "Resume",
            ["resume", "cv", "download", "links"],
            "Resume and links are on his Linktree.",
            link(resume.get("label", "Resume"), resume["href"]),
        ))
    entries.append(entry(
        "location", "Location",
        ["location", "located", "based", "live", "lives", "city", "relocate", "relocation", "remote"],
        f"Based in {site['hero']['location']}.",
    ))
    entries.extend(recruiter_answers(data))

    return {
        "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "greeting": "Hi! Ask me about Rithvik: his current role, projects, skills, certifications or how to reach him.",
        "suggestions": ["Current role", "Projects", "Skills", "Certifications", "Contact"],
        "fallback": {
            "answer": "I don't have that one yet. Try asking about his role, projects, skills or certifications, "
                      "or reach Rithvik directly.",
            "links": link("Contact form", "#contact") + link("LinkedIn", linkedin),
        },
        "entries": entries,
    }


def main() -> None:
    knowledge = build(load_portfolio(), load_github())
    OUT.write_text(json.dumps(knowledge, indent=2, ensure_ascii=False) + "\n")
    print(f"Wrote {OUT.relative_to(ROOT)} ({len(knowledge['entries'])} entries)")


if __name__ == "__main__":
    main()
