export function localizeStyle(style) {
  for (const layer of style.layers) {
    if (layer.type === 'symbol' && JSON.stringify(layer.layout?.['text-field'] || '').includes('name')) {
      layer.layout['text-field'] = ['coalesce', ['get', 'name:zh'], ['get', 'name:nonlatin'], ['get', 'name'], ['get', 'name:latin'], ['get', 'name:en']];
    }
  }
  return style;
}

export function applyCalmPalette(style) {
  for (const layer of style.layers) {
    const paint = layer.paint || {};
    if (layer.id === 'background') paint['background-color'] = '#f7f7f0';
    if (layer.id === 'water') paint['fill-color'] = '#c9e1e8';
    if (layer.id === 'park') paint['fill-color'] = '#e8eee2';
    if (layer.id === 'landcover_wood') paint['fill-color'] = '#e3ebdc';
    if (layer.id === 'landuse_residential') paint['fill-color'] = '#f0f0e9';
    if (layer.id === 'building') { paint['fill-color'] = '#e6e9e3'; paint['fill-outline-color'] = '#dadfd6'; }
    if (/water.*label/.test(layer.id)) paint['text-color'] = '#688f9a';
    if (layer.id.startsWith('waterway') && layer.type === 'line') paint['line-color'] = '#c9e1e8';
  }
  return style;
}

export async function loadCalmStyle() {
  const response = await fetch('https://tiles.openfreemap.org/styles/positron');
  if (!response.ok) throw new Error('Map style unavailable');
  return applyCalmPalette(localizeStyle(await response.json()));
}
