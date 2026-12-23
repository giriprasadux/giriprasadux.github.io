import explanation from "@/assets/business-rules/explanation-page.png";
import note from "@/assets/business-rules/note-stays.png";
import oneField from "@/assets/business-rules/one-field.png";
import phaseOne from "@/assets/business-rules/phase-1-pattern.png";
import reviewed from "@/assets/business-rules/reviewed-not-complete.png";
import ruleFlow from "@/assets/business-rules/rule-and-control-flow.png";
import sevenSteps from "@/assets/business-rules/seven-steps.png";
import type { CaseStudy } from "../types";

/** The quick read: one field, told as a story. The full study stays the default. */
export const businessRulesQuick: CaseStudy = {
  lead: "AI can tell you what old code does. But how do you know it’s right? I follow one field from start to finish to show what it takes to trust the answer.",
  // Same six facts as the full version, in plainer words, so the header keeps its layout.
  meta: [
    { term: "Role", detail: "Solo Product Designer" },
    { term: "Context", detail: "A work project on replacing old COBOL systems, then my own follow-up exploration" },
    { term: "Users", detail: "Miners: the people who dig through COBOL programs and write down the business rules" },
    { term: "Worked with", detail: "Four miners in research, and senior architects who set the requirements" },
    {
      term: "Outcome",
      detail: "Designed, but never built or tested with users. Made-up sample data, because I couldn’t use client data",
    },
    { term: "Phase 2 tools", detail: "Figma, Claude Code and other AI tools" },
  ],
  links: [{ label: "Try the prototype", href: "#prototype" }],
  hero: {
    kind: "image",
    picture: {
      src: explanation,
      alt: "Prototype page for the field INVOICE-AMOUNT. The rule Add sales tax is open, with an evidence panel showing its source lines and one missing source.",
    },
    caption: "A rule next to the code lines behind it. Sample data.",
  },
  sections: [
    {
      id: "problem",
      matches: "problem",
      label: "The problem",
      title: "One number. Four programs. One of them is missing.",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Before a company can replace an old COBOL system, someone has to figure out what it does. That person is called a **miner**. To explain one field, they follow it through every program that uses it.",
          ],
        },
        {
          type: "figure",
          picture: {
            src: oneField,
            alt: "INVOICE-AMOUNT is built by INVPROC01, read by PAYPOST03 and RPTGEN04, and depends on TAXCALC, whose source is missing",
          },
          caption: "The field I’ll follow: INVOICE-AMOUNT. Sample data.",
        },
      ],
    },
    {
      id: "journey",
      matches: "observations",
      label: "The journey",
      title: "I watched four miners work. Here’s where it broke down",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Each one shared their screen and did a normal task while talking me through it. They got stuck, they waited, and they left the product to finish the job.",
          ],
        },
        {
          type: "journey",
          lanes: ["What the miner does", "Where the work breaks", "What Phase 1 proposed"],
          stages: [
            {
              title: "Find the field",
              flow: "clear",
              does: "Finds the field to document in one area of the product.",
              response: "Start the analysis here, from the field’s own row.",
            },
            {
              title: "Trace the logic",
              flow: "stuck",
              does: "Follows it through conditions, paragraphs, copybooks and calls.",
              breaks: { title: "Stuck", detail: "Can’t easily move forward.", observed: true },
              response: "Show logic as a graph and as statements, side by side.",
            },
            {
              title: "Carry it over",
              flow: "repeat",
              does: "Takes the field’s name to another area of the product.",
              breaks: { title: "Repeated work", detail: "Enters details again.", observed: false },
              response: "Carry the name across, already filled in.",
            },
            {
              title: "Wait to continue",
              flow: "wait",
              does: "Waits before moving to the next step.",
              breaks: { title: "Waiting", detail: "Work pauses before it can go on.", observed: true },
              response: "Run in the background, and notify when the document is ready.",
            },
            {
              title: "Finish the document",
              flow: "leave",
              does: "Completes the workflow to get a document.",
              breaks: { title: "Left the product", detail: "Uses external tools to finish.", observed: true },
              response: "Preview the document inside the application.",
            },
          ],
          key: {
            observed: "Shown by miners in the sessions",
            reported: "From the problem miners and architects described",
          },
        },
        {
          type: "more",
          label: "How I ran the sessions",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "I started each session by watching the miner work and think out loud. That way we talked about real work, not a wish list. Then I asked what worked, what didn’t, how they got around problems, whether they trusted the results, and the one thing they’d change.",
                "**Limits.** Four people, all from the same team setting. I no longer have my detailed notes, so I only share what I’m sure of. No quotes, no counts.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "first-design",
      matches: "initial",
      label: "First design",
      title: "My first design: one place for the whole job",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "In Phase 1, you start from the field and end with a document. The logic shows up twice: as a diagram, and as plain sentences written by AI.",
          ],
        },
        {
          type: "figure",
          picture: {
            src: phaseOne,
            alt: "The Phase 1 pattern: AI-written statements beside a control-flow graph, under one notice to review for accuracy. It left three questions open: which statements need checking, against what, and what if something is missing?",
          },
          caption: "Schematic of the Phase 1 pattern, redrawn with generic labels.",
        },
        { type: "turn", text: "It told people to check the AI. It never told them what to check." },
        {
          type: "more",
          label: "What the architects asked for, and how the design evolved",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "Senior architects set the goals. Designing the answer was my job. They wanted something that would:",
              ],
            },
            {
              type: "list",
              items: [
                "create readable documents that mix rules, data flow and visuals",
                "show the conditions that control how data moves",
                "trace one variable across programs",
                "pull related cases from several programs into one place",
                "let experts review it to make it more accurate",
                "support more than one output format",
              ],
            },
            { type: "text", paragraphs: ["The idea went through three rounds:"] },
            {
              type: "list",
              ordered: true,
              items: [
                "**Trace and list.** Follow a variable by hand and list the cases that change it.",
                "**Show the path.** Add a visual call chain.",
                "**Bring them together.** Put the call chain and the cases in one view.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "question",
      matches: "iteration",
      label: "The question",
      title: "What would you need before you trust an AI’s answer?",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "I explored that question in Phase 2, on my own time, for my portfolio. It led to three design decisions. I’ll show each one on a single rule from our field: **Add sales tax**.",
          ],
        },
      ],
    },
    {
      id: "proof",
      matches: "trust",
      label: "Decision 1: proof",
      title: "Show the proof, part by part",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "I split every rule into parts. Each part points to the code lines behind it, or says plainly that there aren’t any.",
          ],
        },
        {
          type: "proof",
          claim: "Add sales tax",
          parts: [
            { part: "When", says: "Always, after the discount step", lines: "L403-405", found: true },
            { part: "What changes", says: "Tax is added to the invoice amount", lines: "L453", found: true },
            { part: "Outcome", says: "TAXCALC works out the tax", lines: "L451 → TAXCALC", found: false },
          ],
          note: "“Found” means the lines are there. It doesn’t mean the rule is right. Simplified from the prototype.",
        },
        {
          type: "more",
          label: "The trade-off",
          blocks: [
            {
              type: "text",
              paragraphs: [
                "AI can point to the right lines and still get them wrong. So “found” and “reviewed” are kept apart. It’s harder to learn than one green tick, but one tick would promise more than we know.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "gap",
      matches: "trust",
      label: "Decision 2: gaps",
      title: "Let a gap stay a gap",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "A person can review a rule. But reviewing it doesn’t bring the missing code back. So the label shows both.",
          ],
        },
        {
          type: "states",
          items: [
            {
              label: "Evidence incomplete",
              detail: "The tax program, TAXCALC, is missing, so nobody can check it.",
              tone: "gap",
            },
            {
              label: "Reviewed · Known gap",
              detail: "A miner adds a note with what they know. The gap is still marked.",
              tone: "known",
            },
            {
              label: "Traced",
              detail: "The missing code turns up and the rule is rewritten. The note stays. The old review is removed.",
              tone: "traced",
            },
          ],
        },
        {
          type: "more",
          label: "The screens, and the trade-off",
          blocks: [
            {
              type: "figure",
              picture: {
                src: reviewed,
                alt: "Rule 3 before review, marked Evidence incomplete, and after review, marked Reviewed and Known gap",
              },
              caption: "Reviewed, but not complete.",
            },
            {
              type: "figure",
              picture: {
                src: note,
                alt: "Three states of rule 3: code missing, code found, rule rewritten and traced. The note stays the whole time. The review is removed at the end.",
              },
              caption: "The note stays. The review doesn’t.",
            },
            {
              type: "text",
              paragraphs: [
                "Removing the review means more work for reviewers. But keeping it would let an old approval cover code nobody has looked at.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "voices",
      matches: "trust",
      label: "Decision 3: voices",
      title: "Make AI and code look different",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "The AI suggests what the code means. The diagram shows what the code actually says. They’re linked, but each one is clearly labelled.",
          ],
        },
        {
          type: "voices",
          items: [
            {
              source: "AI generated",
              says: "Apply the customer discount when the discount rate is greater than zero.",
              role: "AI’s reading of the code. Check it.",
            },
            {
              source: "From source, not generated",
              says: "IF DISCOUNT-RATE > ZERO",
              role: "The code itself. Exact, but it doesn’t explain why.",
              code: true,
            },
          ],
        },
        {
          type: "more",
          label: "The screen, and who can say what",
          blocks: [
            {
              type: "figure",
              picture: {
                src: ruleFlow,
                alt: "A rule marked AI generated beside a control-flow graph marked from source, not generated",
              },
              caption: "Connected, but not the same claim.",
            },
            {
              type: "points",
              items: [
                { term: "Source analysis", detail: "Says what’s in the code. Can’t say what it means." },
                { term: "AI", detail: "Suggests what it means. Can’t check its own work." },
                {
                  term: "People",
                  detail: "Fix and review. Can’t make missing code count as found.",
                },
              ],
            },
            {
              type: "text",
              paragraphs: [
                "The trade-off: you switch between two views. This is a design idea; nothing real runs behind the prototype.",
              ],
            },
          ],
        },
      ],
    },
    {
      id: "prototype",
      matches: "prototype",
      label: "Try it",
      title: "Try it yourself",
      blocks: [
        {
          type: "text",
          paragraphs: [
            "Pick INVOICE-AMOUNT, create an explanation, then check the sales tax rule. The data is made up, and the AI steps are faked.",
          ],
        },
        {
          type: "prototype",
          title: "Legacy Intelligence prototype",
          poster: { src: explanation, alt: "Preview of the prototype’s explanation page" },
          embed:
            "https://embed.figma.com/proto/SVp7bAoWCr9myjfIZYDiml/Legacy-Intelligence?node-id=23-1663&starting-point-node-id=23%3A1663&page-id=0%3A1&scaling=contain&content-scaling=fixed&footer=false&viewport-controls=false&embed-host=share",
          flows: [
            {
              label: "Generate an explanation",
              href: "https://www.figma.com/proto/SVp7bAoWCr9myjfIZYDiml/?node-id=23-1663&starting-point-node-id=23-1663&scaling=contain",
            },
            {
              label: "Find an explanation",
              href: "https://www.figma.com/proto/SVp7bAoWCr9myjfIZYDiml/?node-id=24-3428&starting-point-node-id=24-3428&scaling=contain",
            },
          ],
        },
        {
          type: "more",
          label: "All seven steps, and what’s faked",
          blocks: [
            {
              type: "figure",
              picture: {
                src: sevenSteps,
                alt: "Seven prototype screens: find, choose scope, generate, review, verify, correct, reuse",
              },
              caption: "From one field to a document you can reuse. Prototype screens, faked analysis.",
            },
            {
              type: "table",
              head: ["What’s in the prototype", ""],
              rows: [
                [
                  "**Working interactions**",
                  "Navigation, scope choice, filters, sorting, rule and node selection, review, undo, counts, export options",
                ],
                ["**Simulated**", "Generation, source arriving, regeneration, export and download"],
                ["**Prefilled samples**", "COBOL-style code, explanations, search, edits, notes"],
                [
                  "**Proposed only**",
                  "COBOL analysis, AI generation, evidence checking, source versions, exported documents",
                ],
              ],
            },
          ],
        },
      ],
    },
    {
      id: "outcome",
      matches: "outcome",
      label: "Where it stands",
      title: "Where it stands, and what I’d test next",
      blocks: [
        {
          type: "points",
          items: [
            { term: "Phase 1", detail: "Designed, but never built." },
            {
              term: "Phase 2",
              detail: "A clickable prototype. Not tested with users yet, so I don’t claim any results.",
            },
            {
              term: "First thing I’d test",
              detail: "Do people read “Traced” as “we found the code” or as “this is correct”?",
            },
            {
              term: "My part",
              detail:
                "I ran the research, set the design direction and made every design decision. Architects set the requirements. I used Claude Code to help build the Figma prototype.",
            },
          ],
        },
        {
          type: "more",
          label: "Open questions, and my role in detail",
          blocks: [
            {
              type: "points",
              items: [
                {
                  term: "What I’d test with miners",
                  detail:
                    "Do they read “Traced” as “found” or “correct”? Can they find a rule’s code quickly? Does “reviewed, with a known gap” make sense? Does removing a review feel fair? Is it clear what’s included? Do big diagrams still work?",
                },
                {
                  term: "What I’d work out with architects and engineers",
                  detail:
                    "Hidden links and calls made while the program runs. How accurately the flow can be rebuilt. Versions when one rule is rewritten. Clashes between new AI output and human edits. Very large programs and missing code.",
                },
              ],
            },
            {
              type: "text",
              paragraphs: [
                "**Phase 1.** I planned and ran the research with four miners, defined the design problem and designed the first version through each round. Senior architects gave the requirements and technical direction. I didn’t own the product or write the technical requirements.",
                "**Phase 2.** I took the design further, set its direction, made and critiqued the design decisions, and reviewed the result. I used Claude Code and other AI tools to help build the Figma prototype.",
                "I didn’t write any software in either phase.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
