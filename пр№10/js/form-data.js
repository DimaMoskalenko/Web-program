function collapseSpaces(val) {
  return String(val ?? '').trim().replace(/\s+/g, ' ');
}

export function formDataToItem(formData, existingId = null) {
  const platforms = formData.getAll('platforms').map(String);
  const playtimeRaw = String(formData.get('playtimeHours') ?? '').trim();
  const codeRaw = collapseSpaces(formData.get('code') ?? '');

  return {
    id: existingId || String(formData.get('id') || crypto.randomUUID()),
    title: collapseSpaces(formData.get('title')),
    category: String(formData.get('category') || 'RPG'),
    platform: platforms.join(' / '),
    platforms,
    code: codeRaw || null,
    releaseYear: Number(formData.get('releaseYear')),
    price: Number(formData.get('price')),
    playtimeHours: playtimeRaw === '' ? null : Number(playtimeRaw),
    addedAt: String(formData.get('addedAt') || ''),
    inStock: formData.has('inStock'),
    image: './images/game-1.jpg',
    imageAlt: `Обкладинка гри ${collapseSpaces(formData.get('title'))}`,
    shortSummary: collapseSpaces(formData.get('shortSummary') || formData.get('description')).slice(0, 120),
    description: collapseSpaces(formData.get('description')),
    requirements: []
  };
}

export function fillForm(form, item) {
  const entries = {
    id: item.id,
    title: item.title,
    category: item.category,
    code: item.code ?? '',
    releaseYear: item.releaseYear ?? 2026,
    price: item.price,
    playtimeHours: item.playtimeHours ?? '',
    addedAt: item.addedAt,
    shortSummary: item.shortSummary ?? '',
    description: item.description
  };

  for (const [name, value] of Object.entries(entries)) {
    const field = form.elements.namedItem(name);
    if (!field) continue;
    if (field instanceof RadioNodeList) {
      field.value = String(value);
    } else {
      field.value = String(value);
    }
  }

  const inStockEl = form.elements.namedItem('inStock');
  if (inStockEl && 'checked' in inStockEl) inStockEl.checked = Boolean(item.inStock);

  const selectedPlatforms = new Set(item.platforms ?? String(item.platform ?? '').split('/').map((s) => s.trim()));
  for (const cb of form.querySelectorAll('input[type="checkbox"][name="platforms"]')) {
    cb.checked = selectedPlatforms.has(cb.value);
  }
}
