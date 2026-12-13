// Generated from the public repositories at a pinned commit. Excerpts are copied exactly, apart from indentation.
export type Evidence = {
  id: string;
  project: string;
  claim: string;
  proof: { kind: "code" | "result"; repo: string; path: string; from: number; to: number; commit: string; href: string; code: string; note?: string };
};

export const evidence: Evidence[] = [
  {
    "id": "fleet-fraud",
    "project": "fleet-credit-tracker",
    "claim": "A fill that is physically impossible is flagged on its own. A merely suspicious one needs a second signal.",
    "proof": {
      "kind": "code",
      "repo": "shlok7120/fleet-credit-tracker",
      "path": "ml-service/main.py",
      "from": 199,
      "to": 212,
      "commit": "295898c",
      "href": "https://github.com/shlok7120/fleet-credit-tracker/blob/295898cd4d8d7c7363588fda70c711fd217ab69c/ml-service/main.py#L199-L212",
      "code": "# --- Verdict ---------------------------------------------------------\n# A hard breach is decisive. A single soft signal is not: it needs either\n# a second soft signal or the model agreeing that the fill looks odd.\nif hard:\n    is_flagged = True\n    score = max(score, 0.95)\nelif len(soft) >= 2 or (soft and ml_anomaly):\n    is_flagged = True\n    score = max(score, 0.75)\nelif ml_anomaly:\n    is_flagged = True\n    score = max(score, 0.60)\nelse:\n    is_flagged = False"
    }
  },
  {
    "id": "fleet-down",
    "project": "fleet-credit-tracker",
    "claim": "If the Python service goes down, fuelling carries on.",
    "proof": {
      "kind": "code",
      "repo": "shlok7120/fleet-credit-tracker",
      "path": "backend/src/utils/mlClient.js",
      "from": 36,
      "to": 49,
      "commit": "295898c",
      "href": "https://github.com/shlok7120/fleet-credit-tracker/blob/295898cd4d8d7c7363588fda70c711fd217ab69c/backend/src/utils/mlClient.js#L36-L49",
      "code": "export const scoreTransaction = async (features) => {\n  try {\n    const { data } = await ml.post('/predict/fraud', features);\n    return {\n      is_flagged: Boolean(data.is_flagged),\n      fraud_score: data.fraud_score ?? null,\n      reason: data.reason || null,\n      ml_available: true,\n    };\n  } catch (err) {\n    console.warn('[ml] fraud scoring unavailable:', err.message);\n    return { is_flagged: false, fraud_score: null, reason: null, ml_available: false };\n  }\n};"
    }
  },
  {
    "id": "fleet-credit",
    "project": "fleet-credit-tracker",
    "claim": "A fill that costs more than the client's remaining credit is refused.",
    "proof": {
      "kind": "code",
      "repo": "shlok7120/fleet-credit-tracker",
      "path": "backend/src/controllers/transactionController.js",
      "from": 82,
      "to": 93,
      "commit": "295898c",
      "href": "https://github.com/shlok7120/fleet-credit-tracker/blob/295898cd4d8d7c7363588fda70c711fd217ab69c/backend/src/controllers/transactionController.js#L82-L93",
      "code": "const total_cost = lineTotal(litres, price);\nconst available = Number(vehicle.credit_limit) - Number(vehicle.current_balance);\n\n// --- 2. Hard business rule: never dispense beyond the credit limit ---\nif (total_cost > available) {\n  return res.status(402).json({\n    error: 'Credit limit exceeded.',\n    detail: `${vehicle.company_name} has only ₹${available.toFixed(2)} of credit left, but this fill costs ₹${total_cost.toFixed(2)}.`,\n    available_credit: available,\n    attempted_cost: total_cost,\n  });\n}"
    }
  },
  {
    "id": "fleet-money",
    "project": "fleet-credit-tracker",
    "claim": "Money is multiplied in integer paise, so floating point can't shift a total by a paisa.",
    "proof": {
      "kind": "code",
      "repo": "shlok7120/fleet-credit-tracker",
      "path": "backend/src/utils/money.js",
      "from": 32,
      "to": 36,
      "commit": "295898c",
      "href": "https://github.com/shlok7120/fleet-credit-tracker/blob/295898cd4d8d7c7363588fda70c711fd217ab69c/backend/src/utils/money.js#L32-L36",
      "code": ""
    }
  },
  {
    "id": "fleet-cron",
    "project": "fleet-credit-tracker",
    "claim": "A missing secret closes the billing endpoint. It used to leave it open.",
    "proof": {
      "kind": "code",
      "repo": "shlok7120/fleet-credit-tracker",
      "path": "backend/src/controllers/billingController.js",
      "from": 420,
      "to": 439,
      "commit": "295898c",
      "href": "https://github.com/shlok7120/fleet-credit-tracker/blob/295898cd4d8d7c7363588fda70c711fd217ab69c/backend/src/controllers/billingController.js#L420-L439",
      "code": "// Fail CLOSED. An earlier version skipped the check whenever CRON_SECRET was\n// unset, which meant a missing or misspelled variable in production silently\n// published an endpoint that emails every client. A security control whose\n// absence disables the control is not a control.\n//\n// Deployed and unconfigured  -> refuse outright (503)\n// Deployed and configured    -> require the bearer token\n// Local development          -> open, so the run can be exercised by hand\nconst secret = process.env.CRON_SECRET;\nconst deployed = Boolean(process.env.VERCEL) || process.env.NODE_ENV === 'production';\n\nif (deployed) {\n  if (!secret) {\n    return res.status(503).json({\n      error: 'Scheduled billing is not configured. Set CRON_SECRET on this project and redeploy.',\n    });\n  }\n  const supplied = (req.headers.authorization || '').replace(/^Bearer /, '');\n  if (supplied !== secret) return res.status(401).json({ error: 'Unauthorized.' });\n}"
    }
  },
  {
    "id": "fleet-fp",
    "project": "fleet-credit-tracker",
    "claim": "Retraining on the ledger's history took the false-positive rate from 15.8% to 3.1%.",
    "proof": {
      "kind": "result",
      "repo": "shlok7120/fleet-credit-tracker",
      "path": "README.md",
      "from": 165,
      "to": 168,
      "commit": "295898c",
      "href": "https://github.com/shlok7120/fleet-credit-tracker/blob/295898cd4d8d7c7363588fda70c711fd217ab69c/README.md#L165-L168",
      "code": "The model is trained on **real transaction history**, not synthetic data.\nSynthetic data is only the cold-start bootstrap for a brand-new install.\nTraining on synthetic patterns and scoring real traffic produced a 15.8%\nfalse-positive rate; retraining on the pump's actual history dropped it to 3.1%.",
      "note": "Measured by me on the project's own data. It isn't an independent field result."
    }
  },
  {
    "id": "weave-solvers",
    "project": "timeweave",
    "claim": "Seven search techniques run behind one interface, so the comparison is fair.",
    "proof": {
      "kind": "code",
      "repo": "shlok7120/Timeweave",
      "path": "timeweave/solvers.py",
      "from": 621,
      "to": 634,
      "commit": "cd6d769",
      "href": "https://github.com/shlok7120/Timeweave/blob/cd6d769145aed1acc056bcc41d54ad87bd50f4ca/timeweave/solvers.py#L621-L634",
      "code": "def all_solvers(seed: int = 0) -> List[Solver]:\n    return [\n        BacktrackingSolver(seed=seed, label=\"1. Naive backtracking\"),\n        BacktrackingSolver(ordering=\"mrv\", value_order=\"lcv\", seed=seed,\n                           label=\"2. BT + MRV / Degree / LCV\"),\n        BacktrackingSolver(ordering=\"mrv\", inference=\"fc\", seed=seed,\n                           label=\"3. BT + forward checking\"),\n        BacktrackingSolver(ordering=\"mrv\", inference=\"mac\", seed=seed,\n                           label=\"4. BT + AC-3 (MAC)\"),\n        BacktrackingSolver(ordering=\"mrv\", backjump=True, seed=seed,\n                           label=\"5. BT + conflict-directed backjumping\"),\n        MinConflictsSolver(seed=seed),\n        GeneticSolver(seed=seed),\n    ]"
    }
  },
  {
    "id": "weave-results",
    "project": "timeweave",
    "claim": "Forward checking solved 50 of 50 benchmark runs. Naive backtracking solved 29.",
    "proof": {
      "kind": "result",
      "repo": "shlok7120/Timeweave",
      "path": "docs/REPORT.md",
      "from": 349,
      "to": 357,
      "commit": "cd6d769",
      "href": "https://github.com/shlok7120/Timeweave/blob/cd6d769145aed1acc056bcc41d54ad87bd50f4ca/docs/REPORT.md#L349-L357",
      "code": "| Technique | Solved | Mean nodes | Mean checks | Mean time (s) | Mean penalty |\n|---|---|---|---|---|---|\n| 1. Naive backtracking | 29/50 | 106,628 | 1,194,810 | 0.366 | 85.6 |\n| 2. BT + MRV / Degree / LCV | 49/50 | 2,026 | 65,905 | 0.237 | 104.2 |\n| 3. BT + forward checking | 50/50 | 60 | 125,639 | 0.053 | 104.4 |\n| 4. BT + AC-3 (MAC) | 50/50 | 189 | 616,454 | 0.288 | 105.4 |\n| 5. BT + conflict-directed backjumping | 50/50 | 191 | 5,474 | 0.011 | 104.0 |\n| Min-conflicts local search | 50/50 | 47 | 489,536 | 0.115 | 104.7 |\n| Genetic algorithm | 31/50 | 82 | 6,622,890 | 2.160 | 62.7 |"
    }
  },
  {
    "id": "weave-explain",
    "project": "timeweave",
    "claim": "When no timetable can exist, it finds which constraints conflict.",
    "proof": {
      "kind": "code",
      "repo": "shlok7120/Timeweave",
      "path": "timeweave/explain.py",
      "from": 220,
      "to": 243,
      "commit": "cd6d769",
      "href": "https://github.com/shlok7120/Timeweave/blob/cd6d769145aed1acc056bcc41d54ad87bd50f4ca/timeweave/explain.py#L220-L243",
      "code": "def quickxplain(inst: Instance, seconds: float = 3.0) -> Explanation:\n    \"\"\"Junker's QuickXplain over the relaxable constraints of an instance.\"\"\"\n    counting = necessary_conditions(inst)\n    tags = relaxable_constraints(inst)\n    oracle = FeasibilityOracle(inst, seconds=seconds)\n\n    ok, _ = oracle.solvable(tags, tags)\n    if ok:\n        return Explanation(True, counting, [], [], oracle.calls, oracle.timeouts)\n\n    # Is it infeasible even with everything relaxed?  Then no relaxation helps.\n    ok_empty, _ = oracle.solvable([], tags)\n    if not ok_empty:\n        readable = [str(d) for d in counting] or \\\n            [\"the structural load alone cannot fit into the week\"]\n        return Explanation(False, counting, [], readable,\n                           oracle.calls, oracle.timeouts)\n\n    conflict = _qx(oracle, tags, background=[], delta=[], candidates=list(tags))\n    conflict, verified = _shrink(oracle, tags, conflict)\n    return Explanation(False, counting, conflict,\n                       [describe(t, inst) for t in conflict],\n                       oracle.calls, oracle.timeouts,\n                       proven_minimal=verified and oracle.timeouts == 0)"
    }
  },
  {
    "id": "sat-fallback",
    "project": "satquery-ai",
    "claim": "When the trained model can't be trusted on an input, it falls back and records why.",
    "proof": {
      "kind": "code",
      "repo": "harshkulkarni2234/SatQuery-Ai_SIH",
      "path": "backend/app/services/change_specialists.py",
      "from": 265,
      "to": 289,
      "commit": "96e2562",
      "href": "https://github.com/harshkulkarni2234/SatQuery-Ai_SIH/blob/96e2562e13e8641787be5b1e37bec4ef284499c3/backend/app/services/change_specialists.py#L265-L289",
      "code": "reason = skip_reason(image_path_before, image_path_after, metadata_before, metadata_after)\nif reason:\n    return fallback(reason)\n\ndata = call_worker(image_path_before, image_path_after)\nif data is None:\n    return fallback(\"the learned change worker did not return a usable response\")\n\nmask = decode_mask(data[\"mask_png_base64\"])\nif mask is None:\n    return fallback(\"the learned change worker returned an invalid mask\")\n\ntotal_pixels = int(mask.size)\nchanged_pixels = int(mask.sum())\nchange_percentage = round(changed_pixels / total_pixels * 100, 2)\n\n# Same guard the deterministic method applies: a real change in one\n# footprint never flips nearly the whole frame — that means the two images\n# do not actually show the same place.\nmax_pct = change_detection._NON_CORRESPONDENCE_MAX_FRAME_FRACTION * 100\nif change_percentage > max_pct:\n    return fallback(\n        f\"the model marked {change_percentage}% of the frame as changed, which indicates \"\n        \"the two images do not show the same area\"\n    )",
      "note": "From the team repository. Six of us built this, so not every line is mine."
    }
  },
  {
    "id": "sat-compat",
    "project": "satquery-ai",
    "claim": "Before-and-after images are checked for compatibility, and a failed check says why.",
    "proof": {
      "kind": "code",
      "repo": "harshkulkarni2234/SatQuery-Ai_SIH",
      "path": "backend/app/services/compatibility.py",
      "from": 127,
      "to": 144,
      "commit": "96e2562",
      "href": "https://github.com/harshkulkarni2234/SatQuery-Ai_SIH/blob/96e2562e13e8641787be5b1e37bec4ef284499c3/backend/app/services/compatibility.py#L127-L144",
      "code": "def check_temporal_pair(img_a: dict, img_b: dict) -> CompatibilityReport:\n    \"\"\"Compatibility for a same-modality before/after (CHANGE_DETECTION) pair.\"\"\"\n    checks: list[CompatibilityCheck] = []\n    ok = True\n\n    modality_a, modality_b = img_a.get(\"modality\"), img_b.get(\"modality\")\n    if modality_a == modality_b:\n        checks.append(CompatibilityCheck(name=\"modality_match\", status=\"PASS\", detail=f\"Both images are {modality_a}\"))\n    else:\n        checks.append(\n            CompatibilityCheck(\n                name=\"modality_match\",\n                status=\"FAIL\",\n                detail=f\"Images have different modalities ({modality_a} vs {modality_b}); \"\n                \"use cross-modal analysis instead of change detection\",\n            )\n        )\n        ok = False",
      "note": "From the team repository. Six of us built this, so not every line is mine."
    }
  },
  {
    "id": "tether-relay",
    "project": "tether",
    "claim": "The server only passes connection messages between the two browsers. The files travel directly between the browsers.",
    "proof": {
      "kind": "code",
      "repo": "shlok7120/tether",
      "path": "server/src/index.ts",
      "from": 62,
      "to": 69,
      "commit": "24dbe58",
      "href": "https://github.com/shlok7120/tether/blob/24dbe58034ae51a8142d2a8c6e3ed718dcfb1ba5/server/src/index.ts#L62-L69",
      "code": "case \"signal\": {\n  if (!currentRoom) return;\n  const room = RoomManager.getRoom(currentRoom);\n  if (room) {\n    room.broadcast({ t: \"signal\", data: msg.data }, ws);\n  }\n  break;\n}"
    }
  }
];
