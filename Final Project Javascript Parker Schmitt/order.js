var daysopen = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
console.log('Days open are: ' + daysopen);
daysopen = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
console.log('Days that are open now are: ' + daysopen);
var inv = {
 name: "Flights",
 description: "All the flights you can take or custom make one",
 items: [
 	{
 	category: "Cross country", 
 	description: "Make your way across the country",
 	atyourairport: true,
    planes: ['Airbus A320', 'Boeing 737', 'Airbus A380']
 	},
	{
	category: 'In country',
	description: 'stay in the country and explore',
	
	atyourairport: true,
	planes: ['Cessna 172', 'Piper Cherokee', 'Boeing 707']

	}
	],
  	numberoftypesofflights: function() {
 	return this.items.length;
	}
 }
var pageBreak = "<br><br>";
var header = document.getElementById("flightheader");
var paragraph = document.getElementById("flightdescription");
var div = document.getElementById("flights");
var count = inv.numberoftypesofflights();
header.textContent = inv.name;
paragraph.textContent = inv.description;


var selector = document.getElementById('mySelector');
inv.items[0].planes.forEach(plane => {
var option = document.createElement('option');
    option.value = plane.toLowerCase(); 
    option.textContent = plane;         
    selector.appendChild(option);
});
inv.items[1].planes.forEach(plane => {
var option = document.createElement('option');
    option.value = plane.toLowerCase(); 
    option.textContent = plane;         
    selector.appendChild(option);
});

var x = 0;
div.innerHTML += pageBreak + "Planes By Category";
while (x < count) {
	
	if (inv.items[x].atyourairport === true) {


		div.innerHTML += pageBreak + inv.items[x].category + ':';
	
	var increment = 0;
	do {
	div.innerHTML +=  '✈️' + inv.items[x].planes[increment];
	increment ++;


	} while (increment < inv.items[x].planes.length);

	x++


	console.log(x)
}
}

//class 6
var pageBreak = "<br><br>";
var header = document.getElementById("cardonetitle");
var paragraph = document.getElementById("cardoneparagraph");
var div = document.getElementById("cardoneabout");
var count = inv.numberoftypesofflights();
header.textContent = inv.name;
paragraph.textContent = inv.description;

if (count == '2') {
	div.innerHTML += pageBreak + 'Types of flights is equal to 2';
}
if (count != '2') {
	div.innerHTML += pageBreak + 'Types of flights does not equal 2';
}
if (count === '2') {

div.innerHTML += pageBreak + 'Types of flights is strict equal to 2';

}
if (count !== '2') {

div.innerHTML += pageBreak + 'Types of flights is not strict equal to 2';

}
if (count > 2){

	div.innerHTML += pageBreak + 'Types of flights is greater than 2';
}
if (count < 2){

	div.innerHTML += pageBreak + 'Types of flights is less than 2';
}
if (count >= 2){

	div.innerHTML += pageBreak + 'Types of flights is greater than or equal to 2';
}

if (count <= 2){

	div.innerHTML += pageBreak + 'Types of flights is less than or equal to 2';
}

if (count!=='2' && count > 2) {
div.innerHTML += pageBreak + 'Types of flights is not strict equal to 2. And is greater than 2';
 

} else {

	div.innerHTML += pageBreak + 'Types of flights is strict equal to 2. or is less than 2';
}

if (count !== '2' || count > 2) {
	div.innerHTML += pageBreak + 'Types of flights is not strict equal to 2. or is greater than 2';
}

if (!(count == '2')) {
div.innerHTML += pageBreak + 'Types of flights is not 2';	
}

var div = document.getElementById("contact");
var date = new Date();
var day = date.getDay();

div.innerHTML += pageBreak + 'Have a great ';

switch(day) {
	case 0:
		div.innerHTML += pageBreak + 'Sunday';
      
		break;
	case 1:
		div.innerHTML += pageBreak + 'Monday';
		break;

	case 2:
		div.innerHTML += pageBreak + 'Tuesday';
		break;

	case 3:
		div.innerHTML += pageBreak + 'Wednesday';
		break;

	case 4:
		div.innerHTML += pageBreak + 'Thursday';
		break;

	case 5:
		div.innerHTML += pageBreak + 'Friday';
		break;

	case 6:
		div.innerHTML += pageBreak + 'Saturday';
		break;
}

//class 8

var list = document.getElementsByTagName('h1')[0];
var newListItem = document.createElement('h5');
var newText = document.createTextNode('You Have not ordered a flight order now.');
newListItem.appendChild(newText);
list.appendChild(newListItem);
var header = document.querySelector('h1');

if (header.hasAttribute('class')) {
    var attribute =  header.getAttribute('class');
    console.log('header attribute is ' + attribute)
	header.className = 'gradient-header';
}

//class 10 form
var firstnameinput;
var lastnameinput;
var emailinput;
var messageinput;
var sendinput;
var error;
firstnameinput = document.getElementById('first');
lastnameinput = document.getElementById('last');
emailinput = document.getElementById('email');
messageinput = document.getElementById('message');
sendinput = document.getElementById('send');
error = document.getElementById('error');

function validatefirstname(){
    
	if(firstnameinput.value == ''){
		error.innerHTML += '<br> Firstname must have at least one letter'

	}

}
function validateEmail(e) {

if (!emailinput.value.includes('@')) {
error.innerHTML += ' <br> No, no, no, you need a real email';
e.preventDefault();
}
}
firstnameinput.onblur = validatefirstname
sendinput.onclick = validateEmail;
sendinput.addEventListener('click', function(e) {try {list.removeChild(newListItem); window.alert("You have hit the submit button");} catch(e) { console.log("it was already removed"); }}, false)


function validatelastname(){
	if(lastnameinput.value == ''){
		error.innerHTML += '<br> Lastname must have at least one letter'

	}

}
lastnameinput.addEventListener('blur', validatelastname, false)
function validatemessage(minLength){
	if (messageinput.value.length < minLength){
		error.innerHTML+= '<br> Your message is too short.'
	}

}
messageinput.addEventListener('blur', function() { var minLength = 5; validatemessage(minLength)}, false)