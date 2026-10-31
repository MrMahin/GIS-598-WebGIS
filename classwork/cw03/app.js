
segment = [1.2, 0.8, 2.4];

[0,1,2].forEach(function(i) {
    console.log('segment'+i+'is' +segment[i]+'miles');
});

// Variable declarations
var phoenix=[33.4484, -112.0740];
const lat = 33.4236;
let cityName= "Phoenix";
function varExample(){
    var phoenix=[33.4484, -112.0740];
    return phoenix;
}
function traillength() {
    var total= 1.2+0.8+2.4;
    return total;
}

const point =[33.4484, -112.0740];
point[0]=33.4255;
point[1]=-111.940;
console.log(point);

console.log(33==33.0);
const earthRadius = 6.371e6;
console.log(earthRadius);

console.log(typeof 'Phoenix')
console.log(typeof 33.4484);
console.log(typeof true);
console.log(typeof null);
console.log(typeof undefined);

pjoenix = [33.4484, -112.0740];
function calculateDistance(lat1, lon1, lat2, lon2) {
    return Math.sqrt(Math.pow(lat2 - lat1, 2) + Math.pow(lon2 - lon1, 2));
}

distTempe = calculateDistance(pjoenix[0], pjoenix[1], 33.4255, -111.940);
console.log('Distance from Tempe' + distTempe + 'degrees');




document.querySelector("#measure").addEventListener("click", function() {
        document.querySelector("#answer").textContent = "Total trail length: " + traillength() + " miles.";
    });
document.querySelector("#go").addEventListener("click", function() {
        document.querySelector("#demo").textContent = "I know JS.";
    });