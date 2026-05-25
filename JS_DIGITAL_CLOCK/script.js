// let hr = document.getElementById('hour');
// let min = document.getElementById('min');
// let sec = document.getElementById('sec');

// function displayTime() {
//     let date = new Date();
//     let hh = String(date.getHours()).padStart(2, '0');
//     let mm = String(date.getMinutes()).padStart(2, '0');
//     let ss = String(date.getSeconds()).padStart(2, '0');

//     hr.innerHTML = hh;
//     min.innerHTML = mm;
//     sec.innerHTML = ss;
// }

// displayTime(); // run once immediately
// setInterval(displayTime, 1000);

let hr = document.getElementById('hour');
let min = document.getElementById('min');
let sec = document.getElementById('sec');
let ampm = document.getElementById('ampm');

function displayTime() {
    let date = new Date();
    let hh = date.getHours();
    let mm = date.getMinutes();
    let ss = date.getSeconds();

    // Determine AM/PM and convert to 12-hour format
    let period = hh >= 12 ? 'PM' : 'AM';
    hh = hh % 12 || 12; // converts 0 → 12, 13 → 1, etc.

    hr.innerHTML = String(hh).padStart(2, '0');
    min.innerHTML = String(mm).padStart(2, '0');
    sec.innerHTML = String(ss).padStart(2, '0');
    ampm.innerHTML = period;
}

displayTime();
setInterval(displayTime, 1000);