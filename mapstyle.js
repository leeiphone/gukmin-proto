// OpenFreeMap 'positron'(API 키 불필요) 위에 앱 색상(00_Design Foundation)과 한글 지명을 덧입힌 지도 스타일
const MAP_COLORS = {
  background: '#EEF3FF', park: '#D9F1E4', landcover_wood: '#D9F1E4', water: '#BFD5FF', waterway: '#BFD5FF',
  landuse_residential: '#E7EDFB', building: '#DDE6F8', road_area_pier: '#EEF3FF', road_pier: '#EEF3FF',
  highway_path: '#F7F9FF', highway_minor: '#FFFFFF', highway_major_casing: '#CDD9F3', highway_major_inner: '#FFFFFF',
  highway_major_subtle: '#FFFFFF', highway_motorway_casing: '#BCCBEC', highway_motorway_inner: '#FFFFFF', highway_motorway_subtle: '#FFFFFF',
  highway_motorway_bridge_casing: '#BCCBEC', highway_motorway_bridge_inner: '#FFFFFF',
  railway: '#C3CFEA', railway_transit: '#C3CFEA', railway_service: '#C3CFEA',
};
async function appMapStyle() {
  const st = await (await fetch('https://tiles.openfreemap.org/styles/positron')).json();
  const ko = ['coalesce', ['get', 'name:ko'], ['get', 'name'], ['get', 'name_en']];
  for (const l of st.layers) {
    const c = MAP_COLORS[l.id];
    if (c) { const k = { background: 'background-color', fill: 'fill-color', line: 'line-color' }[l.type]; if (k) l.paint[k] = c; }
    if (l.id === 'building') l.paint['fill-outline-color'] = '#CBD7F0';
    if (l.type === 'symbol' && l.layout && l.layout['text-field'] && !/shield/.test(l.id)) {
      l.layout['text-field'] = ko;
      l.paint['text-color'] = /^label_/.test(l.id) ? '#00183D' : '#526491';
      l.paint['text-halo-color'] = '#FAFDFF';
    }
  }
  return st;
}
