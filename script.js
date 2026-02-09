// HERO
fetch('/content/hero.md')
  .then(r => r.text())
  .then(t => {
    const y = t.split('---')[1]
    document.getElementById('hero-title').innerHTML =
      y.match(/title:\s"(.*)"/)[1]
    document.getElementById('hero-desc').innerText =
      y.match(/desc:\s"(.*)"/)[1]
    document.getElementById('hero-image').src =
      y.match(/image:\s"(.*)"/)[1]
  })

// STATS
fetch('/content/stats.md')
  .then(r => r.text())
  .then(t => {
    const y = t.split('---')[1]
    document.getElementById('steel').innerText =
      y.match(/steel:\s"(.*)"/)[1]
    document.getElementById('partner').innerText =
      y.match(/partner:\s"(.*)"/)[1]
  })

// KATALOG
fetch('/content/katalog.json')
  .then(r => r.json())
  .then(d => {
    document.getElementById('katalog').innerHTML =
      d.items.map((i, x) => `
        <div class="bg-white p-8 shadow-lg hover:bg-slate-900 hover:text-white transition">
          <span class="text-4xl heading-font text-orange-600">${String(x+1).padStart(2,'0')}</span>
          <h3 class="text-2xl font-black mt-4 mb-4 uppercase">${i.title}</h3>
          <ul class="text-sm space-y-2 mb-6">
            ${i.points.map(p => `<li>✔ ${p}</li>`).join('')}
          </ul>
          <img src="${i.image}" class="w-full h-40 object-cover rounded">
        </div>
      `).join('')
  })
