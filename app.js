const units = {
  length: { m: 1, mm: 0.001, cm: 0.01, km: 1000, ft: 0.3048, in: 0.0254 },
  area: { 'm²': 1, 'cm²': 0.0001, 'ft²': 0.09290304, ha: 10000 },
  volume: { 'm³': 1, L: 0.001, 'cm³': 0.000001, 'ft³': 0.028316846592 }
};

const formatter = new Intl.NumberFormat('en', { maximumSignificantDigits: 8 });
const scientific = new Intl.NumberFormat('en', { notation: 'scientific', maximumSignificantDigits: 8 });

function format(value) {
  const magnitude = Math.abs(value);
  return (magnitude >= 1e9 || (magnitude > 0 && magnitude < 0.00001)
    ? scientific : formatter).format(value);
}

function show(form, values, message) {
  form.querySelector('output').textContent = values.every(Number.isFinite)
    ? message : 'The result exceeds the supported numeric range.';
}

const slopeForm = document.querySelector('#slope-form');
slopeForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const rise = slopeForm.elements.rise.valueAsNumber;
  const run = slopeForm.elements.run.valueAsNumber;
  if (run <= 0) {
    slopeForm.querySelector('output').textContent = 'Enter a horizontal run greater than zero.';
    return;
  }
  const grade = rise / run * 100;
  const angle = Math.atan2(rise, run) * 180 / Math.PI;
  const ratio = rise / run;
  show(slopeForm, [grade, angle, ratio], `${format(grade)}% grade · ${format(angle)}° · ${format(ratio)}:1 rise to run`);
});

const areaForm = document.querySelector('#area-form');
const firstDimension = document.querySelector('#first-dimension');
const secondDimension = document.querySelector('#second-dimension');
const secondLabel = document.querySelector('#second-label');
const shapes = {
  rectangle: { labels: ['Length', 'Width'], area: (length, width) => length * width },
  triangle: { labels: ['Base', 'Perpendicular height'], area: (base, height) => base * height / 2 },
  circle: { labels: ['Radius'], area: (radius) => Math.PI * radius ** 2 }
};

areaForm.elements.shape.addEventListener('change', () => {
  const [first, second] = shapes[areaForm.elements.shape.value].labels;
  firstDimension.textContent = `${first} (m)`;
  secondLabel.hidden = !second;
  areaForm.elements.second.disabled = !second;
  if (second) secondDimension.textContent = `${second} (m)`;
});

areaForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const { shape, first, second } = areaForm.elements;
  const result = shapes[shape.value].area(first.valueAsNumber, second.valueAsNumber);
  show(areaForm, [result], `${format(result)} m²`);
});

const unitForm = document.querySelector('#unit-form');
function populateUnits() {
  const { quantity, from, to } = unitForm.elements;
  const available = Object.keys(units[quantity.value]);
  from.replaceChildren(...available.map((unit) => new Option(unit, unit)));
  to.replaceChildren(...available.map((unit) => new Option(unit, unit)));
  to.selectedIndex = 1;
}

unitForm.elements.quantity.addEventListener('change', populateUnits);
populateUnits();
unitForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const { quantity, amount, from, to } = unitForm.elements;
  const factors = units[quantity.value];
  const result = amount.valueAsNumber * (factors[from.value] / factors[to.value]);
  show(unitForm, [result], `${format(amount.valueAsNumber)} ${from.value} = ${format(result)} ${to.value}`);
});

for (const form of document.querySelectorAll('form')) {
  form.addEventListener('input', () => {
    form.querySelector('output').textContent = '';
  });
}
