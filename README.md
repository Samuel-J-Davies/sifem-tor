# SIFEM Theory of Results

Interactive diagram visualising how SIFEM's investments connect to development outcomes.

Built with [React Flow](https://reactflow.dev) and [Vite](https://vitejs.dev).

## Development

```bash
npm install
npm run dev
```

## Deployment

Connect this repo to [Vercel](https://vercel.com) for automatic deployments on every push.

## Updating content

All diagram content lives in `src/tocData.js`. Edit node labels, descriptions, metrics, SDG tags, and assumptions there — no other files need to change.

## Structure

```
src/
  tocData.js              ← All ToR content lives here
  utils/layout.js         ← Dagre auto-layout utility
  components/
    ToCDiagram.jsx        ← Main diagram component
    ToCNode.jsx           ← Custom node renderer
    SidePanel.jsx         ← Click-to-expand detail panel
```
