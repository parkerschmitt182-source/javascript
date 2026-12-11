//messages where I store all my Paragraphs and Titles
var parismessage = 'Eiffel Tower here we come!';
var parisparagraphMessage = "See the tower Standing tall.";
var englandmessage = 'London here we come!';
var englandparagraphMessage = "Taste the best fish and chips in the world.";
var greenlandmessage = 'Greenland here we come!';
var greenlandparagraphMessage = "Be cold and see the icebergs.";
var flightdistance = 370;
var costpermile = 10;
//class 1
console.log("Hello Welcome to Javascript Airlines in the console");
var today = new Date();
var hourNow = today.getHours();
var greeting = "Hello, Traveler!";
var displayGreeting = true; 
if (hourNow > 18 && displayGreeting) {
    greeting = "Good Evening Traveler!";
} else if (hourNow > 12) {
    greeting = "Good Afternoon Traveler!";
} else if (hourNow > 0) {
    greeting = "Good Morning Traveler!";
}
var displayflights = true;
var totalflights = Math.floor(Math.random() * 500) + 290;
var bookedflights = 290;
var avalibleflights = totalflights - bookedflights;
var safetofly = ['Not Safe', 'Very Unsafe', 'Safe'];
safetofly[1] = 'Super Unsafe';

var safevar = Math.floor(Math.random() * 3);
console.log('conditions of flying are:');
for (var i = 0; i < safetofly.length; i++) {
  console.log(safetofly[i]);
}
console.log('Flying Today Is ' + safetofly[safevar]);   
document.write("<p  style='color: white; font-size: 50px;'>  " + greeting);
document.write("<p style='color: white; font-size: 50px;'>  Flying Today Is  " + safetofly[safevar]);
if (displayflights){
    document.write("<br><p style='color: white; font-size: 50px;'> Hurry Only " + avalibleflights + ' Flights Left </p>');
}
//class 2
function updateparisHeader() {
	var header = document.getElementById("paristitle")
	header.textContent = parismessage;
}
function updateparisParagraph() {
	var paragraph = document.getElementById('parisparagraph');
	paragraph.textContent = parisparagraphMessage
}

function updateenglandHeader() {
	var header = document.getElementById("englandtitle")
	header.textContent = englandmessage;
}
function updateenglandParagraph() {
	var paragraph = document.getElementById('englandparagraph');
	paragraph.textContent = englandparagraphMessage
}
function updategreenlandHeader() {
	var header = document.getElementById("greenlandtitle")
	header.textContent = greenlandmessage;
}
function updategreenlandParagraph() {
	var paragraph = document.getElementById('greenlandparagraph');
	paragraph.textContent = greenlandparagraphMessage
}

updateparisHeader();
updateparisParagraph();
updateenglandHeader();
updateenglandParagraph();
updategreenlandHeader();
updategreenlandParagraph();
function calculatecost(flightdistance, costpermile) {
	return flightdistance * costpermile
}

var flightcost = calculatecost(flightdistance, costpermile);
console.log("cost of flights right now $" + flightcost);
var costtoflyaroundtheworld = (function() {
	var miles = 24936;
	var add = costpermile;
	return miles * costpermile;
}());
console.log("The cost around the world is $" + costtoflyaroundtheworld);

//class 3

var flight687= {
 name: "Cross Atlantic",
 description: "Flight to Europe",
 crew: ["captain", "copilot","flight attendants"],
 departed: false,
 numberofseats: 200,
 numberofcrew: function() {
 	return this.crew.length;
	}
};

var flight345 = new Object();
flight345.name = 'Cross Country';
flight345.description = 'A Flight From LAX to KMDT';
flight345.crew = ['captain','flight attendants'];
flight345.departed = true;
flight345.numberofseats = 120;
flight345.numberofcrew = function() {
return this.crew.length;
};

console.log(flight345.numberofcrew());
delete flight345.departed;
flight687['name'] = "To Europe";
console.log(flight687.name);


//class 4




var flight234 = {
    name: "To Antarctica",
    description: "An exploration plane to Antarctica",

    crew: [
        {
            title: "Captain",
            description: "Flies the plane",
            isready: true,
            needs: ['food', 'checklist', 'sunglasses'],
            age: 130
        },
        {
            title: 'Engineer',
            description: 'Fixes the plane in an emergency',
            isready: false,
            needs: ['tools', 'computer', 'hat'],
            age: 23
        }
    ],

    allcrewready: false,
    numberofpassengers: 10,

    numberofparts: function() {
        return this.crew.length;
    }
};
flight234.crew[1].needs = ['tools', 'computer', 'sunglasses'];
var pageBreak = '<br><br>'
var header = document.getElementById('cardonetitle');
var  paragraph = document.getElementById('cardoneparagraph');
var div = document.getElementById('cardoneabout');

console.log(flight234.crew[0].title);
console.log(flight234.name);
header.textContent = flight234.name;
div.innerHTML += pageBreak + flight234.crew[1].title + ' needs: ' + flight234.crew[1].needs.join(', ');

paragraph.textContent = flight234.description;

if (flight234.crew[0].isready) {
	div.innerHTML += pageBreak + flight234.crew[0].title + ' is ready'
};

div.innerHTML += pageBreak + flight234.crew[0].title
div.innerHTML +=  ' age: ' + flight234.crew[0].age
div.innerHTML += pageBreak + flight234.crew[1].title
div.innerHTML +=  ' age: ' + flight234.crew[1].age
div.innerHTML += pageBreak + 'Number of passengers: ' + flight234.numberofpassengers;


console.log('your screen ' + window.screen.width);



header.textContent = 'Antarctica'.toUpperCase()
var number = 89345.345345;
console.log(number.toFixed(2));

console.log(flight234.name.toLowerCase());
console.log(Math.PI);
console.log(number.toPrecision(4));
console.log(Math.round(442.2233));
var randomnumber = Math.random();
console.log(randomnumber.toFixed(1));

today = new Date();
console.log(today.getFullYear());
console.log(today.getMonth() + 1);



//class 7


var section1  = document.getElementById('cardonetitle');
console.log(section1);
//log all the paragraphs
var headers = document.getElementsByClassName('gradient-header')
console.log(headers)
console.log(headers[0])
var pagebreak = '<br><br>';
for (var i = 0; i < headers.length; i++) {
	headers[i].innerHTML = pagebreak + headers[i].textContent;
}



var listitems = document.getElementsByTagName('p')
console.log(listitems)
var ullistitem = document.querySelector('#cardoneparagraph');
console.log(ullistitem);
var nextitem = ullistitem.nextElementSibling;
var previousitem = ullistitem.previousElementSibling;
console.log(previousitem)
console.log(nextitem)
var list = document.querySelector('.card-content');
console.log(list) 
var firstitem = list.firstElementChild;
console.log(firstitem)
var lastitem = list.lastElementChild;
console.log(lastitem)








