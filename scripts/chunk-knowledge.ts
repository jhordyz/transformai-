import * as fs from 'fs'
import * as path from 'path'

const TEXT_DIR = 'C:\\Users\\shari\\AppData\\Local\\Temp\\opencode'
const OUTPUT_DIR = path.join(process.cwd(), 'data', 'chunks')

type Framework = 'pmbok' | 'safe' | 'scrum' | 'itil' | 'cobit' | 'togaf'

interface Chunk {
  framework: Framework
  title: string
  content: string
  source: string
}

const FILE_MAP: { file: string; framework: Framework; title: string }[] = [
  { file: 'PMBOK_8va_Articulo.txt', framework: 'pmbok', title: 'PMBOK 8va Edición' },
  { file: 'PMBOK_7Ed.txt', framework: 'pmbok', title: 'PMBOK 7ma Edición' },
  { file: 'PMBOK_6Ed_SPA.txt', framework: 'pmbok', title: 'PMBOK 6ta Edición' },
  { file: 'SAFe_6.0_Big_Picture.txt', framework: 'safe', title: 'SAFe 6.0 Big Picture' },
  { file: 'SAFE_6.0_RTE.txt', framework: 'safe', title: 'SAFe 6.0 RTE' },
  { file: 'SAFE_LPM_5.1.txt', framework: 'safe', title: 'SAFe LPM 5.1' },
  { file: 'Principios_SAFe.txt', framework: 'safe', title: 'Principios SAFe' },
  { file: 'scrum_guide_text.txt', framework: 'scrum', title: 'Scrum Guide 2020' },
  { file: 'COBIT_2019_Introduction.pdf', framework: 'cobit', title: 'COBIT 2019 Introducción' },
  { file: 'TOGAF_10_Official_Intro.pdf', framework: 'togaf', title: 'TOGAF 10 Introducción' },
  { file: 'TOGAF_10_Pocket_Guide.pdf', framework: 'togaf', title: 'TOGAF 10 Pocket Guide' },
]

function chunkText(fullText: string): string[] {
  const paragraphs = fullText
    .split(/\n\s*\n/)
    .map(p => p.trim())
    .filter(p => p.length > 50)

  const chunks: string[] = []
  let current = ''

  for (const p of paragraphs) {
    if ((current + p).length > 1500 && current.length > 200) {
      chunks.push(current)
      current = p
    } else {
      current += (current ? '\n\n' : '') + p
    }
  }
  if (current) chunks.push(current)

  return chunks
}

async function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true })

  const allChunks: Chunk[] = []

  for (const entry of FILE_MAP) {
    const filePath = path.join(TEXT_DIR, entry.file)
    if (!fs.existsSync(filePath)) {
      console.log(`⚠ Skipping ${entry.file} — not found`)
      continue
    }

    const text = fs.readFileSync(filePath, 'utf-8')
    const paragraphChunks = chunkText(text)

    const fileChunks: Chunk[] = paragraphChunks.map((content, i) => ({
      framework: entry.framework,
      title: `${entry.title} — Parte ${i + 1}`,
      content,
      source: entry.file,
    }))

    allChunks.push(...fileChunks)
    console.log(`✓ ${entry.file}: ${fileChunks.length} chunks`)
  }

  const outputPath = path.join(OUTPUT_DIR, 'knowledge-chunks.json')
  fs.writeFileSync(outputPath, JSON.stringify(allChunks, null, 2))
  console.log(`\n✓ Total: ${allChunks.length} chunks → ${outputPath}`)
}

main().catch(console.error)
