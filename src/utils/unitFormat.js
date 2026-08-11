/**
 * unitFormat.js
 * Formats dimension values with unit suffixes.
 * Default: metric (cm/m). Toggle: imperial (in/ft).
 */

const METRIC = { length: 'cm', area: 'cm²', large: 'm', largeArea: 'm²' };
const IMPERIAL = { length: 'in', area: 'in²', large: 'ft', largeArea: 'ft²' };

let _system = 'metric';

export function setUnitSystem(system) {
  _system = system === 'imperial' ? 'imperial' : 'metric';
}

export function getUnitSystem() { return _system; }

function units() { return _system === 'imperial' ? IMPERIAL : METRIC; }

export function lengthUnit() { return units().length; }
export function areaUnit()   { return units().area; }
export function largeUnit()  { return units().large; }

export function formatLength(val) { return `${val} ${units().length}`; }
export function formatArea(val)   { return `${val} ${units().area}`; }
export function formatLarge(val)  { return `${val} ${units().large}`; }
