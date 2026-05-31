import { Resvg } from '@resvg/resvg-js'
import { readFileSync, writeFileSync } from 'fs'

const svg = readFileSync('./public/favicon.svg', 'utf8')

for (const size of [192, 512]) {
  const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: size } })
  const png = resvg.render().asPng()
  writeFileSync(`./public/icon-${size}.png`, png)
  console.log(`✓ icon-${size}.png`)
}

// apple-touch-icon is 180x180
const resvg180 = new Resvg(svg, { fitTo: { mode: 'width', value: 180 } })
writeFileSync('./public/apple-touch-icon.png', resvg180.render().asPng())
console.log('✓ apple-touch-icon.png')
