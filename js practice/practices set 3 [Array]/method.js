let foodItems = ['potato','tomato','pea','chips'];
console.log(foodItems.toString());
foodItems.push('lemon'); //add
// foodItems.pop();//delete
console.log(foodItems);

//concatination...
let items = ['chair','table','pen'];
let clothes = ['boski','cotton'];
let combinedItems = items.concat(clothes);
console.log(combinedItems);
console.log(clothes);

//unshift...
let countries = ["Pakistan,","India","China"];
console.log(countries);
countries.unshift('USA');
console.log(countries);

//shift..
let ocean = ['Atlantic','Bahera-Arab','pacific'];
console.log(ocean);
let deleted = ocean.shift();
console.log(deleted);
console.log(ocean);

//slice...
let pizza = ["fajita","tandorri","kabab","desi","premium","westrn"];
console.log(pizza);
console.log(pizza.slice(2,4));//last perameter is excluded...

//Splice....
let religions = ['Islam','Hindu','Chritians','Budhism','Athics','Yahodi'];
religions.splice(0,0,'quran');
console.log(religions);

//Add Element...
let num = [1,2,67,32,77,67];
num.splice(2,0,3);//go to the second position nothing delete and add 3....
console.log(num);

//Delete Element...
let Name = ['Zahid','Rauf','Majid','Ali'];
Name.splice(2,1);
console.log(Name);

//Replace Elements...
let brands = ['Bata','Hushpoppies','Service','Sparx'];
brands.splice(3,1,'Gucci');
console.log(brands);



