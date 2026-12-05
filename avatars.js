/* Avatar mix (v1.5): cartoon portraits (DiceBear Notionists / Lorelei, CC0), initials, and a grey placeholder
   for contacts with no name or photo. Real photos can be dropped into avatars/ with the same names. */
window.AVMAP = {
  'Inspiringgg': 'inspiringgg', 'Joory': 'joory', 'Asma 🕊️': 'asma', 'Dana': 'dana', 'Lama': 'lama', 'Reem Alshehri': 'reem',
  'Majed': 'majed', 'Yara': 'yara', 'Khalid Almutairi': 'khalid', 'Noura Alqahtani': 'noura', 'Mona Albalawi': 'mona', 'Fahad Alqahtani': 'fahad',
  'Customer': 'ph', '+966 55 26• ••••': 'ph', 'Omar': 'ph', 'Ziyad': 'ph',
};
window.AVFACE = (name, size = 40) => {
  const k = window.AVMAP[name]; if (!k) return null;
  if (k === 'ph') return { k: 'ph', bg: '#C7C9D1', h: `<i class="avph">${ph('user', Math.round(size * .56), true)}</i>` };
  return { k: 'img', bg: '#EEE', h: `<img class="avim" src="avatars/${k}.svg" alt="">` };
};
