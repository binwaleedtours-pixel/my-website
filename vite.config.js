import fs from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { finalPrice } from './src/config/discount.js'
import { faqs, packages, tour } from './src/data/newYearTour.js'

// WhatsApp, Facebook and some search engines do not run React. At build time this
// saves a copy of the same app shell for the New Year route with its own title,
// description, share image and structured data. There is no second page to maintain.
function newYearMeta() {
  const site = 'https://www.binwaleedtours.com'
  const url = site + tour.path
  const image = `${site}/new-year-2027/og.jpg`
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristTrip',
        name: 'New Year Special 2027: Swat Kalam Tour',
        description: tour.seoDescription,
        image,
        url,
        provider: { '@type': 'TravelAgency', name: 'Bin Waleed Tours', url: `${site}/`, telephone: `+${tour.whatsapp}`, address: tour.address },
        offers: packages.map((p) => ({ '@type': 'Offer', name: p.name, price: finalPrice(p.price), priceCurrency: 'PKR', url })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  }
  const head = `<title>${tour.seoTitle}</title>
    <meta name="description" content="${tour.seoDescription}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Bin Waleed Tours" />
    <meta property="og:title" content="${tour.seoTitle}" />
    <meta property="og:description" content="${tour.seoDescription}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`

  let outDir
  return {
    name: 'new-year-meta',
    apply: 'build',
    configResolved(config) { outDir = path.resolve(config.root, config.build.outDir) },
    closeBundle() {
      const html = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8')
      const title = /<title>[^<]*<\/title>/
      if (!title.test(html)) throw new Error('index.html has no <title> to replace')
      const dir = path.join(outDir, tour.path)
      fs.mkdirSync(dir, { recursive: true })
      fs.writeFileSync(path.join(dir, 'index.html'), html.replace(title, () => head))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), newYearMeta()],
})
