import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/index.css'
import '@/styles/print.css'
import { setDocumentTitleKey } from '@/i18n'
import { Resume } from '@/components/resume/Resume'

setDocumentTitleKey('resume.title')

const root = document.getElementById('root')
if (!root) throw new Error('#root not found')

createRoot(root).render(
  <StrictMode>
    <Resume />
  </StrictMode>,
)
