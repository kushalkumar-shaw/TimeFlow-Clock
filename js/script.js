const hourHand = document.getElementById('hourHand');
const minuteHand = document.getElementById('minuteHand');
const secondHand = document.getElementById('secondHand');

let secondRotations = 0;
let previousSeconds = new Date().getSeconds();

function updateClock() {
    const now = new Date();
    
    // Seconds
    const seconds = now.getSeconds();
    
    // Check if the seconds have wrapped around from 59 to 0
    if (seconds < previousSeconds) {
        secondRotations++;
    }
    previousSeconds = seconds;
    
    // We add the number of rotations to prevent the CSS transition from reversing
    const secondsDegrees = (seconds / 60) * 360 + (secondRotations * 360);
    
    // Minutes
    const minutes = now.getMinutes();
    const minutesDegrees = ((minutes / 60) * 360) + ((seconds / 60) * 6);
    
    // Hours
    const hours = now.getHours();
    const hoursDegrees = ((hours / 12) * 360) + ((minutes / 60) * 30);
    
    // Apply transformations
    secondHand.style.transform = `rotate(${secondsDegrees}deg)`;
    minuteHand.style.transform = `rotate(${minutesDegrees}deg)`;
    hourHand.style.transform = `rotate(${hoursDegrees}deg)`;
}

// Initial call to set the clock immediately
updateClock();

// Update the clock every second
setInterval(updateClock, 1000);
