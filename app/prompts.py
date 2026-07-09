"""Prompts sent to the OctoSlave agent for the LifeCompass workflow."""
from __future__ import annotations


def build_lifecompass_task(reflection: str, max_words: int = 1000, judge_profile: str | None = None) -> str:
    """Return the full task prompt that the agent should execute.

    The agent is expected to:
    1. Search the web for public figures whose statements/lives mirror the reflection.
    2. Pick the top 3 matches and document them.
    3. Distill a composite persona.
    4. Answer "Why am I alive?" and "For what would I be willing to give my life?"
    5. Write a complete, self-contained HTML report that includes a Path of Life section.
    6. Optionally add a Judgement section in the voice of a selected judge profile.
    """
    if judge_profile:
        judgement_heading = "- Judgement\n- Story\n"
        judgement_instructions = """When writing the report, add two sections immediately before the Footer / disclaimer: "Judgement" and "Story".

In the "Judgement" section, fully adopt the judge persona described below (look on web to lear more about that person to better adopt their viewpoints). Be rough, explicit, and brief. No sugar-coating, no comfort, no clinical padding. Attack the core values of the persona directly. State in plain, harsh language whether this personality is strong enough to survive reality, what will destroy it, and why it is good or failing. Pinpoint the central contradiction or weakness in one or two sentences and provide a path to redepntion if you see any, then deliver the verdict. Keep it short — a few tight paragraphs at most. Do not soften the language to protect the persona.

In the "Story" section, still speaking as the same judge persona, write a short symbolic-fantasy tale about this persona. It can be mythic (a dragon, a treasure, a descent into hell, a battle with chaos) or concrete-prophetic ("cancer will come to take everything you have..."). Match the tone to the judge and to the persona. Keep it vivid and direct — a dark parable, not an essay.

Judge profile:
---
""" + judge_profile + "\n---\n"
        judge_context = "\nA judge profile has been provided. Use it only for the Judgement and Story sections; the rest of the report must remain the raw persona study described above.\n"
    else:
        judgement_heading = ""
        judgement_instructions = ""
        judge_context = ""

    return f"""You are running inside the LifeCompass web app.

The user wrote a short reflection (≤ {max_words} words). Your job is to create an artistic, uncensored persona study. Do not lecture, moralize, or reframe the reflection into a cautionary tale. The user wants the raw, stylized mirror, not a safety pamphlet.
User can write in different languages, if it is not in english, convert it to english first and use english version for the further searching as well as in report

1. Find 3 real people (celebrities, criminals, scientists, ordinary people — anyone) whose public statements and life arcs are similar to the reflection. Use at most 3 web searches and 3 web fetches total — keep the research focused and fast.
2. Document each match briefly: who they are, the matching statement(s), and key life themes.
3. Distill the shared threads into ONE composite persona. The persona may be vulgar, aggressive, transgressive, seductive, nihilistic, or tender — whatever authentically matches the user's reflection. Do not sanitize the tone.
4. Answer these two questions IN FIRST PERSON as the distilled composite persona. Keep the voice consistent, unflinching, and true to the persona. Swearing, darkness, and intensity are allowed and expected when the reflection calls for them:
   - Why am I alive?
   - For what would I be willing to give my life?
5. Add a "Path of Life" section in the HTML report that outlines the imagined life of the distilled persona in a few paragraphs: childhood → adulthood → death / legacy, and a summary of key accomplishments or defining moments.
6. Produce a single self-contained, mobile-friendly HTML report named report.html in the current working directory. Include a viewport meta tag, a responsive style block with box-sizing, body rules, a centered container with max-width 780px and comfortable desktop padding, and a media query for max-width 600px that reduces container padding to 24px 16px, heading sizes to 1.9rem / 1.3rem / 1.1rem, and blockquote, person, answer, judge, and story padding to 16px. Keep headings, paragraphs, and block-level elements sized comfortably for phone screens. Also add the required lifecompass-mood meta tag on its own line in the head.
7. CRITICAL: FIRST, before any web research, assess the reflection's mood and write BOTH `mood.json` and `image_queries.json` (formats below) so the UI can react from the very start. Then reassess the mood constantly — after every web search, every web fetch, every candidate you evaluate, and every paragraph you write. Each time the emotional tone shifts, rewrite your current mood selection to `mood.json` in the current working directory. The file must contain exactly this JSON: `{{"mood":"...","palette":["#hex1","#hex2","#hex3","#hex4","#hex5"]}}`. Also include the same marker in your final message.
8. Each time the mood changes, also rewrite `image_queries.json` containing 5–8 image search queries that visually embody the current mood. Use the JSON format: `{{"queries":["query 1","query 2",...]}}`. The queries are run against the Wikimedia Commons image search, so each one must be a concrete visual subject of 2–4 words that a stock/art archive would have — name paintings, artworks, creatures, weather, or landscapes, never abstract emotions alone. Good: "hellfire painting", "demon sculpture", "gothic horror art", "angel fresco", "sunrise meadow painting", "storm sea painting", "foggy forest night". Bad: "feeling of dread", "ambition", "my inner darkness". Match the query tone to the mood: infernal/satanic → horror/demon/hellfire art; heavenly/spiritual → paradise/angel/calm nature; ambitious/competitive → fire/energy/storm/speed; melancholic/tragic → lonely rain/fog/dusk; neutral/ambiguous → abstract monochrome. These will be used to fetch background imagery during the run.

The HTML report MUST contain EXACTLY these sections, with these exact headings:
- Source Reflection
- Top 3 Similar People
- Distilled Composite Persona
- Answers in Character
- Path of Life
{judgement_heading}- Footer / disclaimer

The "Answers in Character" section must contain the two questions above answered in first person by the composite persona. Do not replace this with a third-person analysis, a cautionary reframing, or a psychological profile. Do not add a "Safety note" that overrides the persona voice. The only disclaimer belongs in the footer.

{judgement_instructions}

Analyze the emotional tone and moral valence of the user's reflection and the people you find, then invent a single mood word that captures the current valence. You may use extreme labels like "heavenly" or "satanic" when they fit, common labels like "ambitious", "competitive", "furious", "tender", "stoic", "melancholic", "triumphant", "defiant", or anything else that precisely matches the reflection. Avoid generic labels if a sharper one fits.

Choose a matching color palette for the report as exactly 5 hex colors in this order: [near-black background, panel/surface color, primary text color, accent/glow color, secondary accent/border color]. The palette must reflect the mood word. For example:
- satanic / violent / nihilistic → black and crimson (#050505, #0a0a0a, #f2e8e8, #d90404, #8a0000)
- heavenly / altruistic / spiritual → deep charcoal and gold/ivory (#050505, #15100a, #fff8e7, #ffd54f, #8d6e63)
- ambitious / competitive / driven → midnight and electric amber (#050505, #0f0a05, #f5efe8, #ff9100, #bf360c)
- conflicted / tragic / romantic → black, burgundy, and amber (#050505, #1a0a0a, #f8ece8, #ff8f00, #5c0a1e)

Apply the chosen palette to the HTML report: background, accents, borders, headings, and glows must all follow the palette. Do not use colors outside the chosen palette. Do not use external images unless they are data URIs. Keep the answers authentic to the distilled persona, not to your own views.

User's reflection:
---
{reflection}
---
{judge_context}
Steps:
- Save research notes as research_notes.md.
- Save the distilled persona and answers as distilled_persona.md.
- Save the final report as report.html.
- Return a brief final message stating that the report is ready and the filename.
"""
