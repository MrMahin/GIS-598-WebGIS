const westSegment = 3.2;
const canalSegment = 2.8;  
const buttSegment = 2.5;
const totalMiles = westSegment + canalSegment + buttSegment;
const HEAT_THRESHOLD = 105;

document.querySelector('#total').textContent = 'The trail is ' + totalMiles + ' miles over three segments.'; //Calculate the total trail distance
console.log('total miles:', totalMiles);

document.querySelector('#go').addEventListener('click', function() {
    const site = document.querySelector('#site').value;
    const hours = Number(document.querySelector('#hours').value);
    const temp = Number(document.querySelector('#temp').value);
    const hoursonHeatDay = hours - 1;
    const heat = temp >= HEAT_THRESHOLD;

    document.querySelector('#report').textContent = 
    site + ': ' + temp + 'F. ' +
    (heat ? 'EXTREME HEAT, open ' + hoursonHeatDay + ' hours today.' : 'Normal hours, open ' + hours + ' hours today.');
});