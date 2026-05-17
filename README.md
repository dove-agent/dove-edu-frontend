# dove-edu-frontend

React + Vite single-page application for **Dove**, a dual-audience autonomous evaluator agent for education. Deployed to Vercel; speaks REST + WebSocket to the [dove-edu-backend](https://github.com/dove-agent/dove-edu-backend) Chalice API on AWS Lambda. Both repos sit under the [dove-agent](https://github.com/dove-agent) organisation; the org-level profile + brand spec + per-vertical proposals live in the [.github](https://github.com/dove-agent/.github) repo there.

Architecture and use cases are described in the IJAIED paper *"Dove: An Auditable Autonomous AI Agent for Professors and Students"* (working title — see the companion [paper repository](https://github.com/jhcontext/jhcontext-papers)).

## Status

**Early scaffold.** The directory layout and page skeletons are in place; the components and lib helpers are stubs marked with `TODO`. Most of the visual logic is ported from the production-hardened patterns in `jhcontext-landing` (chat WSS, form submission, Turnstile) and adapted for role-aware dual-audience UX.

## Layout

```
dove-edu-frontend/
  index.html               # Vite entry
  index.tsx                # React Router boot
  vite.config.ts
  tsconfig.json
  vercel.json              # SPA rewrites + /api/* → Chalice
  push.sh                  # one-command Vercel deploy
  package.json
  pages/
    index.tsx              # landing — introduces Dove + signup CTAs
    login.tsx              # API-key entry + role discrimination
    professor_dashboard.tsx  # rubric list, class roster, pending reviews
    student_dashboard.tsx    # active rubrics, past evaluations, query-provenance entry
    dove_chat.tsx          # primary conversational surface (both audiences, role-aware)
    pipeline.tsx           # live envelope-flow visualisation (react-flow)
    result.tsx             # per-evaluation result + structural-verifier outputs
    account.tsx            # rotate key, delete account
  components/
    Navbar.tsx
    Footer.tsx
    EnvelopeNode.tsx       # custom react-flow node
    ValidatorBadge.tsx
    ApiKeyInput.tsx        # provider auto-detect (sk-ant-* / sk-* / AIza*)
    RubricEditor.tsx       # per-typology rubric editor
  lib/
    api.ts                 # REST client (typed)
    wss.ts                 # WSS client with auto-reconnect
    pipelineModel.ts       # envelope-stream → react-flow nodes/edges transform
  styles/
    tailwind.css
  public/
```

## Quick start

```bash
npm install
npm run dev    # http://localhost:5173

# Build for production
npm run build  # outputs to dist/

# Deploy to Vercel
./push.sh
```

Set `VITE_API_BASE` to the Chalice REST URL and `VITE_WSS_URL` to the WebSocket URL before building.

## License

Apache-2.0 — see [LICENSE](LICENSE).
