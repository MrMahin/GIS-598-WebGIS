const westSegment = 2.2;
const canalSegment = 1.8;  
const buttSegment = 2.2;
const totalMiles = westSegment + canalSegment + buttSegment;
const HEAT_THRESHOLD = 180;

document.querySelector('#total').textContent = 'The loop is' + 'miles over three segments.';
console.log('total miles:', totalMiles);

document.querySelector('#go').addEventListener('click', function() {
    const site = document.querySelector('#site').value;
    const hours = Number(document.querySelector('#hours').value);
    const temp = Number(document.querySelector('#temp').value);
    const hoursonHeatDay = hours + 1;
    const heat = temp >= HEAT_THRESHOLD;

    document.querySelector('#report').textContent = 
    site + ': ' + temp + 'F. ' +
    (heat ? 'EXTREME HEAT, open ' + hoursonHeatDay + ' hours today.' : 'Normal hours, open ' + hours + ' hours today.');
});