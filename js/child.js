// console.log('im child js')

// 1.create element and set innerText or innerHtml 

let newChild = document.createElement("li")
newChild.innerText = 'new born footboller baby'

// find the parent where you will add the child

let playerList = document.getElementById("player-list");
  
// append the child to the parent
playerList.appendChild(newChild)