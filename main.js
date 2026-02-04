let raceNumber = Math.floor(Math.random() * 1000);

var registeredEarly = false;

var age = 27;

if (age >= 18 && registeredEarly === true) {
    raceNumber += 1000;
}

if (age >= 18 && registeredEarly === true) {
    console.log(`Your race number is ${raceNumber} and you will race at 9:30 am.`);
}

else if (age >= 18 && registeredEarly === false) {
    console.log(`Your race nuber is ${raceNumber} and you will run at 11:00 am.`);
}

else if (age < 18) {
    console.log(`Your race number is ${raceNumber} and you will run at 12:30 pm.`);
}
