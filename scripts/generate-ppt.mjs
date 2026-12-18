#!/usr/bin/env node
/**
 * Generates the Professional 12-Slide Widescreen (16:9) Executive Presentation Deck
 * modeled directly on the visual language, color architecture, and custom vector
 * flowcharts of Silent_Bridge_Presentation_cb5d50dd.pdf, distilled cleanly into
 * 12 crisp slides with all charts populated, reconciled 64-sign & promoted 144-sign
 * results, revised 6-page NCDTE conference paper, and live #study Deaf ISL harness.
 *
 * Visual Language (matching reference PDF):
 *   - Deep Navy (#0D2137) full-bleed Cover + centered serif Title Banners
 *   - Signature 4px Teal (#0E8A96) accent stripe under every header bar
 *   - Soft Cool Alabaster / Ice-Slate (#F3F6FA) slide canvas
 *   - Pure white elevated rounded cards (#FFFFFF, 1px #D5DEE8 border)
 *   - Soft Ice-Teal KPI & highlight cards (#E6F4F5, #A5D8DD border)
 *   - Warm Amber reverse-pipeline & callout cards (#FEF5E7, #E08E2B border)
 *   - Custom multi-lane vector System Architecture (Slide 5), 7-step + 6-step
 *     Methodology flow (Slide 6), and BiGRU / BiGRU-CTC Red-Box diagram (Slide 7)
 *   - Clean bottom institutional footer + slide number (1..12)
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import PptxGenJS from "pptxgenjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, "..");
const REPORT_DIR = path.join(ROOT, "frontend", "public", "report");
const DOCS_PAPER_DIR = path.join(ROOT, "docs", "paper");

const FONT_SERIF = "Georgia";
const FONT_SANS = "Calibri";
const TOTAL_SLIDES = 13;

const C = {
  navy: "0D2137",
  navyDark: "081728",
  teal: "0E8A96",
  tealDeep: "0B6F79",
  tealSoft: "F0F9FA",
  tealBorder: "99D5DC",
  blueLane: "F4F8FD",
  blueBorder: "3B6EA5",
  purpleLane: "F8F5FD",
  purpleBorder: "7E57C2",
  amber: "C96B16",
  amberSoft: "FFFBF2",
  amberBorder: "E5A952",
  red: "B91C1C",
  redSoft: "FEF2F2",
  bg: "FFFFFF",
  white: "FFFFFF",
  headTint: "F1F5F9",
  rowAlt: "F8FAFC",
  ink: "0F172A",
  body: "1E293B",
  muted: "475569",
  subtle: "64748B",
  border: "CBD5E1",
};

function readImageDataUri(filePath) {
  if (!fs.existsSync(filePath)) return null;
  const ext = path.extname(filePath).toLowerCase();
  const mime = ext === ".jpg" || ext === ".jpeg" ? "image/jpeg" : "image/png";
  const base64 = fs.readFileSync(filePath).toString("base64");
  return `data:${mime};base64,${base64}`;
}

const IMAGES = {
  logo: readImageDataUri(path.join(REPORT_DIR, "bmsce_logo.jpg")),
  figResults: readImageDataUri(path.join(REPORT_DIR, "fig_results.png")),
  figRobustness: readImageDataUri(path.join(REPORT_DIR, "fig_robustness.png")),
  figUiAvatar: readImageDataUri(path.join(REPORT_DIR, "fig_ui_avatar.png")),
};

function addRefChrome(slide, pptx, slideNum, title) {
  slide.background = { color: C.white };

  // Crisp executive top edge rule (Navy + Teal) on pure white canvas
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 13.333,
    h: 0.055,
    fill: { color: C.navy },
    line: { color: C.navy, width: 0 },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0.055,
    w: 13.333,
    h: 0.025,
    fill: { color: C.teal },
    line: { color: C.teal, width: 0 },
  });

  // Centered Deep Navy Georgia serif title on pure white
  slide.addText(title, {
    x: 0.5,
    y: 0.16,
    w: 12.333,
    h: 0.62,
    fontFace: FONT_SERIF,
    fontSize: 24.5,
    color: C.navy,
    align: "center",
    valign: "middle",
  });

  // Clean hairline rule under header + centered Teal accent bar
  slide.addShape(pptx.ShapeType.line, {
    x: 0.42,
    y: 0.88,
    w: 12.493,
    h: 0,
    line: { color: C.border, width: 0.9 },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 5.766,
    y: 0.865,
    w: 1.8,
    h: 0.032,
    fill: { color: C.teal },
    line: { color: C.teal, width: 0 },
  });

  // Clean hairline footer on pure white
  slide.addShape(pptx.ShapeType.line, {
    x: 0.42,
    y: 7.06,
    w: 12.493,
    h: 0,
    line: { color: C.border, width: 0.8 },
  });
  slide.addText("Silent Bridge · B.M.S. College of Engineering · Dept. of CSBS · 2026–2027", {
    x: 0.42,
    y: 7.12,
    w: 10.5,
    h: 0.26,
    fontFace: FONT_SANS,
    fontSize: 9.5,
    color: C.subtle,
    valign: "middle",
  });
  slide.addText(`${slideNum} / ${TOTAL_SLIDES}`, {
    x: 12.1,
    y: 7.12,
    w: 0.82,
    h: 0.26,
    fontFace: FONT_SANS,
    fontSize: 9.5,
    bold: true,
    color: C.navy,
    align: "right",
    valign: "middle",
  });
}

function addNumberedCard(slide, pptx, x, y, w, h, num, title, desc, darkBadge = false) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.08,
    fill: { color: C.white },
    line: { color: C.border, width: 0.8 },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: x + 0.18,
    y: y + 0.22,
    w: 0.46,
    h: 0.46,
    fill: { color: darkBadge ? C.navy : C.teal },
    line: { color: darkBadge ? C.navy : C.teal, width: 0 },
  });
  slide.addText(String(num), {
    x: x + 0.18,
    y: y + 0.22,
    w: 0.46,
    h: 0.46,
    fontFace: FONT_SANS,
    fontSize: 13,
    bold: true,
    color: C.white,
    align: "center",
    valign: "middle",
  });
  slide.addText(title, {
    x: x + 0.78,
    y: y + 0.14,
    w: w - 0.94,
    h: 0.3,
    fontFace: FONT_SERIF,
    fontSize: 12.5,
    bold: true,
    color: C.navy,
    valign: "middle",
  });
  slide.addText(desc, {
    x: x + 0.78,
    y: y + 0.45,
    w: w - 0.94,
    h: h - 0.55,
    fontFace: FONT_SANS,
    fontSize: 10.0,
    color: C.body,
    lineSpacingMultiple: 1.18,
    valign: "top",
  });
}

function addTealStatCard(slide, pptx, x, y, w, h, val, desc) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.08,
    fill: { color: C.tealSoft },
    line: { color: C.tealBorder, width: 0.9 },
  });
  slide.addText(val, {
    x: x + 0.22,
    y: y + 0.14,
    w: 1.85,
    h: h - 0.28,
    fontFace: FONT_SERIF,
    fontSize: 23,
    bold: false,
    color: C.navy,
    valign: "middle",
  });
  slide.addText(desc, {
    x: x + 2.15,
    y: y + 0.14,
    w: w - 2.35,
    h: h - 0.28,
    fontFace: FONT_SANS,
    fontSize: 10.5,
    color: C.body,
    lineSpacingMultiple: 1.22,
    valign: "middle",
  });
}

function addFlowBox(slide, pptx, x, y, w, h, title, sub, borderCol, fillCol = C.white) {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.12,
    fill: { color: fillCol },
    line: { color: borderCol, width: 1.25 },
  });
  const textRuns = [{ text: title, options: { bold: true, fontSize: 8.3, color: C.ink } }];
  if (sub) {
    textRuns.push({ text: `\n${sub}`, options: { italic: true, fontSize: 7.4, color: C.muted } });
  }
  slide.addText(textRuns, {
    x: x + 0.04,
    y: y + 0.03,
    w: w - 0.08,
    h: h - 0.06,
    fontFace: FONT_SANS,
    align: "center",
    valign: "middle",
    lineSpacingMultiple: 1.08,
  });
}

function addArrow(slide, pptx, x, y, w, color = C.navy, left = false) {
  slide.addShape(pptx.ShapeType.line, {
    x,
    y,
    w,
    h: 0,
    line: {
      color,
      width: 1.2,
      beginArrowType: left ? "triangle" : "none",
      endArrowType: left ? "none" : "triangle",
    },
  });
}

function hCell(text) {
  return { text, options: { bold: true, fill: { color: C.headTint }, color: C.navy } };
}
function bCell(text, color = C.navy) {
  return { text, options: { bold: true, color } };
}

async function generatePptxFile() {
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE"; // 13.333 x 7.5 in
  pptx.author = "H S Thanush (1BM23CB066), Kiran M K (1BM23CB068), Manoj G U (1BM24CB401)";
  pptx.company = "B.M.S. College of Engineering — Department of CSBS";
  pptx.subject = "Silent Bridge — 12-Slide Professional Presentation (Reference Design)";
  pptx.title =
    "SILENT BRIDGE: REAL-TIME BIDIRECTIONAL INDIAN SIGN LANGUAGE AND KANNADA TRANSLATION WITH 3D AVATAR";

  // =========================================================================
  // SLIDE 1: EXECUTIVE PURE-WHITE COVER SLIDE
  // =========================================================================
  {
    const s = pptx.addSlide();
    s.background = { color: C.white };

    // Architectural top edge rule (Navy + Teal)
    s.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: 13.333,
      h: 0.08,
      fill: { color: C.navy },
      line: { color: C.navy, width: 0 },
    });
    s.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0.08,
      w: 13.333,
      h: 0.035,
      fill: { color: C.teal },
      line: { color: C.teal, width: 0 },
    });

    s.addText("B.M.S. COLLEGE OF ENGINEERING, BENGALURU.", {
      x: 0.8,
      y: 0.62,
      w: 11.73,
      h: 0.36,
      fontFace: FONT_SANS,
      fontSize: 19,
      bold: true,
      color: C.navy,
      align: "center",
    });
    s.addText("Department of Computer Science and Business Systems.", {
      x: 0.8,
      y: 1.0,
      w: 11.73,
      h: 0.28,
      fontFace: FONT_SANS,
      fontSize: 13.5,
      color: C.muted,
      align: "center",
    });

    if (IMAGES.logo) {
      s.addShape(pptx.ShapeType.roundRect, {
        x: 6.22,
        y: 1.44,
        w: 0.9,
        h: 0.9,
        rectRadius: 0.08,
        fill: { color: C.white },
        line: { color: C.border, width: 1.0 },
      });
      s.addImage({ data: IMAGES.logo, x: 6.3, y: 1.52, w: 0.74, h: 0.74 });
    }

    s.addText(
      "SILENT BRIDGE: REAL-TIME BIDIRECTIONAL\nINDIAN SIGN LANGUAGE AND KANNADA\nTRANSLATION WITH 3D AVATAR.",
      {
        x: 0.9,
        y: 2.52,
        w: 11.53,
        h: 2.0,
        fontFace: FONT_SERIF,
        fontSize: 28,
        color: C.navy,
        align: "center",
        valign: "middle",
        lineSpacingMultiple: 1.26,
      }
    );

    // Subtle centered Teal accent bar below title
    s.addShape(pptx.ShapeType.rect, {
      x: 5.866,
      y: 4.66,
      w: 1.6,
      h: 0.04,
      fill: { color: C.teal },
      line: { color: C.teal, width: 0 },
    });

    // Clean hairline above bottom credits
    s.addShape(pptx.ShapeType.line, {
      x: 0.6,
      y: 5.42,
      w: 12.133,
      h: 0,
      line: { color: C.border, width: 0.8 },
    });

    // Bottom Left: Guidance
    s.addText("UNDER THE GUIDANCE OF:", {
      x: 0.6,
      y: 5.58,
      w: 5.2,
      h: 0.24,
      fontFace: FONT_SANS,
      fontSize: 10.5,
      bold: true,
      color: C.tealDeep,
    });
    s.addText("Tejaswini K", {
      x: 0.6,
      y: 5.84,
      w: 5.2,
      h: 0.3,
      fontFace: FONT_SANS,
      fontSize: 15,
      bold: true,
      color: C.navy,
    });
    s.addText("Assistant Professor, Department of CSBS.\nHoD: Dr. R Ashok Kumar  ·  Principal: Dr. Bheemsha Arya", {
      x: 0.6,
      y: 6.18,
      w: 5.8,
      h: 0.46,
      fontFace: FONT_SANS,
      fontSize: 10.5,
      color: C.muted,
      lineSpacingMultiple: 1.2,
    });

    // Bottom Right: Presented By (Sorted USNs)
    s.addText("PRESENTED BY:", {
      x: 7.4,
      y: 5.54,
      w: 5.33,
      h: 0.24,
      fontFace: FONT_SANS,
      fontSize: 10.5,
      bold: true,
      color: C.tealDeep,
      align: "right",
    });
    s.addText(
      "H S Thanush — 1BM23CB066\nKiran M K — 1BM23CB068\nManoj G U — 1BM24CB401",
      {
        x: 7.4,
        y: 5.82,
        w: 5.33,
        h: 0.92,
        fontFace: FONT_SANS,
        fontSize: 13.5,
        bold: true,
        color: C.navy,
        align: "right",
        lineSpacingMultiple: 1.3,
      }
    );

    // Subtle light footer strip with crisp Teal bottom edge
    s.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 6.95,
      w: 13.333,
      h: 0.51,
      fill: { color: C.rowAlt },
      line: { color: C.border, width: 0.5 },
    });
    s.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 7.44,
      w: 13.333,
      h: 0.06,
      fill: { color: C.teal },
      line: { color: C.teal, width: 0 },
    });
    s.addText("Academic Year 2026–2027  ·  NCDTE Conference Research & B.E. Final Year Project", {
      x: 0.6,
      y: 7.03,
      w: 10.5,
      h: 0.34,
      fontFace: FONT_SANS,
      fontSize: 10,
      color: C.muted,
      valign: "middle",
    });
    s.addText(`1 / ${TOTAL_SLIDES}`, {
      x: 11.7,
      y: 7.03,
      w: 1.03,
      h: 0.34,
      fontFace: FONT_SANS,
      fontSize: 10,
      bold: true,
      color: C.navy,
      align: "right",
      valign: "middle",
    });
  }

  // =========================================================================
  // SLIDE 2: TABLE OF CONTENTS (CLEAN 2-COLUMN EXECUTIVE AGENDA)
  // =========================================================================
  {
    const s = pptx.addSlide();
    addRefChrome(s, pptx, 2, "Table of Contents");

    const tocItems = [
      ["01", "Abstract", "System overview & 4 headline benchmarks", "Slide 03"],
      ["02", "Introduction & Problem Statement", "ISL accessibility gap, Kannada SOV & privacy barriers", "Slide 04"],
      ["03", "Objectives & Literature Survey", "4 project objectives & prior SLR / avatar benchmarks", "Slide 05"],
      ["04", "System Architecture (Simplified)", "Two-way flow: ISL → Kannada & Kannada → 3D Avatar", "Slide 06"],
      ["05", "Proposed Methodology (1/2)", "7-stage forward ISL pipeline & 6-stage reverse IK path", "Slide 07"],
      ["06", "Proposed Methodology (2/2)", "GRU, BiGRU & CTC roles in isolated vs. continuous models", "Slide 08"],
      ["07", "Hardware & Software Requirements", "Minimum vs. recommended hardware, stack & 16 modules", "Slide 09"],
      ["08", "Results (1/2): Isolated Accuracy", "64 → 144-sign gains (87.2% / 81.7%) & confusion analysis", "Slide 10"],
      ["09", "Results (2/2): Robustness & Latency", "Ablation, 101-sentence CTC, CPU latency & avatar audit", "Slide 11"],
      ["10", "Comparison & Future Roadmap", "Literature comparison, 5-axis scaling & Deaf study (#study)", "Slide 12"],
      ["11", "Conclusion & Paper Contribution", "Key findings, 6-page NCDTE manuscript & 79-page report", "Slide 13"],
      ["LIVE", "Live System Demonstration", "Real-time webcam ISL ↔ Kannada, 3D avatar & #study app", "Demo"],
    ];

    tocItems.forEach(([num, heading, sub, ref], idx) => {
      const col = idx < 6 ? 0 : 1;
      const row = idx % 6;
      const x = 0.44 + col * 6.32;
      const y = 1.12 + row * 0.87;
      const isLive = num === "LIVE";

      s.addShape(pptx.ShapeType.roundRect, {
        x,
        y,
        w: 6.12,
        h: 0.76,
        rectRadius: 0.08,
        fill: { color: isLive ? C.tealSoft : C.white },
        line: { color: isLive ? C.tealBorder : C.border, width: 0.9 },
      });
      s.addShape(pptx.ShapeType.roundRect, {
        x: x + 0.14,
        y: y + 0.16,
        w: 0.62,
        h: 0.44,
        rectRadius: 0.08,
        fill: { color: isLive ? C.tealDeep : C.headTint },
        line: { color: isLive ? C.tealDeep : C.tealBorder, width: 0.8 },
      });
      s.addText(num, {
        x: x + 0.14,
        y: y + 0.16,
        w: 0.62,
        h: 0.44,
        fontFace: FONT_SANS,
        fontSize: isLive ? 8.5 : 10.5,
        bold: true,
        color: isLive ? C.white : C.navy,
        align: "center",
        valign: "middle",
      });
      s.addText(
        [
          { text: `${heading}\n`, options: { fontFace: FONT_SERIF, fontSize: 11.4, bold: true, color: C.navy } },
          { text: sub, options: { fontFace: FONT_SANS, fontSize: 8.6, color: C.muted } },
        ],
        { x: x + 0.88, y: y + 0.08, w: 4.18, h: 0.6, valign: "middle", lineSpacingMultiple: 1.16 }
      );
      s.addText(ref, {
        x: x + 5.1,
        y: y + 0.18,
        w: 0.88,
        h: 0.4,
        fontFace: FONT_SANS,
        fontSize: 9.0,
        bold: true,
        color: C.tealDeep,
        align: "right",
        valign: "middle",
      });
    });

    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.44,
      y: 6.44,
      w: 12.44,
      h: 0.44,
      rectRadius: 0.06,
      fill: { color: C.headTint },
      line: { color: C.border, width: 0.75 },
    });
    s.addText(
      "SILENT BRIDGE  ·  Dept. of CSBS, B.M.S. College of Engineering  ·  13-Slide Executive Defense & NCDTE Conference Overview",
      {
        x: 0.6,
        y: 6.48,
        w: 12.12,
        h: 0.36,
        fontFace: FONT_SANS,
        fontSize: 9.4,
        italic: true,
        color: C.navy,
        align: "center",
        valign: "middle",
      }
    );
  }

  // =========================================================================
  // SLIDE 3: ABSTRACT (PROSE LEFT + 4 ICE-TEAL CARDS)
  // =========================================================================
  {
    const s = pptx.addSlide();
    addRefChrome(s, pptx, 3, "Abstract");

    s.addText(
      "Deaf and hard-of-hearing Indian Sign Language (ISL) users and Kannada speakers lack two-way assistive tools; most ISL systems stop at English glosses or require cloud video uploads.\n\n" +
        "Silent Bridge recognises ISL from an ordinary webcam: MediaPipe hand and face landmarks form a 147-D per-frame feature vector (hands-face-v2), segmented by motion and classified by a BiGRU ensemble with 3-view test-time augmentation. A separate BiGRU-CTC decoder fused with a sentence classifier handles continuous ISL sentences. Recognised glosses become natural Kannada SOV text and kn-IN speech.\n\n" +
        "In reverse, typed or spoken Kannada is normalised, matched to a 187-phrase vocabulary and played on a Three.js 3D Analytic IK avatar across 161 cleaned clips. Users can add custom signs in-browser via cosine prototype matching (≥ 0.82) without retraining. Stack: React/TypeScript, MediaPipe WASM, PyTorch, ONNX Runtime Web, FastAPI, Three.js.",
      {
        x: 0.55,
        y: 1.24,
        w: 7.15,
        h: 5.4,
        fontFace: FONT_SANS,
        fontSize: 13.5,
        color: C.body,
        lineSpacingMultiple: 1.32,
        valign: "top",
      }
    );

    // 4 Signature Ice-Teal Metric Cards on the Right
    addTealStatCard(
      s,
      pptx,
      8.05,
      1.22,
      4.73,
      1.24,
      "87.2%",
      "promoted 144-sign accuracy on 524 held-out videos (84.7% shared 314; 64-sign model: 81.5%, macro-F1 0.800 → 0.850)"
    );
    addTealStatCard(
      s,
      pptx,
      8.05,
      2.62,
      4.73,
      1.24,
      "81.7%",
      "unseen Amrita signers on 144-sign model (64-sign: 76.5% vs. 54.5% LogReg baseline; McNemar p = 0.003)"
    );
    addTealStatCard(
      s,
      pptx,
      8.05,
      4.02,
      4.73,
      1.24,
      "29.2%",
      "exact-sentence accuracy on 154 unseen-round videos, 101 closed sentences (~29× chance; GER 0.883 → 0.685)"
    );
    addTealStatCard(
      s,
      pptx,
      8.05,
      5.42,
      4.73,
      1.24,
      "367 → 0",
      "mid-sign avatar arm drops after trajectory cleaning (161 clips, −36% wrist jitter, 60 fps Three.js IK)"
    );
  }

  // =========================================================================
  // SLIDE 4: INTRODUCTION & PROBLEM STATEMENT (CIRCLE CARDS)
  // =========================================================================
  {
    const s = pptx.addSlide();
    addRefChrome(s, pptx, 4, "Introduction & Problem Statement");

    const cards = [
      [1, "Indian Sign Language & Barriers", "A complete visual-spatial language (handshape, location, movement, facial NMM). Over 63M Indians have hearing loss, >300,000 in Karnataka, with <400 certified ISL interpreters.", false],
      [2, "Regional Kannada Access Gap", "Public counters in Karnataka (hospitals, banks, railways) run in Kannada (a Dravidian SOV language), whereas published ISL research stops at English glosses.", false],
      [3, "Continuous Co-Articulation", "Sign boundaries are unmarked in live video streams; co-articulation blurs consecutive signs and literal gloss strings omit Kannada copulas and case suffixes.", false],
      [4, "Facial & Non-Manual Cues Matter", "Many signs share handshapes and differ solely by hand position relative to the face (EAT vs. NOSE); brows and head carry grammar (questions, negation).", false],
      [5, "Hardware Cost & Cloud Privacy", "Sensor gloves and depth cameras cost ₹40,000–₹1,20,000; GPU video CNNs and cloud video AI create cost and privacy barriers for public desks.", false],
      [6, "Static Dictionaries & Two-Way Loop", "Fixed video lookups cannot play novel sentences or add local terms. Both the Deaf signer and hearing Kannada speaker must communicate seamlessly.", true],
    ];

    cards.forEach(([num, title, desc, dark], idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      addNumberedCard(
        s,
        pptx,
        0.5 + col * 6.26,
        1.18 + row * 1.62,
        6.06,
        1.48,
        num,
        title,
        desc,
        dark
      );
    });

    // Signature Ice-Teal Motivation Banner at bottom (Ref Page 5 style)
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.5,
      y: 6.1,
      w: 12.33,
      h: 0.78,
      rectRadius: 0.08,
      fill: { color: C.tealSoft },
      line: { color: C.tealBorder, width: 0.9 },
    });
    s.addText(
      "These gaps motivate Silent Bridge: a real-time, bidirectional ISL ↔ Kannada translation system with a 3D avatar that keeps all raw webcam video browser-local and runs on commodity CPU hardware.",
      {
        x: 0.72,
        y: 6.18,
        w: 11.9,
        h: 0.62,
        fontFace: FONT_SANS,
        fontSize: 11.5,
        italic: true,
        color: C.navy,
        align: "center",
        valign: "middle",
      }
    );
  }

  // =========================================================================
  // SLIDE 5: OBJECTIVES & LITERATURE SURVEY
  // =========================================================================
  {
    const s = pptx.addSlide();
    addRefChrome(s, pptx, 5, "Objectives & Literature Survey");

    // Top 4 Objective Cards (Ref Page 6 style)
    const objs = [
      [1, "Real-Time ISL Recognition", "Signer-independent isolated (64→144) & continuous ISL on CPU.", false],
      [2, "Kannada Text & Speech", "Convert glosses into grammatical Kannada SOV text & kn-IN speech.", false],
      [3, "Kannada-to-Sign 3D Avatar", "Translate Kannada input into fluid 60 fps 3D Analytic IK signing.", false],
      [4, "Custom Signs & Privacy", "Zero-retraining browser prototypes (≥0.82) with local-only video.", true],
    ];
    objs.forEach(([num, title, desc, dark], i) => {
      const ox = 0.45 + i * 3.16;
      s.addShape(pptx.ShapeType.roundRect, {
        x: ox,
        y: 1.12,
        w: 2.98,
        h: 1.48,
        rectRadius: 0.08,
        fill: { color: C.white },
        line: { color: C.border, width: 0.8 },
      });
      s.addShape(pptx.ShapeType.ellipse, {
        x: ox + 0.14,
        y: 1.24,
        w: 0.38,
        h: 0.38,
        fill: { color: dark ? C.navy : C.teal },
        line: { color: dark ? C.navy : C.teal, width: 0 },
      });
      s.addText(String(num), {
        x: ox + 0.14,
        y: 1.24,
        w: 0.38,
        h: 0.38,
        fontFace: FONT_SANS,
        fontSize: 11,
        bold: true,
        color: C.white,
        align: "center",
        valign: "middle",
      });
      s.addText(title, {
        x: ox + 0.6,
        y: 1.22,
        w: 2.26,
        h: 0.42,
        fontFace: FONT_SERIF,
        fontSize: 11,
        bold: true,
        color: C.navy,
        valign: "middle",
      });
      s.addText(desc, {
        x: ox + 0.14,
        y: 1.72,
        w: 2.7,
        h: 0.78,
        fontFace: FONT_SANS,
        fontSize: 9.4,
        color: C.body,
        lineSpacingMultiple: 1.15,
      });
    });

    // Bottom Literature Survey Table (Ref Page 7 exact papers & citations)
    const litRows = [
      [hCell("Author / Year"), hCell("Research Paper"), hCell("Methodology & Dataset"), hCell("Key Findings"), hCell("Limitations")],
      [bCell("Sridhar et al., 2020 [5]"), "INCLUDE: Large-Scale ISL Recognition (ACM MM)", "Keypoint/pose sequence models; 4,287 videos, 263 ISL signs", "85.6% INCLUDE; 94.5% INCLUDE-50", "Official split reuses signers; 56.8 GB; English only"],
      [bCell("Sasidharan et al., 2025 [7]"), "Amrita SLR: Real-Time ISL Dataset (Mendeley)", "MediaPipe landmarks; 933 videos, 49 signs, 7 signer groups", "Landmark baseline with signer groups", "English output; no continuous sentences or avatar"],
      [bCell("Elakkiya & Natarajan, 2021 [6]"), "ISL-CSLTR: Continuous ISL Translation", "CNN-LSTM baseline; 101 sentences, 168 glosses", "Sentence-level ISL translation corpus", "Random split; MD5 audit found duplicates & unlisted files"],
      [bCell("Koller et al., 2015 [3]"), "Continuous Multi-Signer SLR (CVIU)", "CNN + HMM / CTC alignment; RWTH-PHOENIX (DGS)", "Continuous multi-signer benchmark", "Weather studio domain; GPU-heavy; German only"],
      [bCell("Camgöz et al., 2018 [4]"), "Neural Sign Language Translation (CVPR)", "2D-CNN + attention seq2seq; PHOENIX-2014T", "End-to-end neural sign translation", "Needs large parallel corpora; unsuitable for low-resource Kannada"],
      [bCell("Wolfe 2022 [20]; Hanke 2004 [19]"), "Sign Avatars & HamNoSys Notation", "Symbolic notation, mocap & keyframe avatars", "Non-manual cues essential for clarity", "Rule-based avatars robotic; raw retargeting drops arms"],
    ];
    s.addTable(litRows, {
      x: 0.45,
      y: 2.78,
      w: 12.43,
      colW: [2.05, 2.55, 2.85, 2.28, 2.7],
      fontFace: FONT_SANS,
      fontSize: 8.6,
      color: C.body,
      border: { type: "solid", color: C.border, pt: 0.5 },
      rowH: [0.34, 0.57, 0.57, 0.57, 0.57, 0.57, 0.57],
      margin: [0.03, 0.06, 0.03, 0.06],
      valign: "middle",
    });

    s.addText(
      "Sequence-modelling foundations cited in the report: GRU (Cho et al., EMNLP 2014 [16]), Bidirectional RNN (Schuster & Paliwal, 1997 [17]), CTC (Graves et al., ICML 2006 [18]).",
      {
        x: 0.45,
        y: 6.62,
        w: 12.43,
        h: 0.34,
        fontFace: FONT_SANS,
        fontSize: 8.8,
        italic: true,
        color: C.muted,
        valign: "middle",
      }
    );
  }

  // =========================================================================
  // SLIDE 6: SIMPLIFIED SYSTEM ARCHITECTURE (EASY-TO-UNDERSTAND 2-HIGHWAY FLOW)
  // =========================================================================
  {
    const s = pptx.addSlide();
    addRefChrome(s, pptx, 6, "System Architecture");

    // TOP HIGHWAY: FORWARD PATH (ISL SIGN -> KANNADA TEXT & SPEECH)
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.42,
      y: 1.08,
      w: 12.49,
      h: 3.16,
      rectRadius: 0.08,
      fill: { color: C.white },
      line: { color: C.tealBorder, width: 1.1 },
    });
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.58,
      y: 0.96,
      w: 4.55,
      h: 0.28,
      rectRadius: 0.14,
      fill: { color: C.tealDeep },
      line: { color: C.tealDeep, width: 0 },
    });
    s.addText("FORWARD PATH:  ISL SIGN  →  KANNADA TEXT & SPEECH", {
      x: 0.58,
      y: 0.96,
      w: 4.55,
      h: 0.28,
      fontFace: FONT_SANS,
      fontSize: 8.6,
      bold: true,
      color: C.white,
      align: "center",
      valign: "middle",
    });

    // Stage 1: Browser Capture (Dashed Privacy Box)
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.58,
      y: 1.4,
      w: 2.55,
      h: 2.66,
      rectRadius: 0.08,
      fill: { color: C.rowAlt },
      line: { color: C.navy, width: 1.2, dashType: "dash" },
    });
    s.addText(
      [
        { text: "1. Browser Capture\n", options: { fontFace: FONT_SERIF, fontSize: 11.5, bold: true, color: C.navy } },
        { text: "(Raw video stays local)\n\n", options: { fontFace: FONT_SANS, fontSize: 8.4, italic: true, color: C.tealDeep } },
        { text: "• Standard Webcam (~30 fps)\n• MediaPipe Hand + Face\n  (WASM in browser)\n• 147-D Normalized Vector\n• Motion Segmentation", options: { fontFace: FONT_SANS, fontSize: 9.0, color: C.body } },
      ],
      { x: 0.7, y: 1.5, w: 2.31, h: 2.46, valign: "top", lineSpacingMultiple: 1.2 }
    );
    addArrow(s, pptx, 3.13, 2.73, 0.34, C.navy);

    // Stage 2: Recognition Engine (3 Clear Modes Stacked)
    s.addShape(pptx.ShapeType.roundRect, {
      x: 3.47,
      y: 1.4,
      w: 3.45,
      h: 2.66,
      rectRadius: 0.08,
      fill: { color: C.white },
      line: { color: C.border, width: 1.0 },
    });
    s.addText("2. Sign Recognition Engine", {
      x: 3.59,
      y: 1.46,
      w: 3.21,
      h: 0.28,
      fontFace: FONT_SERIF,
      fontSize: 11.5,
      bold: true,
      color: C.navy,
      align: "center",
    });
    addFlowBox(s, pptx, 3.62, 1.8, 3.15, 0.66, "Isolated Signs (64 → 144)", "BiGRU Ensemble · FastAPI or Browser ONNX", C.teal, C.tealSoft);
    addFlowBox(s, pptx, 3.62, 2.54, 3.15, 0.66, "Continuous Sentences (101)", "2-Layer BiGRU + CTC Fusion (FastAPI)", C.blueBorder, C.blueLane);
    addFlowBox(s, pptx, 3.62, 3.28, 3.15, 0.66, "Custom Signs (Zero Retrain)", "Browser Cosine Prototype (≥ 0.82, localStorage)", C.purpleBorder, C.purpleLane);
    addArrow(s, pptx, 6.92, 2.73, 0.34, C.tealDeep);

    // Stage 3: Kannada NLP & Translation
    s.addShape(pptx.ShapeType.roundRect, {
      x: 7.26,
      y: 1.4,
      w: 2.65,
      h: 2.66,
      rectRadius: 0.08,
      fill: { color: C.tealSoft },
      line: { color: C.teal, width: 1.1 },
    });
    s.addText(
      [
        { text: "3. Kannada NLP Layer\n\n", options: { fontFace: FONT_SERIF, fontSize: 11.5, bold: true, color: C.navy } },
        { text: "• Confidence Gate &\n  600 ms Smoother\n• 187-Phrase Vocabulary\n• Grammatical SOV Order\n  (Gemini → Ollama → Rules)", options: { fontFace: FONT_SANS, fontSize: 9.2, color: C.body } },
      ],
      { x: 7.38, y: 1.54, w: 2.41, h: 2.4, valign: "top", lineSpacingMultiple: 1.24 }
    );
    addArrow(s, pptx, 9.91, 2.73, 0.34, C.tealDeep);

    // Stage 4: Kannada Output
    s.addShape(pptx.ShapeType.roundRect, {
      x: 10.25,
      y: 1.4,
      w: 2.5,
      h: 2.66,
      rectRadius: 0.08,
      fill: { color: C.tealSoft },
      line: { color: C.tealDeep, width: 1.3 },
    });
    s.addText(
      [
        { text: "4. Kannada Output\n\n", options: { fontFace: FONT_SERIF, fontSize: 11.5, bold: true, color: C.navy } },
        { text: "• Live Kannada Script\n  Display\n• Spoken Kannada Audio\n  (Web Speech kn-IN)\n• Conversation History", options: { fontFace: FONT_SANS, fontSize: 9.2, color: C.body } },
      ],
      { x: 10.37, y: 1.54, w: 2.26, h: 2.4, valign: "top", lineSpacingMultiple: 1.26 }
    );

    // BOTTOM HIGHWAY: REVERSE PATH (KANNADA TEXT / VOICE -> 3D ISL AVATAR)
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.42,
      y: 4.5,
      w: 12.49,
      h: 1.98,
      rectRadius: 0.08,
      fill: { color: C.white },
      line: { color: C.amberBorder, width: 1.1 },
    });
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.58,
      y: 4.38,
      w: 4.75,
      h: 0.28,
      rectRadius: 0.14,
      fill: { color: C.amber },
      line: { color: C.amber, width: 0 },
    });
    s.addText("REVERSE PATH:  KANNADA TEXT / VOICE  →  3D ISL AVATAR", {
      x: 0.58,
      y: 4.38,
      w: 4.75,
      h: 0.28,
      fontFace: FONT_SANS,
      fontSize: 8.6,
      bold: true,
      color: C.white,
      align: "center",
      valign: "middle",
    });

    const revStages = [
      ["1. Kannada Input", "Typed Kannada (offline) or spoken Kannada via Web Speech (kn-IN)"],
      ["2. Normalise & Match", "Unicode NFC + suffix stemmer → longest-match across 187 phrases → ISL gloss order"],
      ["3. Clip Fetch & Clean IK", "Fetch from 161 cleaned clips → spline gap fill (0 arm drops) + Analytic IK solver"],
      ["4. 3D Avatar Playback", "Smooth 60 fps Three.js signing with facial visemes + live #study validation"],
    ];
    revStages.forEach(([t, d], i) => {
      const rx = 0.58 + i * 3.12;
      s.addShape(pptx.ShapeType.roundRect, {
        x: rx,
        y: 4.82,
        w: 2.8,
        h: 1.48,
        rectRadius: 0.08,
        fill: { color: C.amberSoft },
        line: { color: C.amber, width: 1.1 },
      });
      s.addText(
        [
          { text: `${t}\n`, options: { fontFace: FONT_SERIF, fontSize: 11.2, bold: true, color: C.navy } },
          { text: d, options: { fontFace: FONT_SANS, fontSize: 9.0, color: C.body } },
        ],
        { x: rx + 0.12, y: 4.9, w: 2.56, h: 1.32, valign: "middle", lineSpacingMultiple: 1.24 }
      );
      if (i < 3) addArrow(s, pptx, rx + 2.8, 5.56, 0.32, C.amber);
    });

    // Clean Bottom Privacy Note
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.42,
      y: 6.58,
      w: 12.49,
      h: 0.38,
      rectRadius: 0.06,
      fill: { color: C.headTint },
      line: { color: C.border, width: 0.7 },
    });
    s.addText(
      "Privacy-by-Design Boundary: Raw webcam video never leaves the user's browser — server mode streams only compact 147-D landmark vectors over WebSocket, and local ONNX mode operates completely offline.",
      {
        x: 0.56,
        y: 6.61,
        w: 12.2,
        h: 0.32,
        fontFace: FONT_SANS,
        fontSize: 9.2,
        italic: true,
        color: C.navy,
        align: "center",
        valign: "middle",
      }
    );
  }

  // =========================================================================
  // SLIDE 7: PROPOSED METHODOLOGY (1/2) — 7-COLUMN + 6-BOX REVERSE
  // =========================================================================
  {
    const s = pptx.addSlide();
    addRefChrome(s, pptx, 7, "Proposed Methodology (1/2): Part A & Part B");

    const steps = [
      ["1 Landmark detection", "MediaPipe Hands + Face Landmarker locate 21 points per hand and 7 face anchors at ~30 fps. Detection only—no sign classification.", C.headTint, C.navy],
      ["2 Feature vector", "Each frame becomes 147 values (hands-face-v2): wrist-centered hand shape plus hand-to-face offsets, scale-normalised for body size.", C.headTint, C.navy],
      ["3 Segmentation", "Motion-energy & stillness/hand-absence rule cuts live streams into sign windows (280 ms stillness tail in report).", C.tealSoft, C.tealDeep],
      ["4 Temporal resampling", "Each segment is resampled to T = 24 frames and augmented with velocity & path descriptors: a 3,668-D segment vector.", C.tealSoft, C.tealDeep],
      ["5 BiGRU classifier", "Bidirectional GRU reads the 24-frame window and outputs class probabilities; 3-seed ensemble + 3-view TTA (0.50/0.30/0.20).", C.tealSoft, C.tealDeep],
      ["6 Stability gate", "Calibrated confidence threshold, probability smoothing and 600 ms duplicate suppression convert raw logits into stable glosses.", C.tealSoft, C.tealDeep],
      ["7 Kannada generation", "Glosses match the 187-phrase Kannada table, optionally polished (Gemini → Ollama → SOV rules), then shown and spoken (kn-IN).", C.amberSoft, C.amber],
    ];

    steps.forEach(([head, body, hFill, hAccent], i) => {
      const sx = 0.4 + i * 1.8;
      s.addShape(pptx.ShapeType.roundRect, {
        x: sx,
        y: 1.15,
        w: 1.7,
        h: 3.4,
        rectRadius: 0.08,
        fill: { color: C.white },
        line: { color: C.border, width: 0.85 },
      });
      s.addShape(pptx.ShapeType.rect, {
        x: sx + 0.01,
        y: 1.16,
        w: 1.68,
        h: 0.56,
        fill: { color: hFill },
        line: { color: C.border, width: 0.4 },
      });
      s.addShape(pptx.ShapeType.rect, {
        x: sx + 0.01,
        y: 1.16,
        w: 1.68,
        h: 0.045,
        fill: { color: hAccent },
        line: { color: hAccent, width: 0 },
      });
      s.addText(head, {
        x: sx + 0.07,
        y: 1.22,
        w: 1.56,
        h: 0.48,
        fontFace: FONT_SANS,
        fontSize: 9.2,
        bold: true,
        color: hAccent,
        valign: "middle",
      });
      s.addText(body, {
        x: sx + 0.09,
        y: 1.82,
        w: 1.52,
        h: 2.64,
        fontFace: FONT_SANS,
        fontSize: 9.3,
        color: C.body,
        lineSpacingMultiple: 1.24,
        valign: "top",
      });
      if (i < 6) addArrow(s, pptx, sx + 1.7, 1.43, 0.1, C.navy);
    });

    // PART B: KANNADA -> ISL SIGN (REVERSE) Warm Amber Flow
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.4,
      y: 4.82,
      w: 4.3,
      h: 0.34,
      rectRadius: 0.16,
      fill: { color: C.amber },
      line: { color: C.amber, width: 0 },
    });
    s.addText("PART B: KANNADA → ISL SIGN (REVERSE)", {
      x: 0.4,
      y: 4.82,
      w: 4.3,
      h: 0.34,
      fontFace: FONT_SANS,
      fontSize: 9.5,
      bold: true,
      color: C.white,
      align: "center",
      valign: "middle",
    });

    const revSteps = [
      ["Kannada text / voice", "typed, or Web Speech kn-IN"],
      ["Normalise", "NFC, punctuation & stemmer"],
      ["Match phrases", "longest-match, 187 phrases"],
      ["Fetch clips", "AnimationLibrary, 161 clips"],
      ["Clean + retarget", "clean_track, Analytic IK"],
      ["Play on avatar", "Three.js, visemes, 60 fps"],
    ];
    revSteps.forEach(([t, sub], i) => {
      const rx = 0.4 + i * 2.11;
      addFlowBox(s, pptx, rx, 5.28, 1.92, 0.94, t, sub, C.amber, C.amberSoft);
      if (i < 5) addArrow(s, pptx, rx + 1.92, 5.75, 0.19, C.amber);
    });

    s.addText(
      "Custom signs (zero retraining): the browser averages 3–5 recordings into a prototype and matches live gestures via block-balanced cosine similarity (≥ 0.82). Isolated and continuous models are separate (next slide).",
      {
        x: 0.4,
        y: 6.38,
        w: 12.53,
        h: 0.52,
        fontFace: FONT_SANS,
        fontSize: 10.2,
        italic: true,
        color: C.muted,
        valign: "middle",
      }
    );
  }

  // =========================================================================
  // SLIDE 8: PROPOSED METHODOLOGY (2/2) — GRU, BiGRU & CTC
  // =========================================================================
  {
    const s = pptx.addSlide();
    addRefChrome(s, pptx, 8, "Proposed Methodology (2/2): GRU, BiGRU and CTC");

    // Left Elevated Card: Crisp Concept Definitions + BiGRU != CTC
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.42,
      y: 1.14,
      w: 4.95,
      h: 5.7,
      rectRadius: 0.08,
      fill: { color: C.white },
      line: { color: C.border, width: 0.9 },
    });
    s.addText(
      [
        { text: "GRU (Gated Recurrent Unit)\n", options: { fontFace: FONT_SERIF, fontSize: 13.5, bold: true, color: C.navy } },
        { text: "A recurrent cell with a hidden state. An update gate z decides how much old memory to keep; a reset gate r decides how much to use when proposing a new state. Fewer parameters and faster CPU inference than an LSTM.\n\n", options: { fontFace: FONT_SANS, fontSize: 10.5, color: C.body } },
        { text: "BiGRU\n", options: { fontFace: FONT_SERIF, fontSize: 13.5, bold: true, color: C.navy } },
        { text: "Two GRUs read the same sequence, one forward and one backward; their states are concatenated. Because a sign's meaning depends on both start handshape and end location, every frame benefits from past and future context.\n\n", options: { fontFace: FONT_SANS, fontSize: 10.5, color: C.body } },
        { text: "CTC (Connectionist Temporal Classification)\n", options: { fontFace: FONT_SERIF, fontSize: 13.5, bold: true, color: C.navy } },
        { text: "A training loss and decoding rule—not a network layer. It sums over all alignments between frames and a gloss sequence using a blank symbol, removing frame-level annotation needs. Used strictly in the continuous model.\n\n", options: { fontFace: FONT_SANS, fontSize: 10.5, color: C.body } },
        { text: "BiGRU ≠ CTC: the BiGRU encodes; CTC trains and decodes its outputs.", options: { fontFace: FONT_SANS, fontSize: 11, bold: true, color: C.tealDeep } },
      ],
      {
        x: 0.62,
        y: 1.3,
        w: 4.55,
        h: 5.4,
        valign: "top",
        lineSpacingMultiple: 1.2,
      }
    );

    // Right Top: ISOLATED CLASSIFIER (no CTC) Vector Diagram
    s.addShape(pptx.ShapeType.roundRect, {
      x: 5.6,
      y: 1.14,
      w: 3.6,
      h: 0.34,
      rectRadius: 0.16,
      fill: { color: C.teal },
      line: { color: C.teal, width: 0 },
    });
    s.addText("ISOLATED CLASSIFIER (no CTC)", {
      x: 5.6,
      y: 1.14,
      w: 3.6,
      h: 0.34,
      fontFace: FONT_SANS,
      fontSize: 9.5,
      bold: true,
      color: C.white,
      align: "center",
      valign: "middle",
    });

    // Branching diagram boxes
    addFlowBox(s, pptx, 5.6, 1.98, 1.3, 0.96, "Input", "24 × 147\nper segment", C.teal, C.white);
    addFlowBox(s, pptx, 7.22, 1.62, 1.38, 0.72, "Forward GRU", "96 units", C.teal, C.tealSoft);
    addFlowBox(s, pptx, 7.22, 2.58, 1.38, 0.72, "Backward GRU", "96 units", C.teal, C.tealSoft);
    addFlowBox(s, pptx, 8.92, 1.98, 1.32, 0.96, "Concatenate", "192 per frame", C.teal, C.white);
    addFlowBox(s, pptx, 10.48, 1.98, 1.24, 0.96, "Mean + max", "+ global feats", C.teal, C.white);
    addFlowBox(s, pptx, 11.94, 1.98, 0.96, 0.96, "Dense", "softmax", C.teal, C.white);

    // Branch arrows
    addArrow(s, pptx, 6.9, 2.26, 0.32, C.teal);
    addArrow(s, pptx, 6.9, 2.74, 0.32, C.teal);
    addArrow(s, pptx, 8.6, 2.26, 0.32, C.teal);
    addArrow(s, pptx, 8.6, 2.74, 0.32, C.teal);
    addArrow(s, pptx, 10.24, 2.46, 0.24, C.teal);
    addArrow(s, pptx, 11.72, 2.46, 0.22, C.teal);

    s.addText(
      "Forward and backward GRUs run in parallel. Three GRU seeds are averaged as an ensemble and exported to ONNX (64 → 144 classes); 3-view TTA weights are 0.50 / 0.30 / 0.20.",
      {
        x: 5.6,
        y: 3.42,
        w: 7.3,
        h: 0.48,
        fontFace: FONT_SANS,
        fontSize: 9.5,
        italic: true,
        color: C.muted,
      }
    );

    // Right Bottom: CONTINUOUS MODEL (BiGRU + CTC) with RED CTC BOX
    s.addShape(pptx.ShapeType.roundRect, {
      x: 5.6,
      y: 4.14,
      w: 4.7,
      h: 0.34,
      rectRadius: 0.16,
      fill: { color: C.blueBorder },
      line: { color: C.blueBorder, width: 0 },
    });
    s.addText("CONTINUOUS MODEL (BiGRU + CTC), SEPARATE FROM ABOVE", {
      x: 5.6,
      y: 4.14,
      w: 4.7,
      h: 0.34,
      fontFace: FONT_SANS,
      fontSize: 9.0,
      bold: true,
      color: C.white,
      align: "center",
      valign: "middle",
    });

    const ctm = [
      ["Input", "every 2nd frame", C.blueBorder, C.blueLane],
      ["2-layer BiGRU", "128 units / dir", C.blueBorder, C.blueLane],
      ["Linear", "168 gloss + blank", C.blueBorder, C.blueLane],
      ["CTC loss / decode", "greedy or beam", C.red, C.redSoft],
      ["Fusion (λ = 1.0)", "+ sent. classifier", C.blueBorder, C.blueLane],
      ["Sentence", "101 closed set", C.blueBorder, C.blueLane],
    ];
    ctm.forEach(([t, sub, bCol, fCol], i) => {
      const cx = 5.6 + i * 1.24;
      addFlowBox(s, pptx, cx, 4.68, 1.12, 1.12, t, sub, bCol, fCol);
      if (i < 5) addArrow(s, pptx, cx + 1.12, 5.24, 0.12, i === 2 || i === 3 ? C.red : C.blueBorder);
    });

    s.addText(
      [
        { text: "Red box = the only CTC component. ", options: { bold: true, color: C.red } },
        { text: "The BiGRU output at each step is a probability over 169 symbols; CTC collapses repeats and blanks into a gloss sequence scored against 101 known sentences (closed-set).", options: { color: C.body } },
      ],
      {
        x: 5.6,
        y: 5.95,
        w: 7.3,
        h: 0.78,
        fontFace: FONT_SANS,
        fontSize: 10.0,
        lineSpacingMultiple: 1.22,
      }
    );
  }

  // =========================================================================
  // SLIDE 9: SYSTEM HARDWARE & SOFTWARE REQUIREMENTS + 16 MODULES
  // =========================================================================
  {
    const s = pptx.addSlide();
    addRefChrome(s, pptx, 9, "System Hardware & Software Requirements");

    // Left Column Header: Hardware Requirements
    s.addText("Hardware Requirements (Deployment & Training)", {
      x: 0.42,
      y: 1.04,
      w: 6.1,
      h: 0.3,
      fontFace: FONT_SERIF,
      fontSize: 12.5,
      bold: true,
      color: C.navy,
    });
    s.addTable(
      [
        [hCell("Component"), hCell("Minimum (Live Demo)"), hCell("Recommended / Training")],
        [bCell("Processor"), "Intel i5 / Ryzen 5 (4-core, 15 W CPU)", "8+ thread CPU or CUDA GPU for training"],
        [bCell("Memory (RAM)"), "8 GB RAM (CPU + Browser WASM)", "16 GB RAM (preprocessing & training)"],
        [bCell("Camera"), "720p RGB Webcam (30 fps)", "1080p 30 fps webcam, balanced lighting"],
        [bCell("Audio & Display"), "Mic + Speaker; 1280×720 display", "Noise-cancelling mic; 1080p display"],
        [bCell("Graphics / UI"), "Integrated GPU with WebGL 2.0", "Dedicated GPU optional (not needed live)"],
        [bCell("Storage & Net"), "10 GB SSD; Offline ONNX + typing", "25 GB SSD; HTTP-Range saved 86.7%"],
      ],
      {
        x: 0.42,
        y: 1.38,
        w: 6.12,
        colW: [1.34, 2.38, 2.4],
        fontFace: FONT_SANS,
        fontSize: 8.4,
        color: C.body,
        border: { type: "solid", color: C.border, pt: 0.5 },
        rowH: [0.34, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6],
        margin: [0.03, 0.06, 0.03, 0.06],
        valign: "middle",
      }
    );

    // Right Column Header: Software Requirements
    s.addText("Software Requirements & Technology Stack", {
      x: 6.78,
      y: 1.04,
      w: 6.12,
      h: 0.3,
      fontFace: FONT_SERIF,
      fontSize: 12.5,
      bold: true,
      color: C.navy,
    });
    s.addTable(
      [
        [hCell("Layer"), hCell("Software / Framework"), hCell("Role in Silent Bridge")],
        [bCell("OS & Browser"), "Win 10/11, Ubuntu 22+, macOS; Chrome/Edge", "WASM MediaPipe, WebGL 2.0 & Web Speech"],
        [bCell("Frontend UI"), "React 18.3, TypeScript 5, Vite, Tailwind", "Live studio, reverse translator, #study"],
        [bCell("Vision & 3D"), "MediaPipe Tasks 0.10.21, Three.js", "147-D hand+face extraction; 60 fps IK"],
        [bCell("ML & Runtime"), "Python 3.10+, PyTorch 2.x, ONNX Web", "BiGRU (144) & BiGRU-CTC; offline ONNX"],
        [bCell("Backend & API"), "FastAPI (WebSocket), Express, Docker", "Inference, translation & animation APIs"],
        [bCell("Speech & NLP"), "Web Speech (kn-IN), Gemini/Ollama/Rules", "Kannada voice I/O & SOV sentence polish"],
      ],
      {
        x: 6.78,
        y: 1.38,
        w: 6.12,
        colW: [1.24, 2.38, 2.5],
        fontFace: FONT_SANS,
        fontSize: 8.4,
        color: C.body,
        border: { type: "solid", color: C.border, pt: 0.5 },
        rowH: [0.34, 0.6, 0.6, 0.6, 0.6, 0.6, 0.6],
        margin: [0.03, 0.06, 0.03, 0.06],
        valign: "middle",
      }
    );

    // Bottom Strip: 16 Implemented System Modules Grouped Clearly in 4 Pillars
    s.addText("Core Software Architecture — 16 Implemented Modules", {
      x: 0.42,
      y: 5.44,
      w: 12.48,
      h: 0.26,
      fontFace: FONT_SERIF,
      fontSize: 11.2,
      bold: true,
      color: C.navy,
    });
    const modPillars = [
      ["Modules 1–3 · Capture & 147-D", "vision.ts (WASM 30 fps), hands-face-v2 landmarks & 280 ms segmentation"],
      ["Modules 4–8 · ML & Custom Signs", "BiGRU (144-sign), ONNX, BiGRU-CTC (101 sent.) & cosine custom studio (≥0.82)"],
      ["Modules 9–14 · Kannada & 3D IK", "187-phrase SOV NLP, kn-IN TTS, 161 cleaned clips & 60 fps Three.js Analytic IK"],
      ["Modules 15–16 · Governance & Study", "Paired McNemar promotion gate, MD5 audit & live #study Deaf ISL harness"],
    ];
    modPillars.forEach(([h, d], i) => {
      const mx = 0.42 + i * 3.16;
      s.addShape(pptx.ShapeType.roundRect, {
        x: mx,
        y: 5.74,
        w: 3.0,
        h: 1.14,
        rectRadius: 0.08,
        fill: { color: C.tealSoft },
        line: { color: C.tealBorder, width: 0.85 },
      });
      s.addText(
        [
          { text: `${h}\n`, options: { fontFace: FONT_SANS, fontSize: 9.0, bold: true, color: C.tealDeep } },
          { text: d, options: { fontFace: FONT_SANS, fontSize: 8.6, color: C.body } },
        ],
        { x: mx + 0.1, y: 5.8, w: 2.8, h: 1.02, valign: "middle", lineSpacingMultiple: 1.22 }
      );
    });
  }

  // =========================================================================
  // SLIDE 10: RESULTS (1/2) — ISOLATED ACCURACY & CONFUSIONS
  // =========================================================================
  {
    const s = pptx.addSlide();
    addRefChrome(s, pptx, 10, "Results (1/2): Isolated Sign Accuracy & Confusion Analysis");

    // Left: Populated Accuracy Progression Chart (Fixes Ref Page 14 blank area!)
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.42,
      y: 1.12,
      w: 6.18,
      h: 4.25,
      rectRadius: 0.08,
      fill: { color: C.white },
      line: { color: C.border, width: 0.8 },
    });
    if (IMAGES.figResults) {
      s.addImage({
        data: IMAGES.figResults,
        x: 0.52,
        y: 1.2,
        w: 5.98,
        h: 4.08,
        sizing: { type: "contain", w: 5.98, h: 4.08 },
      });
    }
    s.addText(
      "Training: 1,290 baseline → 1,749 (+462 INCLUDE) for 64 signs → 2,249 videos for promoted 144-sign checkpoint (v20261103-195651). Paired McNemar p = 0.003 for unseen-signer gain (34 fixed, 13 regressed). Expanding 2.25× in vocabulary improved shared-split accuracy from 81.5% → 84.7%.",
      {
        x: 0.42,
        y: 5.46,
        w: 6.18,
        h: 1.38,
        fontFace: FONT_SANS,
        fontSize: 9.6,
        italic: true,
        color: C.muted,
        lineSpacingMultiple: 1.25,
        valign: "top",
      }
    );

    // Right Top: 4 Signature Ice-Teal KPI Cards (2x2 Grid — Ref Page 14 style)
    const kpis = [
      ["87.2%", "144-Sign Promoted\n457 / 524 held-out (84.7% shared)"],
      ["81.7%", "Unseen Amrita Signers\n64-sign: 76.5% vs 54.5% LogReg"],
      ["0.850", "Macro-F1 (144-Sign)\n64-sign: 0.800 (P 84.4% / R 81.1%)"],
      ["26 / 60", "Signs with F1 ≥ 0.90\nOnly 4 signs with F1 < 0.40"],
    ];
    kpis.forEach(([v, d], idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const kx = 6.82 + col * 3.08;
      const ky = 1.12 + row * 1.14;
      s.addShape(pptx.ShapeType.roundRect, {
        x: kx,
        y: ky,
        w: 2.98,
        h: 1.04,
        rectRadius: 0.08,
        fill: { color: C.tealSoft },
        line: { color: C.tealBorder, width: 0.85 },
      });
      s.addText(v, {
        x: kx + 0.14,
        y: ky + 0.08,
        w: 2.7,
        h: 0.42,
        fontFace: FONT_SERIF,
        fontSize: 20,
        color: C.navy,
      });
      s.addText(d, {
        x: kx + 0.14,
        y: ky + 0.5,
        w: 2.7,
        h: 0.48,
        fontFace: FONT_SANS,
        fontSize: 8.6,
        color: C.body,
        lineSpacingMultiple: 1.15,
      });
    });

    // Right Bottom: Most Frequent Confusions Table (Report Table 7.8 — Ref Page 15)
    s.addText("Most Frequent Confusions (Report Table 7.8)", {
      x: 6.82,
      y: 3.44,
      w: 6.08,
      h: 0.28,
      fontFace: FONT_SERIF,
      fontSize: 12,
      bold: true,
      color: C.navy,
    });
    s.addTable(
      [
        [hCell("True Sign"), hCell("Predicted As"), hCell("Count"), hCell("Physical Similarity")],
        [bCell("EAT"), "NOSE", "4", "Face centerline near mouth/nose"],
        [bCell("HELLO"), "GOOD", "3", "Open palm near chin/head sweep"],
        [bCell("GOOD EVENING"), "GOOD MORNING", "2", "Shared greeting prefix motion"],
        [bCell("ANGRY / BOY"), "GIRL / ANGRY", "2 / 2", "Facial-zone handshape overlap"],
        [bCell("TEETH / STOP"), "NOSE / UMBRELLA", "2 / 2", "Near-identical hand orientation"],
      ],
      {
        x: 6.82,
        y: 3.76,
        w: 6.08,
        colW: [1.52, 1.52, 0.72, 2.32],
        fontFace: FONT_SANS,
        fontSize: 8.6,
        color: C.body,
        border: { type: "solid", color: C.border, pt: 0.5 },
        rowH: [0.32, 0.42, 0.42, 0.42, 0.42, 0.42],
        margin: [0.03, 0.06, 0.03, 0.06],
        valign: "middle",
      }
    );

    s.addText(
      "Metric Definitions: Accuracy = correct ÷ all; Precision = TP ÷ (TP+FP); Recall = TP ÷ (TP+FN); Macro-F1 = unweighted mean of 2PR ÷ (P+R).",
      {
        x: 6.82,
        y: 6.26,
        w: 6.08,
        h: 0.56,
        fontFace: FONT_SANS,
        fontSize: 8.8,
        color: C.muted,
        lineSpacingMultiple: 1.2,
      }
    );
  }

  // =========================================================================
  // SLIDE 11: RESULTS (2/2) — ROBUSTNESS, CONTINUOUS, LATENCY & AVATAR
  // =========================================================================
  {
    const s = pptx.addSlide();
    addRefChrome(s, pptx, 11, "Results (2/2): Robustness, Continuous Recognition, Latency & Avatar");

    // Left Top: Populated Robustness & Face-Ablation Chart (Fixes Ref Page 16 blank area!)
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.42,
      y: 1.12,
      w: 6.85,
      h: 3.55,
      rectRadius: 0.08,
      fill: { color: C.white },
      line: { color: C.border, width: 0.8 },
    });
    if (IMAGES.figRobustness) {
      s.addImage({
        data: IMAGES.figRobustness,
        x: 0.52,
        y: 1.18,
        w: 6.65,
        h: 3.43,
        sizing: { type: "contain", w: 6.65, h: 3.43 },
      });
    }

    // Right Top: Exact CPU Laptop Latency Table (Ref Page 16)
    s.addTable(
      [
        [hCell("Operation (CPU Laptop)"), hCell("Measured Latency")],
        ["Per-frame processing", bCell("1.4 ms / frame")],
        ["Isolated BiGRU, single view", bCell("3.8 ms / sign")],
        ["Isolated BiGRU, 3-view / 3-seed", bCell("11.2 / 15.3 ms / sign")],
        ["Greedy CTC decode", bCell("12.3 ms / sentence")],
        ["Fused CTC + classifier (λ=1.0)", bCell("37.0 ms mean, 62.0 p95")],
        ["3D Avatar WebGL render", bCell("60 fps")],
      ],
      {
        x: 7.5,
        y: 1.12,
        w: 5.4,
        colW: [3.15, 2.25],
        fontFace: FONT_SANS,
        fontSize: 9.2,
        color: C.body,
        border: { type: "solid", color: C.border, pt: 0.5 },
        rowH: [0.36, 0.44, 0.44, 0.44, 0.44, 0.44, 0.44],
        margin: [0.03, 0.08, 0.03, 0.08],
        valign: "middle",
      }
    );
    s.addText(
      "User-perceived delay is dominated by the 280 ms stillness window, not neural inference (Report Sect. 7.4.2).",
      {
        x: 7.5,
        y: 4.2,
        w: 5.4,
        h: 0.48,
        fontFace: FONT_SANS,
        fontSize: 9.2,
        italic: true,
        color: C.muted,
      }
    );

    // Middle Explanatory Line (Ref Page 16)
    s.addText(
      "Sentence decoding & ablation: Fused BiGRU-CTC achieves 29.2% exact match (~29× chance on 101 closed sentences), cutting GER 0.883 → 0.685 and Stream SER 0.485 → 0.274. Removing face landmarks drops accuracy −19.0 pp (66.8% → 47.8%); synthetic perturbations cost ≤ 1.5 pp.",
      {
        x: 0.42,
        y: 4.78,
        w: 12.48,
        h: 0.58,
        fontFace: FONT_SANS,
        fontSize: 10.2,
        color: C.body,
        lineSpacingMultiple: 1.2,
      }
    );

    // Bottom 3 Signature Ice-Teal Cards (Exact Ref Page 16 metrics)
    const botCards = [
      ["60.5%", "Kannada phrase exact match vs. 39.5% word-by-word (124 phrase streams)"],
      ["367 → 0", "mid-sign arm drops after trajectory cleaning (114 of 144 clips affected before)"],
      ["−36.0%", "wrist jitter reduction after spline cleaning (4.42 → 2.83 cm/frame²)"],
    ];
    botCards.forEach(([v, d], i) => {
      const bx = 0.42 + i * 4.24;
      s.addShape(pptx.ShapeType.roundRect, {
        x: bx,
        y: 5.48,
        w: 4.02,
        h: 1.38,
        rectRadius: 0.08,
        fill: { color: C.tealSoft },
        line: { color: C.tealBorder, width: 0.9 },
      });
      s.addText(v, {
        x: bx + 0.18,
        y: 5.58,
        w: 3.66,
        h: 0.48,
        fontFace: FONT_SERIF,
        fontSize: 23,
        color: C.navy,
      });
      s.addText(d, {
        x: bx + 0.18,
        y: 6.1,
        w: 3.66,
        h: 0.66,
        fontFace: FONT_SANS,
        fontSize: 9.8,
        color: C.body,
        lineSpacingMultiple: 1.2,
      });
    });
  }

  // =========================================================================
  // SLIDE 12: COMPARISON, SCALABILITY & DEAF ISL USER STUDY
  // =========================================================================
  {
    const s = pptx.addSlide();
    addRefChrome(s, pptx, 12, "Comparison with Existing Research & Future Roadmap");

    // Top: Exact Comparison Table from Ref Page 17 (updated cleanly with 64→144)
    s.addTable(
      [
        [hCell("Research Work"), hCell("Year"), hCell("Dataset"), hCell("Method"), hCell("Accuracy"), hCell("Strengths & Limitations")],
        [bCell("Li et al. (WLASL) [1]"), "2020", "WLASL (ASL, 2,000 words)", "I3D video CNN", "62.6% top-1†", "Large vocab · GPU-heavy; ASL not ISL"],
        [bCell("Sridhar et al. (INCLUDE) [5]"), "2020", "INCLUDE (ISL, 263 signs)", "Pose + sequence", "85.6% (94.5% -50)", "Largest ISL word set · Signers overlap splits"],
        [bCell("Elakkiya et al. (ISL-CSLTR) [6]"), "2021", "ISL-CSLTR (101 sent.)", "CNN-LSTM", "24.3 BLEU†", "Continuous ISL · Small closed vocab; random split"],
        [bCell("Sasidharan et al. (Amrita) [7]"), "2025", "Amrita SLR (49 signs)", "Landmark baseline", "88.4% (seen)†", "Multi-signer groups · Seen-signer split; English only"],
        [
          bCell("Silent Bridge (this work)", C.tealDeep),
          bCell("2026", C.tealDeep),
          "64 → 144 signs (Amrita + INCLUDE); 524 test",
          "147-D + BiGRU; BiGRU-CTC",
          bCell("87.2% (144) / 81.7% unseen; 81.5% (64)", C.tealDeep),
          "Bidirectional Kannada, 3D avatar, local ONNX, custom signs · Closed-set sentences",
        ],
      ],
      {
        x: 0.42,
        y: 1.08,
        w: 12.48,
        colW: [2.2, 0.62, 2.22, 1.75, 2.15, 3.54],
        fontFace: FONT_SANS,
        fontSize: 8.4,
        color: C.body,
        border: { type: "solid", color: C.border, pt: 0.5 },
        rowH: [0.32, 0.4, 0.4, 0.4, 0.4, 0.48],
        margin: [0.03, 0.06, 0.03, 0.06],
        valign: "middle",
      }
    );

    // Fairness Strip (Warm Amber Ref Page 17 style)
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.42,
      y: 3.56,
      w: 12.48,
      h: 0.56,
      rectRadius: 0.07,
      fill: { color: C.amberSoft },
      line: { color: C.amberBorder, width: 0.8 },
    });
    s.addText(
      [
        { text: "Reading this table fairly: ", options: { bold: true, color: C.navy } },
        { text: "Vocabulary size, signers, split protocol and modality differ, so accuracy is not a direct ranking. Silent Bridge's 76.5% (64-sign) and 81.7% (144-sign) are measured on strictly unseen signers.", options: { color: C.body } },
      ],
      {
        x: 0.56,
        y: 3.6,
        w: 12.2,
        h: 0.48,
        fontFace: FONT_SANS,
        fontSize: 9.0,
        valign: "middle",
      }
    );

    // Bottom Left: 5-Axis Vocabulary Scaling & Future Work (Ref Page 19 style)
    s.addShape(pptx.ShapeType.roundRect, {
      x: 0.42,
      y: 4.24,
      w: 6.1,
      h: 2.66,
      rectRadius: 0.08,
      fill: { color: C.white },
      line: { color: C.border, width: 0.85 },
    });
    s.addText("Future Work & 5-Axis Scaling (144 → 500–2,000+ Signs)", {
      x: 0.6,
      y: 4.34,
      w: 5.74,
      h: 0.3,
      fontFace: FONT_SERIF,
      fontSize: 12,
      bold: true,
      color: C.navy,
    });
    s.addText(
      "1. Metric Embeddings + HNSW: Replace flat softmax with ArcFace/cosine retrieval + phonological heads (handshape/location/NMM); linear head scales at <0.4 ms CPU.\n" +
        "2. Open-Vocabulary Continuous SLT: Move beyond the closed 101-sentence set via BiGRU-CTC prefix-beam search rescored with a Kannada LM.\n" +
        "3. Dravidian Languages & Mobile PWA: Extend SOV stemmer to Telugu, Tamil, Malayalam; package ONNX + WASM as offline clinic tablet PWA.\n" +
        "4. Wider Multi-Signer Data: Collect regional Karnataka ISL dialects & varied live-webcam lighting cohorts.",
      {
        x: 0.6,
        y: 4.68,
        w: 5.74,
        h: 2.12,
        fontFace: FONT_SANS,
        fontSize: 9.3,
        color: C.body,
        lineSpacingMultiple: 1.24,
        valign: "top",
      }
    );

    // Bottom Right: Live Deaf ISL User Study Protocol (#study — Revision 2)
    s.addShape(pptx.ShapeType.roundRect, {
      x: 6.76,
      y: 4.24,
      w: 6.14,
      h: 2.66,
      rectRadius: 0.08,
      fill: { color: C.tealSoft },
      line: { color: C.tealBorder, width: 0.9 },
    });
    s.addText("Live Deaf ISL User Study Harness (#study · Reviewer Rev. 2)", {
      x: 6.94,
      y: 4.34,
      w: 5.78,
      h: 0.3,
      fontFace: FONT_SERIF,
      fontSize: 12,
      bold: true,
      color: C.tealDeep,
    });
    s.addText(
      "• Pre-Registered Protocol (N = 8–12): Adult Deaf ISL signers in Bengaluru with an accredited ISL interpreter (informed consent, anonymized IDs).\n" +
        "• Implemented End-to-End in Web App (#study): Task 1 — 18 blind randomized avatar clips (4-AFC comprehension, 1–5 clarity Likert, 5 error tags); Task 2 — 5 bidirectional sentences; Task 3 — counter role-play + 10-item Brooke SUS (0–100) with JSON/CSV export.\n" +
        "• Strict Academic Integrity: Objective avatar metrics (367 → 0 arm drops) are reported today; zero human scores are fabricated prior to real consented sessions.",
      {
        x: 6.94,
        y: 4.68,
        w: 5.78,
        h: 2.12,
        fontFace: FONT_SANS,
        fontSize: 9.3,
        color: C.body,
        lineSpacingMultiple: 1.24,
        valign: "top",
      }
    );
  }

  // =========================================================================
  // SLIDE 13: CONCLUSION & CONFERENCE PAPER / RESEARCH CONTRIBUTION
  // =========================================================================
  {
    const s = pptx.addSlide();
    addRefChrome(s, pptx, 13, "Conclusion & Conference Paper Contribution");

    // Left: 4 Clean White-First Horizontal Conclusion Rows
    const concl = [
      ["Implemented", "Bidirectional ISL ↔ Kannada system: 147-D isolated (64→144) & continuous BiGRU-CTC recognition, Kannada SOV + kn-IN speech, 161-clip 3D Analytic IK avatar, custom signs, and live #study harness.", C.headTint, C.navy],
      ["Evaluation\nindicates", "87.2% held-out / 81.7% unseen-signer accuracy on promoted 144-sign checkpoint (81.5% / 76.5% on 64-sign vs. 54.5% baseline, p = 0.003); 29.2% exact match on 101 closed sentences.", C.headTint, C.navy],
      ["Practical\nfindings", "Real-time CPU feasibility (3.8–15.3 ms/sign, 37 ms fused sentence, 60 fps avatar), 86.7% bandwidth saved via HTTP-Range, and cleaner avatar motion (367 → 0 arm drops, −36% wrist jitter).", C.headTint, C.navy],
      ["Limits", "Continuous decoding is closed-set (101 sentences); live accuracy depends on lighting/camera; avatar depth is estimated and awaiting N = 8–12 consented Deaf signer sessions via #study.", C.amberSoft, C.amber],
    ];
    concl.forEach(([lbl, txt, bgCol, txtCol], i) => {
      const cy = 1.12 + i * 1.42;
      s.addShape(pptx.ShapeType.roundRect, {
        x: 0.42,
        y: cy,
        w: 6.32,
        h: 1.28,
        rectRadius: 0.08,
        fill: { color: C.white },
        line: { color: C.border, width: 0.9 },
      });
      s.addShape(pptx.ShapeType.rect, {
        x: 0.43,
        y: cy + 0.01,
        w: 1.54,
        h: 1.26,
        fill: { color: bgCol },
        line: { color: C.border, width: 0.5 },
      });
      s.addText(lbl, {
        x: 0.46,
        y: cy + 0.06,
        w: 1.48,
        h: 1.16,
        fontFace: FONT_SERIF,
        fontSize: 11.5,
        bold: true,
        color: txtCol,
        align: "center",
        valign: "middle",
      });
      s.addText(txt, {
        x: 2.1,
        y: cy + 0.08,
        w: 4.54,
        h: 1.12,
        fontFace: FONT_SANS,
        fontSize: 9.2,
        color: C.body,
        lineSpacingMultiple: 1.18,
        valign: "middle",
      });
    });

    // Right: Conference Paper & Deliverables Panel (Ref Page 20 updated with verified NCDTE paper!)
    s.addShape(pptx.ShapeType.roundRect, {
      x: 6.98,
      y: 1.12,
      w: 5.92,
      h: 1.12,
      rectRadius: 0.08,
      fill: { color: C.tealSoft },
      line: { color: C.tealBorder, width: 0.9 },
    });
    s.addText(
      [
        { text: "Revised 6-Page NCDTE Conference Manuscript\n", options: { fontFace: FONT_SERIF, fontSize: 12.5, bold: true, color: C.navy } },
        { text: "Camera-ready single-column NCDTE template (12pt Times New Roman, 2.5/2.0 cm margins, 5 tables, 4 figures, 15 numbered references) addressing all 3 peer-reviewer revisions.", options: { fontFace: FONT_SANS, fontSize: 9.2, color: C.body } },
      ],
      {
        x: 7.14,
        y: 1.18,
        w: 5.6,
        h: 1.0,
        lineSpacingMultiple: 1.18,
        valign: "middle",
      }
    );

    s.addTable(
      [
        [hCell("Deliverable"), hCell("Verified Status")],
        [bCell("NCDTE Paper (6p)"), "All 3 reviewer revisions addressed; DOI pending proceedings"],
        [bCell("CSBS B.E. Report"), "79 pages (77p report + 2p iThenticate: 6% AI index)"],
        [bCell("Deaf Study (#study)"), "Live 3-task harness built & unit-tested; zero fabricated data"],
      ],
      {
        x: 6.98,
        y: 2.38,
        w: 5.92,
        colW: [1.82, 4.1],
        fontFace: FONT_SANS,
        fontSize: 8.9,
        color: C.body,
        border: { type: "solid", color: C.border, pt: 0.5 },
        rowH: [0.32, 0.48, 0.48, 0.48],
        margin: [0.03, 0.06, 0.03, 0.06],
        valign: "middle",
      }
    );

    // Core Contributions Box
    s.addShape(pptx.ShapeType.roundRect, {
      x: 6.98,
      y: 4.3,
      w: 5.92,
      h: 1.56,
      rectRadius: 0.08,
      fill: { color: C.white },
      line: { color: C.border, width: 0.8 },
    });
    s.addText(
      [
        { text: "Core Research Contributions\n", options: { fontFace: FONT_SERIF, fontSize: 12, bold: true, color: C.navy } },
        { text: "• Privacy-preserving 147-D pipeline with browser-local ONNX inference\n• Unseen-signer evaluation with McNemar test (p = 0.003) & promotion gate\n• Few-shot custom signs, Kannada SOV layer & cleaned 3D Analytic IK avatar", options: { fontFace: FONT_SANS, fontSize: 9.4, color: C.body } },
      ],
      {
        x: 7.14,
        y: 4.38,
        w: 5.6,
        h: 1.4,
        lineSpacingMultiple: 1.25,
        valign: "top",
      }
    );

    // Clean White/Ice-Teal Thank You Banner (Bottom Right)
    s.addShape(pptx.ShapeType.roundRect, {
      x: 6.98,
      y: 6.0,
      w: 5.92,
      h: 0.82,
      rectRadius: 0.08,
      fill: { color: C.tealSoft },
      line: { color: C.teal, width: 1.2 },
    });
    s.addText(
      [
        { text: "Thank You — Questions & Live Demo\n", options: { fontFace: FONT_SERIF, fontSize: 13.5, bold: true, color: C.navy } },
        { text: "1BM23CB066 · 1BM23CB068 · 1BM24CB401  |  Guide: Tejaswini K", options: { fontFace: FONT_SANS, fontSize: 9.2, bold: true, color: C.tealDeep } },
      ],
      {
        x: 7.14,
        y: 6.04,
        w: 5.6,
        h: 0.74,
        align: "center",
        valign: "middle",
        lineSpacingMultiple: 1.25,
      }
    );
  }

  const outPptx = path.join(REPORT_DIR, "SILENT_BRIDGE_Presentation_10Slides.pptx");
  await pptx.writeFile({ fileName: outPptx });
  fs.mkdirSync(DOCS_PAPER_DIR, { recursive: true });
  fs.copyFileSync(outPptx, path.join(DOCS_PAPER_DIR, "SILENT_BRIDGE_Presentation_10Slides.pptx"));
  console.log(`[generate-ppt] Wrote pure-white 13-slide PPTX -> ${outPptx}`);
}

function slideChrome(num, title, bodyHtml) {
  return `
  <section class="ppt-slide">
    <div class="top-rule"></div>
    <header class="ref-banner">
      <h2>${title}</h2>
    </header>
    <div class="ref-header-divider"><span></span></div>
    <div class="slide-body">
      ${bodyHtml}
    </div>
    <footer class="ref-footer">
      <span>Silent Bridge · B.M.S. College of Engineering · Dept. of CSBS · 2026–2027</span>
      <span class="slide-num">${num} / ${TOTAL_SLIDES}</span>
    </footer>
  </section>`;
}

function generateHtmlDeck() {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>SILENT BRIDGE — 13-Slide Professional Presentation</title>
<style>
  @page { size: 13.333in 7.5in; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background: #e2e8f0;
    font-family: 'Calibri', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
    color: #1e293b;
    padding: 20px 0 36px;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .ppt-slide {
    width: 1280px;
    height: 720px;
    margin: 0 auto 24px;
    background: #ffffff;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 12px 32px rgba(15, 23, 42, 0.14);
    border: 1px solid #cbd5e1;
  }
  .top-rule {
    height: 7px;
    background: linear-gradient(to bottom, #0d2137 0px, #0d2137 4.5px, #0e8a96 4.5px, #0e8a96 7px);
    flex-shrink: 0;
  }
  .ref-banner {
    height: 70px;
    background: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 4px 40px 0;
    flex-shrink: 0;
  }
  .ref-banner h2 {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 29px;
    font-weight: 400;
    color: #0d2137;
    letter-spacing: 0.005em;
    text-align: center;
  }
  .ref-header-divider {
    margin: 0 40px;
    height: 1px;
    background: #cbd5e1;
    position: relative;
    flex-shrink: 0;
  }
  .ref-header-divider span {
    position: absolute;
    left: 50%;
    top: -1px;
    transform: translateX(-50%);
    width: 150px;
    height: 3px;
    background: #0e8a96;
    border-radius: 2px;
  }
  .slide-body {
    flex: 1;
    padding: 18px 40px 12px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-height: 0;
    background: #ffffff;
  }
  .ref-footer {
    height: 36px;
    margin: 0 40px;
    border-top: 1px solid #cbd5e1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 11px;
    color: #64748b;
    flex-shrink: 0;
    background: #ffffff;
  }
  .ref-footer .slide-num {
    font-weight: 700;
    color: #0d2137;
    font-variant-numeric: tabular-nums;
  }

  /* Cover Slide (Executive Pure White Layout) */
  .ppt-slide.cover {
    background: #ffffff;
    color: #0d2137;
    justify-content: space-between;
  }
  .cover-top-rule {
    height: 9px;
    background: linear-gradient(to bottom, #0d2137 0px, #0d2137 6px, #0e8a96 6px, #0e8a96 9px);
    flex-shrink: 0;
  }
  .cover-inner {
    flex: 1;
    padding: 40px 64px 22px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .cover-head {
    text-align: center;
  }
  .cover-head .inst {
    font-size: 22px;
    font-weight: 700;
    letter-spacing: 0.04em;
    color: #0d2137;
  }
  .cover-head .dept {
    font-size: 16px;
    color: #475569;
    margin-top: 6px;
  }
  .cover-logo {
    width: 82px;
    height: 82px;
    margin: 14px auto 0;
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 10px;
    padding: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .cover-logo img { width: 100%; height: 100%; object-fit: contain; }
  .cover-title-block {
    text-align: center;
  }
  .cover-title {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 36px;
    font-weight: 400;
    line-height: 1.3;
    text-align: center;
    color: #0d2137;
    max-width: 1060px;
    margin: 0 auto;
  }
  .cover-accent-rule {
    width: 130px;
    height: 3.5px;
    background: #0e8a96;
    border-radius: 2px;
    margin: 18px auto 0;
  }
  .cover-credits {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    padding-top: 18px;
    border-top: 1px solid #cbd5e1;
  }
  .credit-kicker {
    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 0.06em;
    color: #0b6f79;
    margin-bottom: 5px;
  }
  .guide-name {
    font-size: 19px;
    font-weight: 700;
    color: #0d2137;
  }
  .guide-sub {
    font-size: 13px;
    color: #475569;
    line-height: 1.4;
    margin-top: 2px;
  }
  .team-right {
    text-align: right;
  }
  .team-list {
    font-size: 16.5px;
    font-weight: 600;
    line-height: 1.48;
    color: #0d2137;
    font-variant-numeric: tabular-nums;
  }
  .cover-ribbon {
    height: 46px;
    background: #f8fafc;
    border-top: 1px solid #cbd5e1;
    border-bottom: 5px solid #0e8a96;
    padding: 0 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 12px;
    color: #475569;
    flex-shrink: 0;
  }

  /* Reusable Clean Cards on Pure White */
  .card {
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 9px;
    padding: 13px 16px;
  }
  .teal-card {
    background: #f0f9fa;
    border: 1px solid #99d5dc;
    border-radius: 9px;
    padding: 13px 18px;
  }
  .amber-card {
    background: #fffbf2;
    border: 1px solid #e5a952;
    border-radius: 9px;
    padding: 10px 15px;
  }
  .abstract-grid {
    display: grid;
    grid-template-columns: 1.52fr 1fr;
    gap: 28px;
    flex: 1;
    align-items: start;
  }
  .abstract-prose p {
    font-size: 15.5px;
    line-height: 1.52;
    color: #1e293b;
    margin-bottom: 16px;
  }
  .stat-stack {
    display: flex;
    flex-direction: column;
    gap: 13px;
  }
  .stat-row {
    display: grid;
    grid-template-columns: 158px 1fr;
    align-items: center;
    gap: 12px;
    min-height: 114px;
  }
  .stat-row .big {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 31px;
    color: #0d2137;
    font-variant-numeric: tabular-nums;
  }
  .stat-row .desc {
    font-size: 12.6px;
    line-height: 1.38;
    color: #1e293b;
  }

  /* Numbered Circle Cards (Ref Pages 4, 5, 6) */
  .grid-2x3 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px 18px;
    flex: 1;
  }
  .num-card {
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 9px;
    padding: 14px 16px;
    display: grid;
    grid-template-columns: 44px 1fr;
    gap: 14px;
    align-items: start;
  }
  .circle {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: #0e8a96;
    color: #ffffff;
    font-weight: 700;
    font-size: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 2px;
  }
  .circle.navy { background: #0d2137; }
  .num-card h4 {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 15.5px;
    color: #0d2137;
    margin-bottom: 4px;
  }
  .num-card p {
    font-size: 12.2px;
    line-height: 1.36;
    color: #334155;
  }
  .obj-strip {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
    flex-shrink: 0;
  }
  .obj-mini {
    background: #ffffff;
    border: 1px solid #d5dee8;
    border-radius: 9px;
    padding: 11px 13px;
  }
  .obj-mini-top {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 6px;
  }
  .obj-mini-top .circle { width: 32px; height: 32px; font-size: 13px; margin-top: 0; flex-shrink: 0; }
  .obj-mini-top h4 { font-family: Georgia, 'Times New Roman', serif; font-size: 13.5px; color: #0d2137; line-height: 1.2; }
  .obj-mini p { font-size: 11.4px; line-height: 1.32; color: #334155; }

  /* Tables (Clean Academic Publication Style on White) */
  table.ref {
    width: 100%;
    border-collapse: collapse;
    font-size: 11.2px;
    background: #ffffff;
    font-variant-numeric: tabular-nums;
  }
  table.ref th {
    background: #f1f5f9;
    color: #0d2137;
    font-weight: 700;
    text-align: left;
    padding: 7px 10px;
    border: 1px solid #cbd5e1;
    border-bottom: 2px solid #0d2137;
  }
  table.ref td {
    padding: 6px 10px;
    border: 1px solid #e2e8f0;
    vertical-align: middle;
    line-height: 1.28;
    color: #1e293b;
  }
  table.ref tr:nth-child(even) td { background: #f8fafc; }
  table.ref td.b { font-weight: 700; color: #0d2137; }
  table.ref td.t { font-weight: 700; color: #0b6f79; }
  table.ref.sm td, table.ref.sm th { padding: 5px 8px; font-size: 10.6px; }

  /* Slide 5 Architecture Multi-Lane Flowchart on White */
  .arch-wrap {
    display: flex;
    flex-direction: column;
    gap: 8px;
    flex: 1;
  }
  .lane {
    border-radius: 8px;
    padding: 8px 12px;
    position: relative;
  }
  .lane-browser {
    background: #ffffff;
    border: 1.5px dashed #0d2137;
    padding-top: 15px;
  }
  .lane-pill {
    display: inline-block;
    padding: 2px 12px;
    border-radius: 999px;
    font-size: 10px;
    font-weight: 700;
    color: #ffffff;
    letter-spacing: 0.02em;
  }
  .pill-navy { background: #0d2137; position: absolute; top: -9px; left: 14px; }
  .pill-teal { background: #0b6f79; }
  .pill-amber { background: #c96b16; }
  .pill-blue { background: #3b6ea5; }
  .lane-iso { background: #f2fafa; border: 1px solid #b5dfe3; display: grid; grid-template-columns: 162px 1fr; align-items: center; gap: 10px; }
  .lane-cont { background: #f4f8fd; border: 1px solid #c3d7ee; display: grid; grid-template-columns: 162px 1fr; align-items: center; gap: 10px; }
  .lane-cust { background: #f8f5fd; border: 1px solid #d8c6ee; display: grid; grid-template-columns: 162px 1fr; align-items: center; gap: 10px; }
  .lane-lbl { font-size: 10px; line-height: 1.25; }
  .lane-lbl strong { display: block; font-size: 10.3px; }
  .flow-row {
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .fbox {
    flex: 1;
    background: #ffffff;
    border: 1.5px solid #0d2137;
    border-radius: 7px;
    padding: 6px 6px;
    text-align: center;
    min-height: 50px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .fbox strong { font-size: 10.6px; color: #0f172a; line-height: 1.15; }
  .fbox span { font-size: 9.4px; font-style: italic; color: #475569; margin-top: 2px; line-height: 1.12; }
  .fbox.teal { border-color: #0e8a96; }
  .fbox.blue { border-color: #3b6ea5; }
  .fbox.purple { border-color: #7e57c2; }
  .fbox.teal-fill { border-color: #0b6f79; background: #f0f9fa; }
  .fbox.amber-fill { border-color: #c96b16; background: #fffbf2; min-height: 48px; }
  .fbox.red-fill { border-color: #b91c1c; background: #fef2f2; border-width: 2px; }
  .fbox.red-fill strong { color: #991b1b; }
  .arr {
    font-size: 14px;
    font-weight: 700;
    color: #0d2137;
    flex-shrink: 0;
    line-height: 1;
  }
  .arr.teal { color: #0e8a96; }
  .arr.blue { color: #3b6ea5; }
  .arr.purple { color: #7e57c2; }
  .arr.amber { color: #c96b16; }
  .arr.red { color: #b91c1c; }

  /* Slide 6: 7-Column Step Cards (Clean White-First Editorial) */
  .steps-7 {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 9px;
    flex: 1;
  }
  .step-card {
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .step-head {
    padding: 9px 9px;
    font-size: 11.4px;
    font-weight: 700;
    min-height: 46px;
    display: flex;
    align-items: center;
    border-bottom: 1px solid #e2e8f0;
  }
  .sh-navy { background: #f1f5f9; color: #0d2137; border-top: 3px solid #0d2137; }
  .sh-teal { background: #f0f9fa; color: #0b6f79; border-top: 3px solid #0e8a96; }
  .sh-tdeep { background: #eef8f9; color: #0b6f79; border-top: 3px solid #0b6f79; }
  .sh-amber { background: #fffbf2; color: #b45309; border-top: 3px solid #c96b16; }
  .step-card p {
    padding: 10px 9px;
    font-size: 11.3px;
    line-height: 1.38;
    color: #1e293b;
  }

  /* Slide 7: BiGRU vs CTC Layout */
  .meth2-grid {
    display: grid;
    grid-template-columns: 0.72fr 1.28fr;
    gap: 22px;
    flex: 1;
    min-height: 0;
  }
  .concept-panel {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 18px 20px;
  }
  .concept-panel h4 {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 16.5px;
    color: #0d2137;
    margin-bottom: 5px;
  }
  .concept-panel p {
    font-size: 12.8px;
    line-height: 1.46;
    color: #1e293b;
    margin-bottom: 14px;
  }
  .concept-rule {
    font-size: 12.6px;
    font-weight: 700;
    color: #0b6f79;
    background: #f0f9fa;
    border: 1px solid #99d5dc;
    border-radius: 7px;
    padding: 10px 13px;
    line-height: 1.4;
  }
  .diag-stack {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 36px;
  }
  .iso-branch {
    display: grid;
    grid-template-columns: 1.05fr 20px 1.2fr 20px 1.1fr 20px 1.1fr 20px 0.85fr;
    align-items: center;
    margin-top: 10px;
  }
  .gru-pair {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  /* Slide 8, 9, 10, 11, 12 Helpers */
  .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; flex: 1; min-height: 0; }
  .two-col-45 { display: grid; grid-template-columns: 0.86fr 1.14fr; gap: 20px; flex: 1; min-height: 0; }
  .two-col-55 { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 20px; flex: 1; min-height: 0; }
  .col { display: flex; flex-direction: column; gap: 10px; min-height: 0; }
  .chart-card {
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 9px;
    padding: 8px;
    flex: 1;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .chart-card img { max-width: 100%; max-height: 100%; object-fit: contain; }
  .kpi-2x2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }
  .kpi-mini {
    background: #f0f9fa;
    border: 1px solid #99d5dc;
    border-radius: 8px;
    padding: 9px 12px;
  }
  .kpi-mini .v { font-family: Georgia, 'Times New Roman', serif; font-size: 24px; color: #0d2137; }
  .kpi-mini .l { font-size: 10.6px; color: #1e293b; line-height: 1.3; margin-top: 2px; }
  .bot-3 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    flex-shrink: 0;
  }
  .bot-card {
    background: #f0f9fa;
    border: 1px solid #99d5dc;
    border-radius: 9px;
    padding: 12px 16px;
  }
  .bot-card .v { font-family: Georgia, 'Times New Roman', serif; font-size: 27px; color: #0d2137; }
  .bot-card p { font-size: 11.4px; color: #1e293b; line-height: 1.34; margin-top: 4px; }

  /* Slide 12 Conclusion Rows (Clean White-First Editorial Style) */
  .concl-stack {
    display: flex;
    flex-direction: column;
    gap: 11px;
    flex: 1;
  }
  .concl-row {
    background: #ffffff;
    border: 1px solid #cbd5e1;
    border-radius: 9px;
    display: grid;
    grid-template-columns: 150px 1fr;
    overflow: hidden;
    flex: 1;
  }
  .concl-lbl {
    background: #f1f5f9;
    color: #0d2137;
    border-right: 1px solid #cbd5e1;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 14.5px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 8px 10px;
  }
  .concl-lbl.amber { background: #fffbf2; color: #b45309; border-right-color: #e5a952; }
  .concl-txt {
    padding: 10px 14px;
    font-size: 11.6px;
    line-height: 1.38;
    color: #1e293b;
    display: flex;
    align-items: center;
  }
  .thanks-box {
    background: #f0f9fa;
    border: 1.5px solid #0e8a96;
    border-radius: 9px;
    padding: 14px 16px;
    text-align: center;
    color: #0d2137;
  }
  .thanks-box h4 { font-family: Georgia, 'Times New Roman', serif; font-size: 17px; color: #0d2137; }
  .thanks-box p { font-size: 11.2px; color: #0b6f79; font-weight: 700; margin-top: 4px; }
  .caption { font-size: 11px; font-style: italic; color: #475569; line-height: 1.35; }
  .sec-h { font-family: Georgia, 'Times New Roman', serif; font-size: 14.5px; font-weight: 700; color: #0d2137; }
  .clean-ul { list-style: disc; padding-left: 17px; font-size: 11.4px; line-height: 1.42; color: #1e293b; }
  .clean-ul li + li { margin-top: 4px; }

  /* Slide 2: Table of Contents */
  .toc-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px 16px;
    flex: 1;
  }
  .toc-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 9px 14px;
    border-radius: 9px;
    border: 1px solid #cbd5e1;
    background: #ffffff;
  }
  .toc-item.live {
    background: #f0f9fa;
    border-color: #99d5dc;
  }
  .toc-num {
    flex: 0 0 44px;
    height: 36px;
    border-radius: 7px;
    background: #f1f5f9;
    border: 1px solid #99d5dc;
    color: #0d2137;
    font-weight: 700;
    font-size: 13px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .toc-item.live .toc-num {
    background: #0b6f79;
    border-color: #0b6f79;
    color: #ffffff;
    font-size: 10.5px;
  }
  .toc-text { flex: 1; min-width: 0; }
  .toc-text h4 { font-family: Georgia, 'Times New Roman', serif; font-size: 13.8px; color: #0d2137; margin-bottom: 2px; }
  .toc-text p { font-size: 11px; color: #475569; line-height: 1.25; }
  .toc-ref {
    flex: 0 0 auto;
    font-size: 11.2px;
    font-weight: 700;
    color: #0b6f79;
    white-space: nowrap;
  }
  .toc-foot {
    background: #f1f5f9;
    border: 1px solid #cbd5e1;
    border-radius: 7px;
    padding: 8px 16px;
    text-align: center;
    font-size: 11.4px;
    font-style: italic;
    color: #0d2137;
  }

  /* Slide 6: Simplified 2-Highway 4-Stage Architecture */
  .arch-simple { display: flex; flex-direction: column; gap: 18px; flex: 1; }
  .arch-hw {
    position: relative;
    background: #ffffff;
    border: 1.4px solid #99d5dc;
    border-radius: 10px;
    padding: 24px 16px 16px;
    flex: 1.35;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .arch-hw.rev { border-color: #ebd09e; padding: 22px 16px 16px; flex: 0.82; }
  .arch-hw-tag {
    position: absolute;
    top: -12px;
    left: 16px;
    background: #0b6f79;
    color: #ffffff;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.45px;
    padding: 4px 15px;
    border-radius: 12px;
  }
  .arch-hw.rev .arch-hw-tag { background: #b45309; }
  .arch-4col {
    display: grid;
    grid-template-columns: 1.02fr 24px 1.42fr 24px 1.04fr 24px 0.98fr;
    align-items: stretch;
    gap: 4px;
    flex: 1;
  }
  .arch-arrow {
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    font-weight: 700;
    color: #0b6f79;
  }
  .arch-arrow.amber { color: #b45309; }
  .arch-stage {
    border-radius: 9px;
    padding: 14px 14px;
    border: 1.2px solid #cbd5e1;
    background: #ffffff;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 7px;
  }
  .arch-stage.dashed { border: 1.5px dashed #0d2137; background: #f8fafc; }
  .arch-stage.teal { border-color: #0e8a96; background: #f0f9fa; }
  .arch-stage.teal-out { border: 1.5px solid #0b6f79; background: #f0f9fa; }
  .arch-stage h4 { font-family: Georgia, 'Times New Roman', serif; font-size: 14.5px; color: #0d2137; }
  .arch-stage .sub-it { font-size: 11px; font-style: italic; color: #0b6f79; margin-top: -4px; margin-bottom: 2px; }
  .arch-stage ul { list-style: disc; padding-left: 16px; font-size: 12px; line-height: 1.48; color: #1e293b; }
  .arch-stage ul li + li { margin-top: 4px; }
  .arch-modes { display: flex; flex-direction: column; gap: 9px; margin-top: 4px; flex: 1; justify-content: center; }
  .arch-mode {
    border-radius: 8px;
    padding: 9px 11px;
    border: 1.2px solid #0e8a96;
    background: #f0f9fa;
    text-align: center;
  }
  .arch-mode.blue { border-color: #3b6ea5; background: #f3f7fc; }
  .arch-mode.purple { border-color: #7e57c2; background: #f7f4fc; }
  .arch-mode strong { display: block; font-size: 12.2px; color: #0d2137; }
  .arch-mode span { display: block; font-size: 10.8px; color: #334155; margin-top: 2px; }
  .arch-rev-grid {
    display: grid;
    grid-template-columns: 1fr 24px 1fr 24px 1fr 24px 1fr;
    align-items: stretch;
    gap: 4px;
    flex: 1;
  }
  .arch-rev-box {
    border-radius: 9px;
    border: 1.2px solid #b45309;
    background: #fffbf2;
    padding: 14px 14px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 6px;
  }
  .arch-rev-box h4 { font-family: Georgia, 'Times New Roman', serif; font-size: 14px; color: #0d2137; }
  .arch-rev-box p { font-size: 11.8px; line-height: 1.42; color: #1e293b; }
  .arch-privacy {
    background: #f1f5f9;
    border: 1px solid #cbd5e1;
    border-radius: 7px;
    padding: 10px 16px;
    text-align: center;
    font-size: 11.8px;
    font-style: italic;
    color: #0d2137;
  }

  /* Slide 9: Hardware & Software Requirements */
  .req-split { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; flex: 1; }
  .req-col { display: flex; flex-direction: column; gap: 8px; }
  .req-col table.ref.sm { flex: 1; height: 100%; font-size: 11.4px; }
  .req-col table.ref.sm th, .req-col table.ref.sm td { padding: 8px 10px; line-height: 1.35; }
  .mod-pillars { display: grid; grid-template-columns: repeat(4, 1fr); gap: 13px; }
  .mod-pillar {
    background: #f0f9fa;
    border: 1px solid #99d5dc;
    border-radius: 9px;
    padding: 13px 14px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 5px;
  }
  .mod-pillar h5 { font-size: 11.8px; font-weight: 700; color: #0b6f79; }
  .mod-pillar p { font-size: 11.2px; line-height: 1.38; color: #1e293b; }

  @media print {
    body { background: #ffffff; padding: 0; }
    .ppt-slide {
      margin: 0;
      box-shadow: none;
      border: none;
      width: 13.333in;
      height: 7.5in;
      page-break-after: always;
      break-after: page;
    }
    .ppt-slide:last-child { page-break-after: auto; break-after: auto; }
  }
</style>
</head>
<body>

  <!-- SLIDE 1: EXECUTIVE PURE-WHITE COVER SLIDE -->
  <section class="ppt-slide cover">
    <div class="cover-top-rule"></div>
    <div class="cover-inner">
      <div class="cover-head">
        <div class="inst">B.M.S. COLLEGE OF ENGINEERING, BENGALURU.</div>
        <div class="dept">Department of Computer Science and Business Systems.</div>
        ${IMAGES.logo ? `<div class="cover-logo"><img src="${IMAGES.logo}" alt="BMSCE Emblem" /></div>` : ""}
      </div>

      <div class="cover-title-block">
        <h1 class="cover-title">
          <span class="report-project-title">SILENT BRIDGE: REAL-TIME BIDIRECTIONAL<br/>INDIAN SIGN LANGUAGE AND KANNADA<br/>TRANSLATION WITH 3D AVATAR.</span>
        </h1>
        <div class="cover-accent-rule"></div>
      </div>

      <div class="cover-credits">
        <div>
          <div class="credit-kicker">UNDER THE GUIDANCE OF:</div>
          <div class="guide-name">Tejaswini K</div>
          <div class="guide-sub">
            Assistant Professor, Department of CSBS.<br/>
            HoD: Dr. R Ashok Kumar &nbsp;·&nbsp; Principal: Dr. Bheemsha Arya
          </div>
        </div>
        <div class="team-right">
          <div class="credit-kicker">PRESENTED BY:</div>
          <div class="team-list">
            H S Thanush — 1BM23CB066<br/>
            Kiran M K — 1BM23CB068<br/>
            Manoj G U — 1BM24CB401
          </div>
        </div>
      </div>
    </div>
    <div class="cover-ribbon">
      <span>Academic Year 2026–2027 &nbsp;·&nbsp; B.E. Final Year Project &amp; NCDTE Conference Research</span>
      <span style="font-weight:700;color:#0d2137">1 / ${TOTAL_SLIDES}</span>
    </div>
  </section>

  <!-- SLIDE 2: TABLE OF CONTENTS -->
  ${slideChrome(
    2,
    "Table of Contents",
    `
    <div class="toc-grid">
      <div class="toc-item"><div class="toc-num">01</div><div class="toc-text"><h4>Abstract</h4><p>System overview &amp; 4 headline benchmarks</p></div><div class="toc-ref">Slide 03</div></div>
      <div class="toc-item"><div class="toc-num">07</div><div class="toc-text"><h4>Hardware &amp; Software Requirements</h4><p>Minimum vs. recommended hardware, stack &amp; 16 modules</p></div><div class="toc-ref">Slide 09</div></div>

      <div class="toc-item"><div class="toc-num">02</div><div class="toc-text"><h4>Introduction &amp; Problem Statement</h4><p>ISL accessibility gap, Kannada SOV &amp; privacy barriers</p></div><div class="toc-ref">Slide 04</div></div>
      <div class="toc-item"><div class="toc-num">08</div><div class="toc-text"><h4>Results (1/2): Isolated Accuracy</h4><p>64 → 144-sign gains (87.2% / 81.7%) &amp; confusion analysis</p></div><div class="toc-ref">Slide 10</div></div>

      <div class="toc-item"><div class="toc-num">03</div><div class="toc-text"><h4>Objectives &amp; Literature Survey</h4><p>4 project objectives &amp; prior SLR / avatar benchmarks</p></div><div class="toc-ref">Slide 05</div></div>
      <div class="toc-item"><div class="toc-num">09</div><div class="toc-text"><h4>Results (2/2): Robustness &amp; Latency</h4><p>Ablation, 101-sentence CTC, CPU latency &amp; avatar audit</p></div><div class="toc-ref">Slide 11</div></div>

      <div class="toc-item"><div class="toc-num">04</div><div class="toc-text"><h4>System Architecture (Simplified)</h4><p>Two-way flow: ISL → Kannada &amp; Kannada → 3D Avatar</p></div><div class="toc-ref">Slide 06</div></div>
      <div class="toc-item"><div class="toc-num">10</div><div class="toc-text"><h4>Comparison &amp; Future Roadmap</h4><p>Literature comparison, 5-axis scaling &amp; Deaf study (<code>#study</code>)</p></div><div class="toc-ref">Slide 12</div></div>

      <div class="toc-item"><div class="toc-num">05</div><div class="toc-text"><h4>Proposed Methodology (1/2)</h4><p>7-stage forward ISL pipeline &amp; 6-stage reverse IK path</p></div><div class="toc-ref">Slide 07</div></div>
      <div class="toc-item"><div class="toc-num">11</div><div class="toc-text"><h4>Conclusion &amp; Paper Contribution</h4><p>Key findings, 6-page NCDTE manuscript &amp; 79-page report</p></div><div class="toc-ref">Slide 13</div></div>

      <div class="toc-item"><div class="toc-num">06</div><div class="toc-text"><h4>Proposed Methodology (2/2)</h4><p>GRU, BiGRU &amp; CTC roles in isolated vs. continuous models</p></div><div class="toc-ref">Slide 08</div></div>
      <div class="toc-item live"><div class="toc-num">LIVE</div><div class="toc-text"><h4>Live System Demonstration</h4><p>Real-time webcam ISL ↔ Kannada, 3D avatar &amp; <code>#study</code> app</p></div><div class="toc-ref">Demo</div></div>
    </div>
    <div class="toc-foot">
      SILENT BRIDGE &nbsp;·&nbsp; Dept. of CSBS, B.M.S. College of Engineering &nbsp;·&nbsp; 13-Slide Executive Defense &amp; NCDTE Conference Overview
    </div>`
  )}

  <!-- SLIDE 3: ABSTRACT -->
  ${slideChrome(
    3,
    "Abstract",
    `
    <div class="abstract-grid">
      <div class="abstract-prose">
        <p>Deaf and hard-of-hearing Indian Sign Language (ISL) users and Kannada speakers lack two-way assistive tools; most ISL systems stop at English glosses or require cloud video uploads.</p>
        <p>Silent Bridge recognises ISL from a standard webcam: MediaPipe hand and face landmarks form a 147-D per-frame feature vector (<code>hands-face-v2</code>), segmented by motion and classified by a BiGRU ensemble with 3-view test-time augmentation. A separate BiGRU-CTC decoder fused with a sentence classifier handles continuous ISL sentences. Recognised glosses become grammatical Kannada SOV text and <code>kn-IN</code> speech.</p>
        <p>In reverse, typed or spoken Kannada is normalised, matched to a 187-phrase vocabulary and played on a Three.js 3D Analytic IK avatar across 161 cleaned clips. Users can add custom signs in-browser via cosine prototype matching (≥ 0.82) without retraining. Stack: React/TypeScript, MediaPipe WASM, PyTorch, ONNX Runtime Web, FastAPI, Three.js.</p>
      </div>
      <div class="stat-stack">
        <div class="teal-card stat-row">
          <div class="big">87.2%</div>
          <div class="desc">promoted 144-sign accuracy on 524 held-out videos (84.7% shared 314; 64-sign model: 81.5%, macro-F1 0.800 → 0.850)</div>
        </div>
        <div class="teal-card stat-row">
          <div class="big">81.7%</div>
          <div class="desc">unseen Amrita signers on 144-sign checkpoint (64-sign: 76.5% vs. 54.5% LogReg baseline; McNemar p = 0.003)</div>
        </div>
        <div class="teal-card stat-row">
          <div class="big">29.2%</div>
          <div class="desc">exact-sentence accuracy on 154 unseen-round videos, 101 closed sentences (~29× chance; GER 0.883 → 0.685)</div>
        </div>
        <div class="teal-card stat-row">
          <div class="big">367 → 0</div>
          <div class="desc">mid-sign avatar arm drops after trajectory cleaning across 161 clips (−36% wrist jitter, 60 fps Three.js IK)</div>
        </div>
      </div>
    </div>`
  )}

  <!-- SLIDE 4: INTRODUCTION & PROBLEM STATEMENT -->
  ${slideChrome(
    4,
    "Introduction &amp; Problem Statement",
    `
    <div class="grid-2x3">
      <div class="num-card"><div class="circle">1</div><div><h4>Indian Sign Language &amp; Barriers</h4><p>A complete visual-spatial language (handshape, orientation, movement, location, facial NMM). Over 63 million Indians have hearing loss, >300,000 in Karnataka, with fewer than 400 certified ISL interpreters.</p></div></div>
      <div class="num-card"><div class="circle">2</div><div><h4>Regional Kannada Access Gap</h4><p>Public services in Karnataka (clinics, banks, counters) operate in Kannada, a Dravidian SOV language. Published ISL systems largely end at English glosses rather than grammatical Kannada text and speech.</p></div></div>
      <div class="num-card"><div class="circle">3</div><div><h4>Continuous Co-Articulation</h4><p>Sign boundaries are unmarked in live video streams; co-articulation blurs consecutive signs, and literal gloss sequences omit Kannada copulas and agglutinative suffixes.</p></div></div>
      <div class="num-card"><div class="circle">4</div><div><h4>Facial &amp; Non-Manual Cues Matter</h4><p>Many signs share handshapes and differ solely by hand position relative to the face (EAT vs. NOSE); brows and head carry grammar (questions, negation).</p></div></div>
      <div class="num-card"><div class="circle">5</div><div><h4>Hardware Cost &amp; Cloud Privacy</h4><p>Sensor gloves and depth cameras cost ₹40,000–₹1,20,000 per unit; GPU video CNNs and cloud video AI create cost and privacy barriers for everyday public counters.</p></div></div>
      <div class="num-card"><div class="circle navy">6</div><div><h4>Two-Way Bidirectional Communication</h4><p>Static sign video lookup cannot play novel sentences or add user-defined local signs. Both a Deaf signer and a hearing Kannada speaker need to be understood to close the loop.</p></div></div>
    </div>
    <div class="teal-card" style="text-align:center;padding:11px 22px;font-size:13.5px;font-style:italic;color:#0d2137;">
      These gaps motivate Silent Bridge: a bidirectional ISL ↔ Kannada system with a 3D avatar that keeps raw video browser-local and runs on commodity CPU hardware.
    </div>`
  )}

  <!-- SLIDE 5: OBJECTIVES & LITERATURE SURVEY -->
  ${slideChrome(
    5,
    "Objectives &amp; Literature Survey",
    `
    <div class="obj-strip">
      <div class="obj-mini"><div class="obj-mini-top"><div class="circle">1</div><h4>Real-Time ISL Recognition</h4></div><p>Signer-independent isolated (64→144) &amp; continuous ISL on commodity CPU.</p></div>
      <div class="obj-mini"><div class="obj-mini-top"><div class="circle">2</div><h4>Kannada Text &amp; Speech</h4></div><p>Convert recognised glosses into grammatical Kannada SOV text &amp; kn-IN speech.</p></div>
      <div class="obj-mini"><div class="obj-mini-top"><div class="circle">3</div><h4>Kannada-to-Sign 3D Avatar</h4></div><p>Translate Kannada input into fluid 60 fps 3D Analytic IK signing.</p></div>
      <div class="obj-mini"><div class="obj-mini-top"><div class="circle navy">4</div><h4>Custom Signs &amp; Privacy</h4></div><p>Zero-retraining browser prototypes (≥0.82) with local-only video processing.</p></div>
    </div>
    <table class="ref sm">
      <thead>
        <tr><th style="width:17%">Author / Year</th><th style="width:21%">Research Paper</th><th style="width:22%">Methodology &amp; Dataset</th><th style="width:18%">Key Findings</th><th style="width:22%">Limitations</th></tr>
      </thead>
      <tbody>
        <tr><td class="b">Sridhar et al., 2020 [5]</td><td>INCLUDE: Large-Scale ISL Recognition (ACM MM)</td><td>Keypoint/pose sequence models; 4,287 videos, 263 ISL signs</td><td>85.6% INCLUDE; 94.5% INCLUDE-50</td><td>Official split reuses signers; 56.8 GB; English only</td></tr>
        <tr><td class="b">Sasidharan et al., 2025 [7]</td><td>Amrita SLR: Real-Time ISL Dataset (Mendeley)</td><td>MediaPipe landmarks; 933 videos, 49 signs, 7 signer groups</td><td>Landmark baseline with signer groups</td><td>English output; no continuous sentences or avatar</td></tr>
        <tr><td class="b">Elakkiya &amp; Natarajan, 2021 [6]</td><td>ISL-CSLTR: Continuous ISL Translation</td><td>CNN-LSTM baseline; 101 sentences, 168 glosses</td><td>Sentence-level ISL translation corpus</td><td>Random split; MD5 audit found duplicates &amp; unlisted files</td></tr>
        <tr><td class="b">Koller et al., 2015 [3]</td><td>Continuous Multi-Signer SLR (CVIU)</td><td>CNN + HMM / CTC alignment; RWTH-PHOENIX (DGS)</td><td>Continuous multi-signer benchmark</td><td>Weather studio domain; GPU-heavy; German only</td></tr>
        <tr><td class="b">Camgöz et al., 2018 [4]</td><td>Neural Sign Language Translation (CVPR)</td><td>2D-CNN + attention seq2seq; PHOENIX-2014T</td><td>End-to-end neural sign translation</td><td>Needs large parallel corpora; unsuitable for Kannada</td></tr>
        <tr><td class="b">Wolfe 2022 [20]; Hanke 2004 [19]</td><td>Sign Avatars &amp; HamNoSys Notation</td><td>Symbolic notation, mocap &amp; keyframe avatars</td><td>Non-manual cues essential for clarity</td><td>Rule-based avatars robotic; raw retargeting drops arms</td></tr>
      </tbody>
    </table>
    <p class="caption">Sequence-modelling foundations cited in the report: GRU (Cho et al., EMNLP 2014 [16]), Bidirectional RNN (Schuster &amp; Paliwal, 1997 [17]), CTC (Graves et al., ICML 2006 [18]).</p>`
  )}

  <!-- SLIDE 6: SIMPLIFIED SYSTEM ARCHITECTURE -->
  ${slideChrome(
    6,
    "System Architecture",
    `
    <div class="arch-simple">
      <div class="arch-hw">
        <span class="arch-hw-tag">FORWARD PATH: ISL SIGN → KANNADA TEXT &amp; SPEECH</span>
        <div class="arch-4col">
          <div class="arch-stage dashed">
            <h4>1. Browser Capture</h4>
            <div class="sub-it">(Raw video stays local)</div>
            <ul>
              <li>Standard Webcam (~30 fps)</li>
              <li>MediaPipe Hand + Face (WASM in browser)</li>
              <li>147-D Normalized Vector</li>
              <li>Motion Segmentation</li>
            </ul>
          </div>
          <div class="arch-arrow">→</div>
          <div class="arch-stage">
            <h4 style="text-align:center;">2. Sign Recognition Engine</h4>
            <div class="arch-modes">
              <div class="arch-mode"><strong>Isolated Signs (64 → 144)</strong><span>BiGRU Ensemble · FastAPI or Browser ONNX</span></div>
              <div class="arch-mode blue"><strong>Continuous Sentences (101)</strong><span>2-Layer BiGRU + CTC Fusion (FastAPI)</span></div>
              <div class="arch-mode purple"><strong>Custom Signs (Zero Retrain)</strong><span>Browser Cosine Prototype (≥ 0.82, localStorage)</span></div>
            </div>
          </div>
          <div class="arch-arrow">→</div>
          <div class="arch-stage teal">
            <h4>3. Kannada NLP Layer</h4>
            <ul>
              <li>Confidence Gate &amp; 600 ms Smoother</li>
              <li>187-Phrase Vocabulary Mapping</li>
              <li>Grammatical SOV Order (Gemini → Ollama → Rules)</li>
            </ul>
          </div>
          <div class="arch-arrow">→</div>
          <div class="arch-stage teal-out">
            <h4>4. Kannada Output</h4>
            <ul>
              <li>Live Kannada Script Display</li>
              <li>Spoken Kannada Audio (Web Speech <code>kn-IN</code>)</li>
              <li>Conversation History</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="arch-hw rev">
        <span class="arch-hw-tag">REVERSE PATH: KANNADA TEXT / VOICE → 3D ISL AVATAR</span>
        <div class="arch-rev-grid">
          <div class="arch-rev-box">
            <h4>1. Kannada Input</h4>
            <p>Typed Kannada (offline) or spoken Kannada via Web Speech (<code>kn-IN</code>)</p>
          </div>
          <div class="arch-arrow amber">→</div>
          <div class="arch-rev-box">
            <h4>2. Normalise &amp; Match</h4>
            <p>Unicode NFC + suffix stemmer → longest-match across 187 phrases → ISL gloss order</p>
          </div>
          <div class="arch-arrow amber">→</div>
          <div class="arch-rev-box">
            <h4>3. Clip Fetch &amp; Clean IK</h4>
            <p>Fetch from 161 cleaned clips → spline gap fill (0 arm drops) + Analytic IK solver</p>
          </div>
          <div class="arch-arrow amber">→</div>
          <div class="arch-rev-box">
            <h4>4. 3D Avatar Playback</h4>
            <p>Smooth 60 fps Three.js signing with facial visemes + live <code>#study</code> validation</p>
          </div>
        </div>
      </div>

      <div class="arch-privacy">
        <strong>Privacy-by-Design Boundary:</strong> Raw webcam video never leaves the user's browser — server mode streams only compact 147-D landmark vectors over WebSocket, and local ONNX mode operates completely offline.
      </div>
    </div>`
  )}

  <!-- SLIDE 7: PROPOSED METHODOLOGY (1/2) -->
  ${slideChrome(
    7,
    "Proposed Methodology (1/2): Part A &amp; Part B",
    `
    <div class="steps-7">
      <div class="step-card"><div class="step-head sh-navy">1 Landmark detection</div><p>MediaPipe Hands + Face Landmarker locate 21 points per hand and 7 face anchors at ~30 fps. Detection only—does not classify signs.</p></div>
      <div class="step-card"><div class="step-head sh-navy">2 Feature vector</div><p>Each frame becomes 147 values (<code>hands-face-v2</code>): wrist-centered hand shape plus hand position relative to face, scale-normalised.</p></div>
      <div class="step-card"><div class="step-head sh-teal">3 Segmentation</div><p>Motion-energy &amp; stillness/hand-absence rule cuts live streams into sign windows (280 ms stillness tail in report).</p></div>
      <div class="step-card"><div class="step-head sh-teal">4 Temporal resampling</div><p>Each segment is resampled to T = 24 frames and flattened with velocity &amp; path features: a 3,668-D segment vector.</p></div>
      <div class="step-card"><div class="step-head sh-tdeep">5 BiGRU classifier</div><p>Bidirectional GRU reads the 24-frame sequence and outputs probabilities; 3-seed ensemble + 3-view TTA (0.50 / 0.30 / 0.20).</p></div>
      <div class="step-card"><div class="step-head sh-tdeep">6 Stability gate</div><p>Calibrated confidence threshold, probability smoothing and 600 ms duplicate suppression turn raw outputs into stable glosses.</p></div>
      <div class="step-card"><div class="step-head sh-amber">7 Kannada generation</div><p>Glosses match the 187-phrase Kannada table, optionally polished (Gemini → Ollama → SOV rules), then shown and spoken (<code>kn-IN</code>).</p></div>
    </div>
    <div>
      <div style="margin-bottom:8px;"><span class="lane-pill pill-amber" style="padding:4px 16px;font-size:11px;">PART B: KANNADA → ISL SIGN (REVERSE)</span></div>
      <div class="flow-row" style="gap:9px;">
        <div class="fbox amber-fill" style="min-height:74px;"><strong>Kannada text / voice</strong><span>typed, or Web Speech kn-IN</span></div><span class="arr amber">→</span>
        <div class="fbox amber-fill" style="min-height:74px;"><strong>Normalise</strong><span>NFC, punctuation &amp; stemmer</span></div><span class="arr amber">→</span>
        <div class="fbox amber-fill" style="min-height:74px;"><strong>Match phrases</strong><span>longest-match, 187 phrases</span></div><span class="arr amber">→</span>
        <div class="fbox amber-fill" style="min-height:74px;"><strong>Fetch clips</strong><span>AnimationLibrary, 161 clips</span></div><span class="arr amber">→</span>
        <div class="fbox amber-fill" style="min-height:74px;"><strong>Clean + retarget</strong><span>clean_track, Analytic IK</span></div><span class="arr amber">→</span>
        <div class="fbox amber-fill" style="min-height:74px;"><strong>Play on avatar</strong><span>Three.js, visemes, 60 fps</span></div>
      </div>
    </div>
    <p class="caption">Custom signs (not retrained): the browser averages 3–5 recordings into a prototype and matches live gestures by block-balanced cosine similarity (≥ 0.82). Isolated and continuous recognition are separate models (next slide).</p>`
  )}

  <!-- SLIDE 8: PROPOSED METHODOLOGY (2/2): GRU, BiGRU AND CTC -->
  ${slideChrome(
    8,
    "Proposed Methodology (2/2): GRU, BiGRU and CTC",
    `
    <div class="meth2-grid">
      <div class="card concept-panel">
        <h4>GRU (Gated Recurrent Unit)</h4>
        <p>A recurrent cell with a hidden state. An update gate <em>z</em> decides how much old memory to keep; a reset gate <em>r</em> decides how much to use when proposing a new state. Fewer parameters and faster CPU execution than an LSTM.</p>
        <h4>BiGRU</h4>
        <p>Two GRUs read the same sequence, one forward and one backward; their states are concatenated. Because a sign's meaning depends on both its start (handshape) and end (location), every frame benefits from past and future context.</p>
        <h4>CTC (Connectionist Temporal Classification)</h4>
        <p>A training loss and decoding rule—not a network. It sums over all alignments between frames and a gloss sequence using a blank symbol, removing frame-level annotation needs. Only the continuous model uses it.</p>
        <div class="concept-rule">BiGRU ≠ CTC: the BiGRU encodes; CTC trains and decodes its outputs.</div>
      </div>

      <div class="diag-stack">
        <div>
          <span class="lane-pill pill-teal" style="padding:4px 16px;font-size:11px;">ISOLATED CLASSIFIER (no CTC)</span>
          <div class="iso-branch">
            <div class="fbox teal" style="min-height:84px;"><strong>Input</strong><span>24 × 147<br/>per segment</span></div>
            <div style="text-align:center;color:#0e8a96;font-weight:700;">↗<br/>↘</div>
            <div class="gru-pair">
              <div class="fbox teal-fill" style="min-height:56px;"><strong>Forward GRU</strong><span>96 units</span></div>
              <div class="fbox teal-fill" style="min-height:56px;"><strong>Backward GRU</strong><span>96 units</span></div>
            </div>
            <div style="text-align:center;color:#0e8a96;font-weight:700;">↘<br/>↗</div>
            <div class="fbox teal" style="min-height:84px;"><strong>Concatenate</strong><span>192 per frame</span></div>
            <div style="text-align:center;color:#0e8a96;font-weight:700;">→</div>
            <div class="fbox teal" style="min-height:84px;"><strong>Mean + max pooling</strong><span>+ global features</span></div>
            <div style="text-align:center;color:#0e8a96;font-weight:700;">→</div>
            <div class="fbox teal" style="min-height:84px;"><strong>Dense</strong><span>softmax</span></div>
          </div>
          <p class="caption" style="margin-top:8px;">Forward and backward GRUs run in parallel. Three GRU seeds are averaged as an ensemble and exported to ONNX (64 → 144 classes); 3-view TTA weights are 0.50 / 0.30 / 0.20.</p>
        </div>

        <div>
          <span class="lane-pill pill-blue" style="padding:4px 16px;font-size:11px;">CONTINUOUS MODEL (BiGRU + CTC), SEPARATE FROM ABOVE</span>
          <div class="flow-row" style="margin-top:10px;gap:6px;">
            <div class="fbox blue" style="min-height:92px;background:#ecf3fb;"><strong>Input</strong><span>frames every 2nd</span></div><span class="arr blue">→</span>
            <div class="fbox blue" style="min-height:92px;background:#ecf3fb;"><strong>2-layer BiGRU</strong><span>128 units / dir</span></div><span class="arr blue">→</span>
            <div class="fbox blue" style="min-height:92px;background:#ecf3fb;"><strong>Linear</strong><span>168 glosses + blank</span></div><span class="arr red">→</span>
            <div class="fbox red-fill" style="min-height:92px;"><strong>CTC loss / decode</strong><span>greedy or prefix beam</span></div><span class="arr red">→</span>
            <div class="fbox blue" style="min-height:92px;background:#ecf3fb;"><strong>Fusion (λ = 1.0)</strong><span>+ sentence classifier</span></div><span class="arr blue">→</span>
            <div class="fbox blue" style="min-height:92px;background:#ecf3fb;"><strong>Sentence</strong><span>101-sentence closed set</span></div>
          </div>
          <p style="font-size:11.8px;line-height:1.38;margin-top:9px;color:#1e293b;">
            <strong style="color:#b91c1c;">Red box = the only CTC component.</strong> The BiGRU output at each step is a probability over 169 symbols; CTC collapses repeats and blanks into a gloss sequence scored against 101 known sentences (closed-set).
          </p>
        </div>
      </div>
    </div>`
  )}

  <!-- SLIDE 9: SYSTEM HARDWARE & SOFTWARE REQUIREMENTS -->
  ${slideChrome(
    9,
    "System Hardware &amp; Software Requirements",
    `
    <div class="req-split">
      <div class="req-col">
        <div class="sec-h">Hardware Requirements (Deployment &amp; Training)</div>
        <table class="ref sm">
          <thead><tr><th style="width:22%">Component</th><th style="width:39%">Minimum (Live Demo)</th><th style="width:39%">Recommended / Training</th></tr></thead>
          <tbody>
            <tr><td class="b">Processor</td><td>Intel i5 / Ryzen 5 (4-core, 15 W CPU)</td><td>8+ thread CPU or CUDA GPU for training</td></tr>
            <tr><td class="b">Memory (RAM)</td><td>8 GB RAM (CPU + Browser WASM)</td><td>16 GB RAM (preprocessing &amp; training)</td></tr>
            <tr><td class="b">Camera</td><td>720p RGB Webcam (30 fps)</td><td>1080p 30 fps webcam, balanced lighting</td></tr>
            <tr><td class="b">Audio &amp; Display</td><td>Mic + Speaker; 1280×720 display</td><td>Noise-cancelling mic; 1080p display</td></tr>
            <tr><td class="b">Graphics / UI</td><td>Integrated GPU with WebGL 2.0</td><td>Dedicated GPU optional (not needed live)</td></tr>
            <tr><td class="b">Storage &amp; Net</td><td>10 GB SSD; Offline ONNX + typing</td><td>25 GB SSD; HTTP-Range saved 86.7%</td></tr>
          </tbody>
        </table>
      </div>
      <div class="req-col">
        <div class="sec-h">Software Requirements &amp; Technology Stack</div>
        <table class="ref sm">
          <thead><tr><th style="width:21%">Layer</th><th style="width:39%">Software / Framework</th><th style="width:40%">Role in Silent Bridge</th></tr></thead>
          <tbody>
            <tr><td class="b">OS &amp; Browser</td><td>Win 10/11, Ubuntu 22+, macOS; Chrome/Edge</td><td>WASM MediaPipe, WebGL 2.0 &amp; Web Speech</td></tr>
            <tr><td class="b">Frontend UI</td><td>React 18.3, TypeScript 5, Vite, Tailwind</td><td>Live studio, reverse translator, <code>#study</code></td></tr>
            <tr><td class="b">Vision &amp; 3D</td><td>MediaPipe Tasks 0.10.21, Three.js</td><td>147-D hand+face extraction; 60 fps IK</td></tr>
            <tr><td class="b">ML &amp; Runtime</td><td>Python 3.10+, PyTorch 2.x, ONNX Web</td><td>BiGRU (144) &amp; BiGRU-CTC; offline ONNX</td></tr>
            <tr><td class="b">Backend &amp; API</td><td>FastAPI (WebSocket), Express, Docker</td><td>Inference, translation &amp; animation APIs</td></tr>
            <tr><td class="b">Speech &amp; NLP</td><td>Web Speech (<code>kn-IN</code>), Gemini/Ollama/Rules</td><td>Kannada voice I/O &amp; SOV sentence polish</td></tr>
          </tbody>
        </table>
      </div>
    </div>
    <div>
      <div class="sec-h" style="margin-bottom:8px;font-size:13.8px;">Core Software Architecture — 16 Implemented Modules</div>
      <div class="mod-pillars">
        <div class="mod-pillar"><h5>Modules 1–3 · Capture &amp; 147-D</h5><p><code>vision.ts</code> (WASM 30 fps), <code>hands-face-v2</code> landmarks &amp; 280 ms segmentation</p></div>
        <div class="mod-pillar"><h5>Modules 4–8 · ML &amp; Custom Signs</h5><p>BiGRU (144-sign), ONNX, BiGRU-CTC (101 sent.) &amp; cosine custom studio (≥0.82)</p></div>
        <div class="mod-pillar"><h5>Modules 9–14 · Kannada &amp; 3D IK</h5><p>187-phrase SOV NLP, <code>kn-IN</code> TTS, 161 cleaned clips &amp; 60 fps Three.js Analytic IK</p></div>
        <div class="mod-pillar"><h5>Modules 15–16 · Governance &amp; Study</h5><p>Paired McNemar promotion gate, MD5 audit &amp; live <code>#study</code> Deaf ISL harness</p></div>
      </div>
    </div>
    <div class="arch-privacy">
      <strong>Commodity Cost &amp; Governance:</strong> Zero specialized sensors or depth cameras required (vs. ₹40,000–₹1,20,000 glove/Kinect rigs); runs offline on a standard 8 GB CPU laptop.
    </div>`
  )}

  <!-- SLIDE 10: RESULTS (1/2) -->
  ${slideChrome(
    10,
    "Results (1/2): Isolated Sign Accuracy &amp; Confusion Analysis",
    `
    <div class="two-col">
      <div class="col">
        <div class="chart-card">
          ${IMAGES.figResults ? `<img src="${IMAGES.figResults}" alt="Accuracy Progression Across Model Stages" />` : ""}
        </div>
        <p class="caption">Training: 1,290 baseline → 1,749 (+462 INCLUDE) for 64 signs → 2,249 videos for promoted 144-sign checkpoint (<code>v20261103-195651</code>). Paired McNemar <strong>p = 0.003</strong> for unseen-signer gain (34 fixed, 13 regressed). Expanding 2.25× in vocabulary raised shared-split accuracy from 81.5% → 84.7%.</p>
      </div>
      <div class="col">
        <div class="kpi-2x2">
          <div class="kpi-mini"><div class="v">87.2%</div><div class="l"><strong>144-Sign Promoted</strong> · 457 / 524 held-out (84.7% shared 314)</div></div>
          <div class="kpi-mini"><div class="v">81.7%</div><div class="l"><strong>Unseen Amrita Signers</strong> · 64-sign: 76.5% vs 54.5% LogReg</div></div>
          <div class="kpi-mini"><div class="v">0.850</div><div class="l"><strong>Macro-F1 (144-Sign)</strong> · 64-sign: 0.800 (P 84.4% / R 81.1%)</div></div>
          <div class="kpi-mini"><div class="v">26 / 60</div><div class="l"><strong>Signs with F1 ≥ 0.90</strong> · only 4 signs with F1 &lt; 0.40</div></div>
        </div>
        <div class="sec-h" style="margin-top:2px;">Most Frequent Confusions (Report Table 7.8)</div>
        <table class="ref sm">
          <thead><tr><th>True Sign</th><th>Predicted As</th><th style="width:12%">Cnt</th><th>Physical Similarity</th></tr></thead>
          <tbody>
            <tr><td class="b">EAT</td><td>NOSE</td><td>4</td><td>Face centerline near mouth/nose</td></tr>
            <tr><td class="b">HELLO</td><td>GOOD</td><td>3</td><td>Open palm near chin/head sweep</td></tr>
            <tr><td class="b">GOOD EVENING</td><td>GOOD MORNING</td><td>2</td><td>Shared greeting prefix motion</td></tr>
            <tr><td class="b">ANGRY / BOY</td><td>GIRL / ANGRY</td><td>2 / 2</td><td>Facial-zone handshape overlap</td></tr>
            <tr><td class="b">TEETH / STOP</td><td>NOSE / UMBRELLA</td><td>2 / 2</td><td>Near-identical hand orientation</td></tr>
          </tbody>
        </table>
        <p class="caption" style="font-style:normal;"><strong>Metric Definitions:</strong> Accuracy = correct ÷ all · Precision = TP ÷ (TP+FP) · Recall = TP ÷ (TP+FN) · Macro-F1 = unweighted mean of 2PR ÷ (P+R).</p>
      </div>
    </div>`
  )}

  <!-- SLIDE 11: RESULTS (2/2) -->
  ${slideChrome(
    11,
    "Results (2/2): Robustness, Continuous Recognition, Latency &amp; Avatar",
    `
    <div class="two-col-55" style="flex:0 0 335px;">
      <div class="col">
        <div class="chart-card">
          ${IMAGES.figRobustness ? `<img src="${IMAGES.figRobustness}" alt="Robustness and Face-Landmark Ablation Chart" />` : ""}
        </div>
      </div>
      <div class="col">
        <table class="ref sm">
          <thead><tr><th>Operation (CPU Laptop)</th><th style="width:42%">Measured Latency</th></tr></thead>
          <tbody>
            <tr><td>Per-frame processing</td><td class="b">1.4 ms / frame</td></tr>
            <tr><td>Isolated BiGRU, single view</td><td class="b">3.8 ms / sign</td></tr>
            <tr><td>Isolated BiGRU, 3-view / 3-seed</td><td class="b">11.2 / 15.3 ms / sign</td></tr>
            <tr><td>Greedy CTC decode</td><td class="b">12.3 ms / sentence</td></tr>
            <tr><td>Fused CTC + classifier (λ=1.0)</td><td class="b">37.0 ms mean, 62.0 p95</td></tr>
            <tr><td>3D Avatar WebGL render</td><td class="b">60 fps</td></tr>
          </tbody>
        </table>
        <p class="caption">User-perceived delay is dominated by the 280 ms stillness window, not neural inference (Report Sect. 7.4.2).</p>
      </div>
    </div>
    <p style="font-size:12.2px;line-height:1.38;color:#1e293b;">
      <strong>Sentence decoding &amp; ablation:</strong> Fused BiGRU-CTC achieves <strong>29.2% exact match</strong> (~29× chance on 101 closed sentences), cutting GER 0.883 → 0.685 and Stream SER 0.485 → 0.274. Removing face landmarks drops accuracy <strong>−19.0 pp</strong> (66.8% → 47.8%); synthetic perturbations cost ≤ 1.5 pp.
    </p>
    <div class="bot-3">
      <div class="bot-card"><div class="v">60.5%</div><p>Kannada phrase exact match vs. 39.5% word-by-word (124 phrase streams)</p></div>
      <div class="bot-card"><div class="v">367 → 0</div><p>mid-sign arm drops after trajectory cleaning (114 of 144 clips affected before)</p></div>
      <div class="bot-card"><div class="v">−36.0%</div><p>wrist jitter reduction after spline cleaning (4.42 → 2.83 cm/frame²)</p></div>
    </div>`
  )}

  <!-- SLIDE 12: COMPARISON, SCALABILITY & DEAF ISL USER STUDY -->
  ${slideChrome(
    12,
    "Comparison with Existing Research &amp; Future Roadmap",
    `
    <table class="ref sm">
      <thead><tr><th>Research Work</th><th style="width:6%">Year</th><th>Dataset</th><th>Method</th><th>Accuracy</th><th>Strengths &amp; Limitations</th></tr></thead>
      <tbody>
        <tr><td class="b">Li et al. (WLASL) [1]</td><td>2020</td><td>WLASL (ASL, 2,000 words)</td><td>I3D video CNN</td><td>62.6% top-1†</td><td>Large vocab · GPU-heavy; ASL not ISL</td></tr>
        <tr><td class="b">Sridhar et al. (INCLUDE) [5]</td><td>2020</td><td>INCLUDE (ISL, 263 signs)</td><td>Pose + sequence</td><td>85.6% (94.5% -50)</td><td>Largest ISL word set · Signers overlap splits</td></tr>
        <tr><td class="b">Elakkiya et al. (ISL-CSLTR) [6]</td><td>2021</td><td>ISL-CSLTR (101 sent.)</td><td>CNN-LSTM</td><td>24.3 BLEU†</td><td>Continuous ISL · Small closed vocab; random split</td></tr>
        <tr><td class="b">Sasidharan et al. (Amrita) [7]</td><td>2025</td><td>Amrita SLR (49 signs)</td><td>Landmark baseline</td><td>88.4% (seen)†</td><td>Multi-signer groups · Seen-signer split; English only</td></tr>
        <tr><td class="t">Silent Bridge (this work)</td><td class="t">2026</td><td>64 → 144 signs (Amrita + INCLUDE); 524 test</td><td>147-D + BiGRU; BiGRU-CTC</td><td class="t">87.2% (144) / 81.7% unseen; 81.5% (64)</td><td>Bidirectional Kannada, 3D avatar, local ONNX, custom signs · Closed-set sentences</td></tr>
      </tbody>
    </table>
    <div class="amber-card" style="font-size:11.2px;line-height:1.34;color:#1e293b;">
      <strong>Reading this table fairly:</strong> Vocabulary size, signers, split protocol and modality differ, so accuracy is not a direct ranking. Silent Bridge's 76.5% (64-sign) and 81.7% (144-sign) are measured on strictly unseen signers.
    </div>
    <div class="two-col">
      <div class="card">
        <div class="sec-h" style="margin-bottom:6px;">Future Work &amp; 5-Axis Scaling (144 → 500–2,000+ Signs)</div>
        <ul class="clean-ul">
          <li><strong>Metric Embeddings + HNSW:</strong> Replace flat softmax with ArcFace/cosine retrieval + phonological heads; linear head scales at &lt;0.4 ms CPU.</li>
          <li><strong>Open-Vocabulary Continuous SLT:</strong> Move beyond 101 closed sentences via BiGRU-CTC prefix-beam search rescored with a Kannada LM.</li>
          <li><strong>Dravidian Languages &amp; Mobile PWA:</strong> Extend SOV stemmer to Telugu, Tamil, Malayalam; offline clinic tablet PWA.</li>
          <li><strong>Wider Multi-Signer Data:</strong> Collect regional Karnataka ISL dialects &amp; varied live-webcam lighting cohorts.</li>
        </ul>
      </div>
      <div class="teal-card">
        <div class="sec-h" style="color:#0b6f79;margin-bottom:6px;">Live Deaf ISL User Study Harness (<code>#study</code> · Reviewer Rev. 2)</div>
        <ul class="clean-ul">
          <li><strong>Pre-Registered Protocol (N = 8–12):</strong> Adult Deaf ISL signers in Bengaluru with an accredited ISL interpreter (consent + anonymized IDs).</li>
          <li><strong>Implemented Live in Web App:</strong> Task 1 — 18 blind avatar clips (4-AFC comprehension, 1–5 clarity, 5 error tags); Task 2 — 5 sentences; Task 3 — counter role-play + 10-item Brooke SUS with JSON/CSV export.</li>
          <li><strong>Academic Integrity:</strong> Objective avatar metrics (367 → 0 arm drops) reported today; zero human scores fabricated prior to real sessions.</li>
        </ul>
      </div>
    </div>`
  )}

  <!-- SLIDE 13: CONCLUSION & CONFERENCE PAPER CONTRIBUTION -->
  ${slideChrome(
    13,
    "Conclusion &amp; Conference Paper Contribution",
    `
    <div class="two-col">
      <div class="concl-stack">
        <div class="concl-row"><div class="concl-lbl">Implemented</div><div class="concl-txt"><p>Bidirectional ISL ↔ Kannada system: 147-D isolated (64→144) &amp; continuous BiGRU-CTC recognition, Kannada SOV + kn-IN speech, 161-clip 3D Analytic IK avatar, custom signs, and live <code>#study</code> harness.</p></div></div>
        <div class="concl-row"><div class="concl-lbl">Evaluation<br/>indicates</div><div class="concl-txt"><p>87.2% held-out / 81.7% unseen-signer accuracy on promoted 144-sign checkpoint (81.5% / 76.5% on 64-sign vs. 54.5% baseline, p = 0.003); 29.2% exact match on 101 closed sentences.</p></div></div>
        <div class="concl-row"><div class="concl-lbl">Practical<br/>findings</div><div class="concl-txt"><p>Real-time CPU feasibility (3.8–15.3 ms/sign, 37 ms fused sentence, 60 fps avatar), 86.7% bandwidth saved via HTTP-Range, and cleaner avatar motion (367 → 0 arm drops, −36% wrist jitter).</p></div></div>
        <div class="concl-row"><div class="concl-lbl amber">Limits</div><div class="concl-txt"><p>Continuous decoding is closed-set (101 sentences); live accuracy depends on lighting/camera; avatar depth is estimated and awaiting N = 8–12 consented Deaf signer sessions via <code>#study</code>.</p></div></div>
      </div>

      <div class="col" style="gap:12px;">
        <div class="teal-card" style="padding:13px 16px;">
          <div class="sec-h" style="margin-bottom:5px;">Revised 6-Page NCDTE Conference Manuscript</div>
          <p style="font-size:11.8px;line-height:1.4;color:#1e293b;">Camera-ready single-column NCDTE template (12pt Times New Roman, 2.5/2.0 cm margins, 5 tables, 4 figures, 15 numbered references) addressing all 3 peer-reviewer revisions.</p>
        </div>

        <table class="ref">
          <thead><tr><th style="width:33%">Deliverable</th><th>Verified Status</th></tr></thead>
          <tbody>
            <tr><td class="b">NCDTE Paper (6p)</td><td>All 3 reviewer revisions addressed; DOI pending proceedings</td></tr>
            <tr><td class="b">CSBS B.E. Report</td><td>79 pages (77p report + 2p iThenticate: 6% AI index)</td></tr>
            <tr><td class="b">Deaf Study (<code>#study</code>)</td><td>Live 3-task harness built &amp; unit-tested; zero fabricated data</td></tr>
          </tbody>
        </table>

        <div class="card" style="padding:13px 16px;flex:1;display:flex;flex-direction:column;justify-content:center;">
          <div class="sec-h" style="margin-bottom:6px;">Core Research Contributions</div>
          <ul class="clean-ul" style="font-size:11.8px;line-height:1.48;">
            <li>Privacy-preserving 147-D pipeline with browser-local ONNX inference</li>
            <li>Unseen-signer evaluation with paired McNemar test (p = 0.003) &amp; promotion gate</li>
            <li>Few-shot custom signs, Kannada SOV layer &amp; cleaned 3D Analytic IK avatar</li>
          </ul>
        </div>

        <div class="thanks-box" style="padding:14px 16px;">
          <h4>Thank You — Questions &amp; Live System Demonstration</h4>
          <p>H S Thanush (1BM23CB066) · Kiran M K (1BM23CB068) · Manoj G U (1BM24CB401) &nbsp;|&nbsp; Guide: Tejaswini K</p>
        </div>
      </div>
    </div>`
  )}

</body>
</html>`;

  const outHtml = path.join(REPORT_DIR, "SILENT_BRIDGE_Presentation_10Slides.html");
  fs.writeFileSync(outHtml, html, "utf-8");
  fs.mkdirSync(DOCS_PAPER_DIR, { recursive: true });
  fs.copyFileSync(outHtml, path.join(DOCS_PAPER_DIR, "SILENT_BRIDGE_Presentation_10Slides.html"));
  console.log(`[generate-ppt] Wrote pure-white 13-slide HTML -> ${outHtml}`);
}

await generatePptxFile();
generateHtmlDeck();
