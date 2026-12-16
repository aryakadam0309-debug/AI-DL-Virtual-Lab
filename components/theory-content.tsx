'use client'

import { useMemo } from 'react'
import type { ReactNode } from 'react'

type TheorySection = {
  title: string
  content: string
}

type Props = {
  code: string
  sections: TheorySection[]
}

const calloutPatterns = [
  { label: 'In plain words', style: 'plain' },
  { label: 'Plain language', style: 'plain' },
  { label: 'Common mistake', style: 'warning' },
  { label: 'Tip', style: 'tip' },
  { label: 'Key takeaway', style: 'takeaway' },
]

function InlineText({ text }: { text: string }) {
  // Preserve inline formulas and make common labels easier to scan.
  const pieces = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return (
    <>
      {pieces.map((piece, index) => {
        if (piece.startsWith('**') && piece.endsWith('**')) {
          return <strong key={index} className="font-semibold text-[#29211f]">{piece.slice(2, -2)}</strong>
        }
        if (piece.startsWith('`') && piece.endsWith('`')) {
          return <code key={index} className="rounded bg-[#f7ebe6] px-1.5 py-0.5 font-mono text-[0.92em] text-[#800000]">{piece.slice(1, -1)}</code>
        }
        return <span key={index}>{piece}</span>
      })}
    </>
  )
}

function isEquation(line: string) {
  const trimmed = line.trim()
  if (!trimmed) return false
  return (
    /[=→⇔∑∫√Σ]/.test(trimmed) &&
    trimmed.length < 180 &&
    !/^(For example|This means|where|Note)\b/i.test(trimmed)
  )
}

function isTableRow(line: string) {
  const value = line.trim()
  return value.includes('|') && value.split('|').filter(Boolean).length >= 2
}

function TableBlock({ rows }: { rows: string[] }) {
  const parsed = rows
    .map((row) => row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((cell) => cell.trim()))
    .filter((cells) => cells.length > 1 && !cells.every((cell) => /^:?-{2,}:?$/.test(cell)))
  if (!parsed.length) return null
  const headers = parsed[0]
  const body = parsed.slice(1)
  return (
    <div className="my-4 overflow-x-auto rounded-xl border border-[#eadbd4]">
      <table className="w-full min-w-[420px] border-collapse text-left text-sm">
        <thead className="bg-[#800000] text-white">
          <tr>{headers.map((cell, index) => <th key={index} className="px-4 py-3 font-semibold">{cell}</th>)}</tr>
        </thead>
        <tbody>
          {body.map((row, rowIndex) => (
            <tr key={rowIndex} className={rowIndex % 2 ? 'bg-[#fffaf7]' : 'bg-white'}>
              {headers.map((_, index) => <td key={index} className="border-t border-stone-100 px-4 py-3 align-top leading-6 text-slate-600">{row[index] ?? ''}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ParagraphGroup({ lines }: { lines: string[] }) {
  const paragraphs: ReactNode[] = []
  let tableRows: string[] = []
  let listItems: string[] = []

  const flushTable = () => {
    if (tableRows.length) {
      paragraphs.push(<TableBlock key={`table-${paragraphs.length}`} rows={tableRows} />)
      tableRows = []
    }
  }
  const flushList = () => {
    if (listItems.length) {
      paragraphs.push(
        <ul key={`list-${paragraphs.length}`} className="my-3 grid gap-2">
          {listItems.map((item, index) => <li key={index} className="flex gap-3 text-sm leading-7 text-slate-600"><span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[#a45a4d]" /><span><InlineText text={item.replace(/^[-•*]\s*/, '')} /></span></li>)}
        </ul>
      )
      listItems = []
    }
  }

  lines.forEach((raw) => {
    const line = raw.trim()
    if (!line) {
      flushTable()
      flushList()
      return
    }
    if (isTableRow(line)) {
      flushList()
      tableRows.push(line)
      return
    }
    flushTable()
    if (/^[-•*]\s+/.test(line) || /^\d+[.)]\s+/.test(line)) {
      listItems.push(line.replace(/^\d+[.)]\s+/, ''))
      return
    }
    flushList()
    if (isEquation(line)) {
      paragraphs.push(
        <div key={`eq-${paragraphs.length}`} className="my-3 overflow-x-auto rounded-xl border border-[#eadbd4] bg-[#fffaf7] px-4 py-3">
          <code className="whitespace-pre-wrap font-mono text-sm font-medium leading-7 text-[#800000]">{line}</code>
        </div>
      )
    } else {
      paragraphs.push(<p key={`p-${paragraphs.length}`} className="my-3 text-sm leading-7 text-slate-600"><InlineText text={line} /></p>)
    }
  })
  flushTable()
  flushList()
  return <>{paragraphs}</>
}

function SectionCard({ title, content, index }: { title: string; content: string; index: number }) {
  const chunks = useMemo(() => {
    // Keep the original wording intact while restoring paragraph and list structure.
    return content
      .replace(/\r\n/g, '\n')
      .replace(/[ \t]+\n/g, '\n')
      .split(/\n{1,}/)
  }, [content])

  const lines: string[] = []
  const callouts: { label: string; style: string; text: string }[] = []
  chunks.forEach((chunk) => {
    const line = chunk.trim()
    if (!line) {
      lines.push('')
      return
    }
    const match = calloutPatterns.find((item) => line.toLowerCase().startsWith(item.label.toLowerCase() + ':'))
    if (match) {
      callouts.push({ ...match, text: line.slice(match.label.length + 1).trim() })
    } else {
      lines.push(line)
    }
  })

  return (
    <article className="overflow-hidden rounded-2xl border border-[#eadbd4] bg-white shadow-[0_8px_28px_rgba(75,35,25,.045)]">
      <div className="flex items-start gap-4 border-b border-stone-100 px-5 py-5 sm:px-7">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#f7ebe6] text-sm font-bold text-[#800000]">{String(index + 1).padStart(2, '0')}</span>
        <div className="min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#9a6258]">Theory note</p>
          <h3 className="mt-1 font-serif text-xl font-semibold leading-snug text-[#29211f] sm:text-2xl">{title}</h3>
        </div>
      </div>
      <div className="px-5 py-4 sm:px-7 sm:py-5">
        <ParagraphGroup lines={lines} />
        {callouts.map((item, calloutIndex) => {
          const styles = item.style === 'warning'
            ? 'border-amber-200 bg-amber-50'
            : item.style === 'tip'
              ? 'border-sky-200 bg-sky-50'
              : item.style === 'takeaway'
                ? 'border-[#d9b9ad] bg-[#fff7f2]'
                : 'border-stone-200 bg-[#faf7f2]'
          const labelColor = item.style === 'warning' ? 'text-amber-800' : item.style === 'tip' ? 'text-sky-800' : 'text-[#800000]'
          return (
            <aside key={calloutIndex} className={`my-4 rounded-xl border px-4 py-3 ${styles}`}>
              <p className={`text-[10px] font-bold uppercase tracking-[.14em] ${labelColor}`}>{item.label}</p>
              <p className="mt-1 text-sm leading-7 text-slate-700"><InlineText text={item.text} /></p>
            </aside>
          )
        })}
      </div>
    </article>
  )
}

function MatrixIllustration() {
  return (
    <div className="rounded-2xl border border-[#eadbd4] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#800000]">Visual intuition · MA-1</p>
          <h4 className="mt-1 font-serif text-lg font-semibold text-[#29211f]">A matrix transforms the unit square</h4>
        </div>
        <span className="rounded-full bg-[#f7ebe6] px-3 py-1 text-xs font-semibold text-[#800000]">A = [[2, 1], [0, 1]]</span>
      </div>
      <svg viewBox="0 0 640 250" className="mt-4 w-full" role="img" aria-label="The unit square transforms into a parallelogram under the matrix with columns two zero and one one">
        <defs>
          <pattern id="ma1-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M 24 0 L 0 0 0 24" fill="none" stroke="#eee7e2" strokeWidth="1" /></pattern>
        </defs>
        <rect x="8" y="8" width="280" height="218" rx="12" fill="url(#ma1-grid)" />
        <rect x="352" y="8" width="280" height="218" rx="12" fill="url(#ma1-grid)" />
        <g stroke="#a8a29e" strokeWidth="1.2"><path d="M36 190 H270 M72 210 V28" /><path d="M380 190 H614 M416 210 V28" /></g>
        <g transform="translate(112 166)">
          <path d="M0 0 L72 0 L72 -72 L0 -72 Z" fill="#f7ebe6" stroke="#800000" strokeWidth="2.5" />
          <path d="M0 0 L72 0" stroke="#800000" strokeWidth="3" /><path d="M0 0 L0 -72" stroke="#b85c4e" strokeWidth="3" />
          <text x="38" y="18" fontSize="11" fill="#800000">e₁</text><text x="-20" y="-38" fontSize="11" fill="#9a5147">e₂</text>
        </g>
        <g transform="translate(416 166)">
          <path d="M0 0 L144 0 L216 -72 L72 -72 Z" fill="#f7ebe6" stroke="#800000" strokeWidth="2.5" />
          <path d="M0 0 L144 0" stroke="#800000" strokeWidth="3" /><path d="M0 0 L72 -72" stroke="#b85c4e" strokeWidth="3" />
          <text x="68" y="18" fontSize="11" fill="#800000">Ae₁ = (2, 0)</text><text x="8" y="-43" fontSize="11" fill="#9a5147">Ae₂ = (1, 1)</text>
        </g>
        <text x="148" y="28" textAnchor="middle" fontSize="12" fontWeight="600" fill="#57534e">Before</text>
        <text x="492" y="28" textAnchor="middle" fontSize="12" fontWeight="600" fill="#57534e">After applying A</text>
        <path d="M300 112 H338 M330 104 L338 112 L330 120" fill="none" stroke="#a45a4d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <p className="mt-2 text-xs leading-6 text-slate-500">The two columns of A show where the basis directions land. The square becomes a parallelogram.</p>
    </div>
  )
}

export default function TheoryContent({ code, sections }: Props) {
  if (!sections?.length) {
    return <div className="rounded-2xl border border-dashed border-[#d9c7bf] bg-white p-8 text-center"><p className="font-serif text-xl font-semibold text-[#29211f]">Theory notes are being prepared</p><p className="mt-2 text-sm leading-6 text-slate-500">This experiment does not have theory content attached yet.</p></div>
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-2xl border border-[#eadbd4] bg-gradient-to-br from-[#fffaf7] to-white p-5 sm:p-6">
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.16em] text-[#800000]"><span className="size-2 rounded-full bg-[#800000]" /> Learning notes · {code}</div>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600">Read the concepts in sequence. Equations, lists, tables, and key reminders are separated to make each idea easier to follow.</p>
      </div>
      {code === 'MA-1' && <MatrixIllustration />}
      {sections.map((section, index) => <SectionCard key={`${section.title}-${index}`} {...section} index={index} />)}
    </div>
  )
}
