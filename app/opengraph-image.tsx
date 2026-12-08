import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'Drapé — Love the look. Find the outfit.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), 'public/images/inspiration-sample.png'))
  const photoSrc = `data:image/png;base64,${photo.toString('base64')}`

  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', background: '#f8f5f0', color: '#2a2426' }}>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '72px 64px', width: 720 }}>
        <div style={{ display: 'flex', fontSize: 64, fontStyle: 'italic', fontFamily: 'serif' }}>Drapé</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', fontSize: 76, fontFamily: 'serif', lineHeight: 1.05 }}>Love the look.</div>
          <div style={{ display: 'flex', fontSize: 76, fontFamily: 'serif', fontStyle: 'italic', lineHeight: 1.05 }}>
            Find the outfit.
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 26, letterSpacing: 6, color: '#6b6466' }}>STYLE DISCOVERY FOR INDIA</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', width: 480, paddingTop: 40 }}>
        <div
          style={{
            display: 'flex',
            width: 400,
            height: 590,
            padding: 12,
            background: '#fffdfa',
            border: '2px solid #c0c0c0',
            borderTopLeftRadius: 200,
            borderTopRightRadius: 200,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img tags */}
          <img
            src={photoSrc}
            alt=""
            width={376}
            height={566}
            style={{ objectFit: 'cover', borderTopLeftRadius: 188, borderTopRightRadius: 188 }}
          />
        </div>
      </div>
    </div>,
    size,
  )
}
