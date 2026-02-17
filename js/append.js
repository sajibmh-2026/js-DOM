// console.log('hello Im append')
// 1.parentNode

const mainContainer = document.getElementById("main-container");

// 2. Create childNode

const placeSection = document.createElement('section')

// create h1
const h1 = document.createElement('h1');
h1.innerText = 'place I want to visit'
placeSection.appendChild(h1);

const ul = document.createElement('ul')

const li1 = document.createElement('li')
li1.innerText = 'Bhandorban'
ul.appendChild(li1)
const li2 = document.createElement('li')
li2.innerText = 'Coxs Bazar'
ul.appendChild(li2)
const li3 = document.createElement('li')
li3.innerText = 'Ratargul'
ul.appendChild(li3)
const li4 = document.createElement('li')
li4.innerText = 'Bicnakandi'
ul.appendChild(li4)
const li5 = document.createElement('li')
li5.innerText = 'Rangamati'
ul.appendChild(li5)
placeSection.appendChild(ul)

// 3. append placeSection to the main-container 
mainContainer.appendChild(placeSection);

// esier to create section 

const bookSection = document.createElement('section')
bookSection.innerHTML = `
<h1> Book I need to read </h1>
<ul> 
  <li> Physics </li>
  <li> Math</li>
  <li> Chemistry </li>
</ul> 
`
mainContainer.appendChild((bookSection))