import { ReactFlowProvider } from '@xyflow/react'
import { ToCDiagram } from './components/ToCDiagram'
import '@xyflow/react/dist/style.css'

export default function App() {
  return (
    <ReactFlowProvider>
      <ToCDiagram />
    </ReactFlowProvider>
  )
}
