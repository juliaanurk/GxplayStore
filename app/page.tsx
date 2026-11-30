'use client'

import { useEffect, useState } from 'react'

// TODO: ganti dengan alamat email asli sebelum rilis (domain .example tidak menerima email).
const CONTACT_EMAIL = 'hello@gxstore.example'

type Article = {
  category: string
  title: string
  excerpt: string
  date: string
  image: string
  alt: string
  // Isi dengan rute artikel (mis. '/articles/slug') saat halamannya ada. Tanpa href, kartu bukan link.
  href?: string
}

const articles: Article[] = [
  { category: 'Opinion', title: 'The $200 Tee Is Cheaper Than You Think', excerpt: 'A closer look at cost per wear, quality basics, and why the cheap alternative is not always the better deal.', date: 'SEP 17, 2026', image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Group%201.png-NncmknIEWJRmGelhsGQfMA7L420anY.jpeg', alt: 'Monochrome fashion editorial portrait against a stone wall' },
  { category: 'Culture & Style', title: 'Dirt, Bark, and Indigo', excerpt: 'Independent makers are ditching synthetic pigments for plant-based color — and the results are impossible to ignore.', date: 'SEP 17, 2026', image: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?auto=format&fit=crop&w=1200&q=85', alt: 'Natural indigo dyeing' },
  { category: 'Opinion', title: 'Keep Out: Dressing Like a Closed Door', excerpt: 'Contemporary streetwear is becoming social armor. What happens when belonging stops being the goal?', date: 'SEP 17, 2026', image: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=1200&q=85', alt: 'Dark streetwear clothing' },
  { category: 'Culture & Style', title: 'Off the Map, On Point', excerpt: 'Regional studios are quietly building a new American streetwear language far from the usual fashion capitals.', date: 'SEP 1, 2026', image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=85', alt: 'Clothing rack in a studio' },
  { category: 'Opinion', title: 'The Wait Is the Flex', excerpt: 'The rarest skill in streetwear might be knowing when to pause, evaluate, and walk away from the next drop.', date: 'SEP 1, 2026', image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=85', alt: 'Editorial fashion portrait' },
  { category: 'Culture & Style', title: 'Silent Signal', excerpt: 'The pieces we choose speak before we do. A field note on restraint, symbolism, and quiet confidence.', date: 'AUG 24, 2026', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85', alt: 'Minimal black fashion' },
]

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    // Browser tanpa IntersectionObserver: tampilkan langsung agar konten tidak tersembunyi.
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <main id="top">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Gx'Store home">GX&apos;STORE</a>
        <p className="header-tagline">WEAR THE EDGE. DEFINE THE CULTURE.</p>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
        <nav id="site-nav" className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Main navigation">
          <a href="#articles" onClick={() => setMenuOpen(false)}>Articles</a><a href="#about" onClick={() => setMenuOpen(false)}>About</a>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title"><div className="hero-mark"><span>GX&apos;STORE</span><i aria-hidden="true" /></div><p>Wear the Edge. Define the Culture.</p></section>

      <section id="articles" className="articles-section" aria-labelledby="articles-title">
        <div className="section-heading"><h2 id="articles-title">Latest Articles</h2><span className="article-count">06 stories</span></div>
        <div className="article-grid">
          {articles.map((article, index) => {
            const className = `article-card reveal reveal-delay-${(index % 3) + 1}`
            const card = (
              <article>
                <img src={article.image} alt={article.alt} />
                <div className="article-copy"><p className="article-category">{article.category}</p><h3>{article.title}</h3><p className="article-excerpt">{article.excerpt}</p><time>{article.date}</time></div>
              </article>
            )
            return article.href ? (
              <a className={className} href={article.href} key={article.title}>{card}</a>
            ) : (
              <div className={className} key={article.title}>{card}</div>
            )
          })}
        </div>
      </section>

      <section id="about" className="about-section" aria-labelledby="about-title"><p className="section-kicker reveal">About Gx&apos;Store</p><div className="about-grid"><h2 id="about-title" className="reveal">Wear the edge.<br /><em>Define the culture.</em></h2><div><p>Gx&apos;Store is an independent editorial space for clothes, ideas, and the people shaping what comes next.</p><p>We look beyond the obvious to find the stories, studios, and styles with a point of view. No noise. No gatekeeping. Just culture worth wearing.</p></div></div></section>

      <footer id="contact" className="site-footer"><a className="wordmark" href="#top">GX&apos;STORE</a><p>Stories for people who wear their point of view.</p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></footer>
    </main>
  )
}
