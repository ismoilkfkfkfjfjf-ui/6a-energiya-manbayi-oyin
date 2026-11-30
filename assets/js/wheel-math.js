(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.WheelMath = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  /**
   * 7 ta sektor: 100 dan 700 ballgacha.
   * SVG chizishda 0 daraja = soat 12 (yuqori strelka), soat mili yo'nalishida oshadi.
   */
  const WHEEL_SECTORS = [
    { points: 100, label: '100', color: '#10b981', darkColor: '#047857', textColor: '#ffffff', tag: 'Boshlang\'ich' },
    { points: 200, label: '200', color: '#06b6d4', darkColor: '#0e7490', textColor: '#ffffff', tag: 'Oson' },
    { points: 300, label: '300', color: '#3b82f6', darkColor: '#1d4ed8', textColor: '#ffffff', tag: 'O\'rta' },
    { points: 400, label: '400', color: '#8b5cf6', darkColor: '#6d28d9', textColor: '#ffffff', tag: 'Qiziqarli' },
    { points: 500, label: '500', color: '#f59e0b', darkColor: '#b45309', textColor: '#0b1324', tag: 'Kuchli' },
    { points: 600, label: '600', color: '#f97316', darkColor: '#c2410c', textColor: '#ffffff', tag: 'Qiyin' },
    { points: 700, label: '700', color: '#ec4899', darkColor: '#be185d', textColor: '#ffffff', tag: 'Super!' }
  ];

  const SECTOR_COUNT = WHEEL_SECTORS.length;
  const SECTOR_ANGLE = 360 / SECTOR_COUNT;

  function normalizeAngle(deg) {
    const mod = deg % 360;
    return mod < 0 ? mod + 360 : mod;
  }

  /**
   * Baraban soat mili bo'ylab `rotationDeg` ga burilganda,
   * yuqori (soat 12 / 0 deg) strelka ostida qaysi sektor turishini aniq hisoblaydi.
   */
  function getSectorIndexAtRotation(rotationDeg, sectorCount = SECTOR_COUNT) {
    const sectorAngle = 360 / sectorCount;
    const pointerLocalAngle = normalizeAngle(360 - normalizeAngle(rotationDeg));
    return Math.floor(pointerLocalAngle / sectorAngle) % sectorCount;
  }

  function getSectorAtRotation(rotationDeg) {
    const index = getSectorIndexAtRotation(rotationDeg, WHEEL_SECTORS.length);
    return { index, ...WHEEL_SECTORS[index] };
  }

  /**
   * Berilgan `targetIndex` sektori yuqori strelka ostiga aniq (chegaralardan uzoqda)
   * kelishi uchun yangi jami aylanish burchagini hisoblaydi.
   */
  function computeTargetRotation({
    currentRotation = 0,
    targetIndex,
    extraTurns = 6,
    randomUnit = 0.5,
    sectorCount = SECTOR_COUNT
  }) {
    if (targetIndex < 0 || targetIndex >= sectorCount) {
      throw new RangeError(`Invalid targetIndex: ${targetIndex}`);
    }

    const sectorAngle = 360 / sectorCount;
    // Chegaraga tegmaslik uchun faqat sektorning markaziy 56% qismiga tushiramiz
    const clampedUnit = Math.max(0, Math.min(1, randomUnit));
    const jitter = (clampedUnit - 0.5) * (sectorAngle * 0.56);
    const localCenterAngle = (targetIndex + 0.5) * sectorAngle + jitter;

    // localCenterAngle + finalRotation === 0 (mod 360) bo'lishi kerak
    const desiredMod = normalizeAngle(360 - localCenterAngle);
    const currentMod = normalizeAngle(currentRotation);
    let deltaMod = desiredMod - currentMod;
    if (deltaMod <= 0) {
      deltaMod += 360;
    }

    const safeTurns = Math.max(3, Math.floor(extraTurns));
    return currentRotation + safeTurns * 360 + deltaMod;
  }

  return {
    WHEEL_SECTORS,
    SECTOR_COUNT,
    SECTOR_ANGLE,
    normalizeAngle,
    getSectorIndexAtRotation,
    getSectorAtRotation,
    computeTargetRotation
  };
});
