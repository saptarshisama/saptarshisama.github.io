// Renders a standalone, crawlable HTML page for one blog post.
const { escapeHtml: e } = require('./md');

function fmtDate(d) {
  const t = new Date(d);
  return isNaN(t) ? '' : t.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

function renderPostPage(post, bodyHtml, baseUrl) {
  const url = `${baseUrl}/blog/${post.filename}`;
  const title = `${post.title} — Saptarshi Samanta`;
  const desc = post.excerpt || '';
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: desc,
    datePublished: post.date,
    author: { '@type': 'Person', name: 'Saptarshi Samanta', url: `${baseUrl}/` },
    mainEntityOfPage: url,
    keywords: (post.tags || []).join(', ')
  };
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(desc).replace(/"/g, '&quot;')}">
<meta name="author" content="Saptarshi Samanta">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:title" content="${e(post.title).replace(/"/g, '&quot;')}">
<meta property="og:description" content="${e(desc).replace(/"/g, '&quot;')}">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="Saptarshi Samanta">
<meta property="article:published_time" content="${e(post.date || '')}">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\u003c')}</script>
<style>
:root{--bg:#fffff8;--ink:#111;--muted:#555;--link:#07c;--rule:#e6e4de}
@media(prefers-color-scheme:dark){:root{--bg:#0e0e0e;--ink:#e6e6e6;--muted:#b3b3b3;--link:#7db0ff;--rule:#242424}}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.65 Charter,Constantia,"Palatino Linotype",Palatino,Georgia,serif;-webkit-font-smoothing:antialiased;overflow-wrap:break-word}
main{max-width:70ch;margin:0 auto;padding:2rem 1.15rem}
a{color:var(--link);text-decoration:none}a:hover{text-decoration:underline}
h1{font-size:clamp(1.65rem,5.5vw,2.2rem);line-height:1.22;margin:1rem 0 .5rem}
h2{font-size:clamp(1.15rem,3.6vw,1.4rem);line-height:1.3;border-bottom:1px solid var(--rule);padding-bottom:.3rem;margin-top:2rem}
h3{font-size:clamp(1.05rem,3.2vw,1.2rem);line-height:1.35}
.meta{color:var(--muted);font-size:.9rem}
.nav-top{display:flex;flex-wrap:wrap;gap:.15rem .5rem;align-items:center}
.nav-top a{padding:.3rem 0;display:inline-block}
.tag{display:inline-block;background:var(--rule);color:var(--muted);padding:.2rem .5rem;border-radius:.2rem;font-size:.8rem;margin:0 .3rem .35rem 0}
code{background:var(--rule);padding:.1em .3em;border-radius:.2em;overflow-wrap:break-word}
pre{background:var(--rule);padding:1rem;overflow-x:auto;-webkit-overflow-scrolling:touch;border-radius:.3rem;font-size:.88rem}pre code{background:none;padding:0;overflow-wrap:normal}
blockquote{border-left:3px solid var(--rule);padding-left:1rem;margin-left:0;color:var(--muted);font-style:italic}
img{max-width:100%;height:auto}
table{display:block;width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;border-collapse:collapse}
@media(max-width:600px){
main{padding:1.35rem 1.15rem 2.5rem}
body{line-height:1.7}
blockquote{padding-left:.85rem}
pre{padding:.8rem;margin-left:-.15rem;margin-right:-.15rem}
}
@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
</style>
</head>
<body>
<main>
<p class="nav-top"><a href="${baseUrl}/#blog">&larr; Blog</a> <span aria-hidden="true">&middot;</span> <a href="${baseUrl}/">Saptarshi Samanta</a></p>
<article>
<h1>${e(post.title)}</h1>
<div class="meta"><time datetime="${e(post.date || '')}">${e(fmtDate(post.date))}</time></div>
${bodyHtml}
<p>${(post.tags || []).map(t => `<span class="tag">${e(t)}</span>`).join('')}</p>
</article>
</main>
</body>
</html>
`;
}

module.exports = { renderPostPage };
