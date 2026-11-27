// TODO: Create a function called sum. The function will take in a parameter and calculate all the numbers from 0 -> the parameter. You must check if the parameter is an integer first before any calculation is made. If the parameter is not a number, return a message stating, “The value passed is not a number”. You are NOT allowedtouse methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Make sure to test your code effectively. 

console.log("Question 1")

function sum(number) {
    if (typeof number !== "number", isNaN(number)) {
        return "That's not a number"
    }

    if (number % 1 !== 0) {
        return "That's not an integer"
    }

    let total = 0;

    if (number >= 0) {
        for (let i = 0; i <= number; i++) {
            total += i
        }
    } else {
        for (let i = 0; i >= number; i--) {
            total += i
        }
    }

    return total
}

console.log(sum(2956))   
console.log(sum(69))      
console.log(sum("Rosary"))   
console.log(sum(5.5))
console.log(sum("5"))

// TODO: Create a function called ‘factorial’ that takes in a number as a parameter. The function will print the factorial of the entered number, e.g. factorial(4) ->4*3*2*1 //output 24

console.log ("Question 2")

function factorial(kiss) {
    if (typeof kiss !== "number", isNaN(kiss)) {
        return "Enter an actual number, bruh."
    }

    if (kiss < 0, kiss % 1 !== 0) {
        return "Enter a positive number, bruh."
    }

    let result = 1;

    for (let i = kiss; i >= 1; i--) {
        result *= i
    }

    return result
}

console.log (factorial(965))
console.log (factorial(21))
console.log (factorial(0))
console.log (factorial("Wooord!"))

// TODO: Create a function called funkyMath . If this function is called with 2 arguments the function will subtract the first from the second. If the functionis called with 3 arguments it will add all 3 numbers together. If the function is called with 4arguments it will add together argument 1 and 2 , 3 and 4 separately. Thendividethem accordingly, eg funkyMath(8,2,3,5) -> 8+2 divided by 3+5 -> 10/8 //output 1,25 

console.log ("Question 3")

function funkyMath(a, b, c, d) {
    if (arguments.length === 2) {
        return b - a
    } 
    else if (arguments.length === 3) {
        return a + b + c
    } 
    else if (arguments.length === 4) {
        return (a + b) / (c + d)
    }
}

console.log (funkyMath(11, 21))
console.log (funkyMath(69, 420, 4))
console.log (funkyMath(7, 25, 11, 5))

// TODO: Create a loop that will remove all the odd numbers from the array and add them to a new array. Use the current array [1, 2 , 33, 45, 6,44]. Bonus: Make sure to arrange them from smallest to biggest.()

console.log ("Question 4")

let currentArray = [1, 2 , 33, 45, 6, 44]
let array = []

for (let i = 0; i < currentArray.length; i++) {
   if (currentArray[i] % 2 !== 0){
    array.push (currentArray[i])
    currentArray.splice (i, 1)
    i--
   }    
}

array.sort ((a, b) => a - b)

console.log ("EVEN: ", currentArray)
console.log ("ODD: ", array)

// TODO: Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car

console.log ("Question 5")

let me = {
    name: "Shakeer",
    lastName: "Rudolph",
    age: "23",
    favoriteColor: "Red",
    dreamCar: "Toyota MR2"
}

console.log (me)

// TODO: Create and add a new property and value of ‘favourite food’ to the object.  

me.favoriteBook = "The Eye Collector"

// TODO: . Now delete the age property from the object.

delete me.age

console.log (me)