# Gravity Train Through the Earth

> **If you drilled a frictionless straight tunnel between ANY two cities on Earth and dropped in, how long is the ride?**

Under uniform density, EVERY chord — New York–London or Sydney–Madrid — takes exactly 42.2 minutes! Accounting for Earth’s dense iron core (PREM) trims the drop to 38.2 minutes!

- **Live interactive site:** [https://sanh2o.github.io/gravity-train-through-earth-42min/](https://sanh2o.github.io/gravity-train-through-earth-42min/)
- **Study ID:** Tier 3 `#421` · Bizarre urban, transit & megaproject thought experiments · Parent: `MargaGrid`
- **Coverage:** GLOBAL, CL, NZ, AR

## Practical takeaway

- Even a tiny 500 km chord tunnel would hit ~2,800 km/h with zero onboard fuel — illustrating why vacuum maglev (Hyperloop) chases frictionless freefall economics.
- Always remember to check uniform-density assumptions: Earth's iron core shaves 4 full minutes off the textbook classic!

## Reproduce locally

```bash
python3 scripts/build_data.py
node --test tests/model.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

Generated numbers and commentary are written deterministically to [`results/RESULTS.md`](results/RESULTS.md) and [`results/results.csv`](results/results.csv). Zero LLM calls run in this pipeline.

## What this calculation cannot say

- Ignores air drag, Earth's rotation (Coriolis sideways force), magma temperatures, and structural crushing pressure.

## License

MIT License — see [`LICENSE`](LICENSE).
