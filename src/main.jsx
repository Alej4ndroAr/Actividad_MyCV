import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { PolarChartsViewer } from './PolarChartsViewer.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PolarChartsViewer/>
  </StrictMode>,
)
