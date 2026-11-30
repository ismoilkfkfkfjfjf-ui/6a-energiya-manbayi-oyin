(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.MINIGAMES_DATA = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const SORT_ITEMS = [
    { id: 's1', icon: '☀️', label: 'Quyosh nuri', category: 'renewable', hint: 'Doimiy tugamaydigan manba' },
    { id: 's2', icon: '🪨', label: 'Toshko\'mir', category: 'nonrenewable', hint: 'Millionlab yilda hosil bo\'lgan qattiq yoqilg\'i' },
    { id: 's3', icon: '💨', label: 'Shamol oqimi', category: 'renewable', hint: 'Tabiatda doim qayta hosil bo\'ladi' },
    { id: 's4', icon: '🛢️', label: 'Neft', category: 'nonrenewable', hint: 'Cheklangan suyuq qazilma boylik' },
    { id: 's5', icon: '💧', label: 'Daryo suvi (GES)', category: 'renewable', hint: 'Suv aylanishi tufayli tiklanadi' },
    { id: 's6', icon: '🔥', label: 'Tabiiy gaz (Metan)', category: 'nonrenewable', hint: 'Yer osti zaxirasi tugab boradi' },
    { id: 's7', icon: '🌋', label: 'Geotermal issiqlik', category: 'renewable', hint: 'Yer qa\'ri harorati doimiy' },
    { id: 's8', icon: '⚛️', label: 'Uran rudasi (AES)', category: 'nonrenewable', hint: 'Yer ostidagi radioaktiv mineral zaxirasi cheklangan' },
    { id: 's9', icon: '🌿', label: 'Biomassa va biogaz', category: 'renewable', hint: 'Organik qoldiqlardan qayta olinadi' },
    { id: 's10', icon: '⛽', label: 'Benzin va dizel', category: 'nonrenewable', hint: 'Neftdan olinadigan tugaydigan yoqilg\'i' },
    { id: 's11', icon: '🌊', label: 'Dengiz to\'lqini va qalqish', category: 'renewable', hint: 'Okean harakati to\'xtamaydi' },
    { id: 's12', icon: '🛢️', label: 'Mazut', category: 'nonrenewable', hint: 'Neft qoldig\'idan olinadigan yoqilg\'i' },
    { id: 's13', icon: '🌾', label: 'Somon va yog\'och qipig\'i', category: 'renewable', hint: 'Qishloq xo\'jaligida qayta yetishtiriladi' },
    { id: 's14', icon: '🪨', label: 'Qo\'ng\'ir ko\'mir (lignit)', category: 'nonrenewable', hint: 'Qazilma yoqilg\'i turi' }
  ];

  const MEMORY_PAIRS = [
    { id: 'm1', sourceIcon: '☀️', sourceText: 'Quyosh nuri', targetIcon: '🔋', targetText: 'Quyosh paneli' },
    { id: 'm2', sourceIcon: '💨', sourceText: 'Shamol oqimi', targetIcon: '🌀', targetText: 'Shamol turbinasi' },
    { id: 'm3', sourceIcon: '💧', sourceText: 'Daryo oqimi', targetIcon: '🏞️', targetText: 'GES to\'g\'oni' },
    { id: 'm4', sourceIcon: '🪨', sourceText: 'Toshko\'mir', targetIcon: '🏭', targetText: 'Issiqlik stansiyasi (IES)' },
    { id: 'm5', sourceIcon: '🌋', sourceText: 'Yer qa\'ri issiqligi', targetIcon: '♨️', targetText: 'Geotermal stansiya' },
    { id: 'm6', sourceIcon: '⚛️', sourceText: 'Uran yadrosi', targetIcon: '☢️', targetText: 'Atom stansiyasi (AES)' },
    { id: 'm7', sourceIcon: '🛢️', sourceText: 'Neft', targetIcon: '⛽', targetText: 'Benzin va dizel' },
    { id: 'm8', sourceIcon: '🌿', sourceText: 'Organik chiqindi', targetIcon: '🧪', targetText: 'Biogaz qurilmasi' }
  ];

  return {
    SORT_ITEMS,
    MEMORY_PAIRS
  };
});
