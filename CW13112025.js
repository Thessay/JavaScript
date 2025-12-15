/*let firstName = "Theresa"
let lastName = "Ëfiokwu"
let age  = "25"
let favoriteFood = "Rice and Plantain"

console.log(`My name is ${firstName} ${lastName}, I am ${age} years old, My favorite food is ${favoriteFood}.`);

let x = 17;
let y = (x % 2 === 0)? `${x} is an even number` : `${x} is an odd number` 
console.log(y)

//const numbers = [4, 17, 1, 4, 58]
    //const fruits = ["apple", "banana", "coconut", "kiwi"]
    // find the first number greater than 10
    // find the first string longer than 4 characters*/

/*const numbers = [4, 17, 1, 4, 58];
const gt10 = numbers.find(number => number > 10);
const indexGT10 = numbers.findIndex(number => number > 10);
console.log(gt10);
console.log(indexGT10);

const fruits = ["apple", "banana", "coconut", "kiwi"];
const lenGT4 = fruits.find(fruit =>  fruit.length > 4 );
const lenIndexGT4 = fruits.findIndex(fruit => fruit.length > 4 );
console.log(lenGT4);
console.log(lenIndexGT4);*/

//Check if "orange" is in the array.
const fruits = ["apple", "banana", "orange", "mango"]
const fruit = "orange"
console.log(fruits.includes(fruit)?`${fruit} exists in the array` : `${fruit} does not exist in the array`)

//Check if the username "alex" already exists.
const usernames = ["david", "john", "mary"]
const username = "alex"
console.log(usernames.includes(username)? `${username} exist in the array` : `${username} does not exist in the array`)

//Check if the score 70 is inside the array.
const scores1 = [10, 30, 50, 70];
const score = "70"
console.log(scores1.includes(score)? `${score} exist in the array` : `${score} does not exist in the array`)

//SOME - checks to see if one or more elements match the condition
//Check if any number in this array is greater than 50
const numbers = [10, 20, 55, 40];
const GT50 = numbers.some(number => number > 50)
console.log(GT50)

//Check if any student passed (score ≥ 40):
const scores2 = [12, 39, 18, 41];
const GT40 = scores2.some(score2 => score2 >= 40)
console.log(GT40)

//Check if any person is 18 or older.
const ages = [12, 16, 17, 19]
const GT18 = ages.some(age => age > 18)
console.log(GT18)

 //Check if every number here is even:
const nums = [3, 5, 7, 9];
const evenNum = nums.every(num => num % 2===0)
console.log(evenNum)

//Check if every student passed (score ≥ 40)
const scores3 = [45, 50, 60, 80];
const GTEq40 = scores3.every(score3 => score3 >= 40)
console.log(GTEq40)

//Check if every age is 18 or above.
const ages2 = [18, 21, 25, 30]
const GTEq18 = ages2.every(age2 => age2 >= 18)
console.log(GTEq18)

//FOREACH
//Print each name to the console.
const names2 = ["Ali", "Bob", "Cynthia"];
names2.forEach(name2 => {console.log(name2)	});
	
//Multiply each number by 2 and print the result
const numbers2 = [2, 4, 6, 8];
numbers2.forEach(number2 => {console.log(number2 * 2)});

//Print a sentence for each item, like: (I have a pen, I have a book)
const items = ["pen", "book", "bag"];
items.forEach = (item => {console.log(`I have a ${item}`)})

//MAP
//Create a new array where each number is multiplied by 10
const vnums = [1, 2, 3, 4];
const x10 = vnums.map(vnum => vnum * 10)
console.log(x10)

//Create a new array with each name capitalized.
const Vnames = ["john", "mary", "peter"];
const capName = Vnames.map(vname => vname.toUpperCase());
console.log (capName)


//Create a new array of prices with 20% discount.
const prices = [200, 500, 1000];
const dis20 = prices.map(price => price * (20/100) )
console.log(dis20)

//FILTER
// /Create a new array of ages 18 or older.
const vAges = [10, 17, 18, 25, 30];
const Age = vAges.filter(vAge => vAge >= 18)
console.log(Age)

//Filter out scores less than 50.
const vScores = [30, 50, 80, 20, 100];
const Score = vScores.filter(vScore => vScore < 50)
console.log(Score)

//Create a new array with words that are 4 letters or longer
const words = ["car", "bike", "bus", "train"];
const lenWord = words.filter(word => word.length >=4)
console.log(lenWord)












