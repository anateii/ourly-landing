import react from '@vitejs/plugin-react'
import { execFileSync } from 'node:child_process'
import { defineConfig } from 'vite'

// "Last updated" for each legal page = the date its file was last committed.
// A file with uncommitted edits (or not in git yet) shows today's date, so the
// local dev server previews what the date will be once you commit.
const LEGAL_FILES = {
  privacy: 'src/legal/PrivacyPolicy.tsx',
  terms: 'src/legal/TermsAndConditions.tsx',
  cookies: 'src/legal/Cookies.tsx',
}

function git(...args: string[]) {
  try {
    return execFileSync('git', args, { encoding: 'utf8' }).trim()
  } catch {
    return ''
  }
}

function lastUpdated(file: string) {
  const dirty = git('status', '--porcelain', '--', file) !== ''
  const committed = dirty ? '' : git('log', '-1', '--format=%cs', '--', file) // YYYY-MM-DD
  return committed || new Date().toISOString().slice(0, 10)
}

const legalDates = Object.fromEntries(
  Object.entries(LEGAL_FILES).map(([page, file]) => [page, lastUpdated(file)]),
)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    __LEGAL_DATES__: JSON.stringify(legalDates),
  },
})
