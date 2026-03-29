# One-Shot Copycat 🤖

> Can AI clone a landing page from a single screenshot? I tested 4 frontier models with the exact same prompt on 2 real sites. The results were surprising.

**Live demo:** https://llm-screenshot-benchmark.vercel.app

---

## The Experiment

Same prompt. Same screenshots. 4 models. One shot. No iteration.

### Prompt Used
```
Convert this full landing page screenshot into a production-ready Next.js + Tailwind CSS component. 
Replicate ALL sections — hero, features, testimonials, footer — with accurate layout, colors, 
typography, and spacing. Output only the complete component code, no explanation.
```

### Pages Tested
- **[linear.app](https://linear.app)** — dark, minimal, product-led SaaS
- **[collateral.com](https://collateral.com)** — financial communications firm, green/gold aesthetic

### Models Tested
| Model | Provider | Version |
|---|---|---|
| Claude | Anthropic | Opus 4.6 |
| Gemini | Google | 3.1 Pro |
| GPT | OpenAI | 5.4 (via Codex) |
| Grok | xAI | 4.20 |

---

## Results

### linear.app

| Model | Visual Fidelity | Layout | Typography | Completeness | Content | **Overall** |
|---|---|---|---|---|---|---|
| **Gemini 3.1 Pro** | 🏆 Best | ✅ Closest | ✅ Close | ⚠️ Truncated | ✅ Accurate | Hero wins, page incomplete |
| **Claude Opus 4.6** | Good | ✅ Full page | ✅ Solid | ✅ Complete | ✅ Accurate | Reinterpreted design |
| **GPT-5.4** | Medium | ❌ Wrong structure | Medium | ✅ Complete | ❌ Hallucinated | Most code, worst accuracy |
| **Grok 4.20** | — | — | — | — | — | ❌ Refused (copyright) |

### collateral.com

| Model | Visual Fidelity | Layout | Typography | Completeness | Content | **Overall** |
|---|---|---|---|---|---|---|
| **Claude Opus 4.6** | 🏆 8/10 | ✅ 8/10 | ✅ 8/10 | ✅ 8/10 | ✅ 8/10 | **Best overall** |
| **Gemini 3.1 Pro** | 7/10 | 7/10 | 7/10 | 7/10 | 7/10 | Solid, slight truncation |
| **GPT-5.4** | 5/10 | 4/10 | 5/10 | 6/10 | 4/10 | Wrong layout, invented content |
| **Grok 4.20** | — | — | — | — | — | ❌ Refused (copyright) |

---

## Key Findings

**1. No model nailed both visual accuracy AND full-page completion.**
Each model has a completely different failure mode.

**2. Gemini looked most like the original above the fold — but stopped halfway.**
Token limits killed the full-page attempt on linear.app. The first ~30% was the closest clone of any model.

**3. Claude finished the page but reinterpreted the design.**
It center-aligned a left-aligned hero, invented UI elements, but completed every section. Best on collateral.com.

**4. GPT built the most code — and hallucinated the most content.**
Invented a pricing section that doesn't exist. Used the real headline as a subheading and wrote a new main headline. Impressive code output, terrible accuracy.

**5. Grok refused on copyright grounds — twice.**
Every attempt to clone a full commercial landing page was declined with a copyright/IP explanation. The only model with this behavior. Interesting ethical guardrail.

---

## Methodology

- Full-page screenshots captured with headless Chrome at 1440×8000px
- Same prompt sent to all models simultaneously
- Single-shot generation — no follow-up prompts or iteration
- Outputs rendered as static HTML with React CDN for browser preview
- Scoring done by vision model (Claude Opus 4.6) comparing original vs. render

---

## Repo Structure

```
/outputs          — Raw .tsx code from each model (unmodified)
/screenshots
  /renders        — Screenshots of each model's rendered output
  original-*.png  — Original page screenshots used as input
README.md
```

---

## Run It Yourself

1. Take a full-page screenshot of any landing page
2. Use this prompt on any model
3. Compare outputs

The prompt is in the repo. The code is in the repo. Fork it, run your own pages.

---

*Built by [@stevemike_3](https://x.com/stevemike_3)*
