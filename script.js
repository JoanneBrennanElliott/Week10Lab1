/* Student Name: Joanne Brennan Elliott 
Student Number: X23410001 
Web Design and Client Side Scripting 
Week 10 Lab option 5 28.11.2025  
Script.js
Complete any 1 of the following - upload to GitHub and share the link

Question 6
Create a grocery list application where users can add and remove items from a list.


 The list should be displayed as a bulleted unordered list
*/

	//let shoppinglist=[];
	let foodItem ="";
	let list="";
	
function groceryInput(){	
	const item = document.getElementById("groceryGoods");
	let foodItem  = item.value
	
	if (foodItem ==="") {
		return;
	}
	    // Create the unordered list element
        const ul = document.createElement("ul");

	
	// create a list of items
	list = document.createElement("list");
	list.textContent = foodItem;
	
	document.getElementById('groceryList').appendChild(list);
	//ul.appendChild(list);
}

//body.appendChild(ul);


function groceryRemove(){
	list.remove();
}

//function addtoEndofList(){
//	shoppinglist.push (prompt("Enter your shopping item"));
//	shoppinglist();
//}
//function removeFromEndofList(){
//	shoppinglist.pop;
//	shoppinglist();
//}

//function (listfood){	
	
//	let shoppinglist=[];
//	for (i=0;i<3;i++){
//		shoppinglist[i]= prompt ("Please enter your shopping list!");
//	} 

//	for (i=0; i< shoppinglist/length; i++){
//		
//		//to do - need be displayed as a bulleted unordered list
 //		document.getElementById("main").innerHTML+=(shoppinglist[i]+"," );
//	}	
//}