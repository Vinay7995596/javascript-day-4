//task 1

function task1() {
    console.log('Hello World')
}

task1()


//task 2

function task2(name) {
    console.log(`Welcome ${name}`)
}

task2('vinay')



//task 3

function task3(a, b) {
    console.log(a + b)
}

task3(3, 5)


//task 4 

function task4(number) {
    if (number / 2 === 0) {
        console.log(`${number} is evev number`)
    } else {
        console.log(`${number} is odd number`)
    }
}

task4(5)


//task 5

function task5(number) {
    console.log(number ** 2)
}

task5(3)


//task 6

function task6(a, b, c) {
    let largetnumber
    if (a >= b && a >= c) {
        largetnumber = a
    } else if (b >= c && b >= a) {
        largetnumber = b
    } else {
        largetnumber = c
    }

    console.log(largetnumber)
}

task6(1, 0, 2)


//task 7

function task7(age = '18') {
    console.log(age)
}

task7()


//task 8

function task8(firstname, lastname) {
    console.log(firstname + ' ' + lastname)
}

task8('Vinay', 'Ragichettu')


//task 9

function task9(a, b, c) {
    return a * b * c
}

const task9result = task9(2, 5, 9)
console.log(task9result)


//task 10

function task10() {
    if (true) {
        var a = 'var is functional scope'
    }
    console.log(a) // undefine boz var is functional scope.

    if (true) {
        let testing1 = 'let is block scope'
        console.log(testing1) // its coming bcoz its a block scope
    }

    if (true) {
        const testing2 = 'const is block scope'
        console.log(testing2) // its coming bcoz it access inside so, they coming block scope
    }

    var reassigning1 = 'demo1'
    reassigning1 = 'var demo1'
    console.log(reassigning1) // its coming var is a reassinging value

    const reassigning2 = 'demo2'
    reassigning2 = 'const demo2' // its coming error bcz const is not a reassigning value
    console.log(reassigning2)

    let reassigning3 = 'demo3'
    reassigning3 = 'let demo3' // its coming error bzoc let is not reassigning value
    console.log(reassigning3)

    console.log(hoistedvar)
    var hoistedvar = 'var hoising'; // var is hoist but iys coming undefined

    console.log(hoistedconst)
    const hoistedconst = 'const hoisting' //const is not hoist. its coming reffernce error

    console.log(hoistedlet)
    let hoistedlet = 'let hoisting'  // let is not hoist. its coming reffernce error 
}
task10()


//task 11


function one() {
    return function two() {
        return function three() {
            console.log('its a nested function')
        }
    }
}

one()()()


//task 12

let globalscoble1 = 'let global'
const globalscoble2 = 'const global'
var globalscoble3 = 'var global'

function task12() {
    return { globalscoble1, globalscoble2, globalscoble3 }
}

const resulttask12 = task12()

console.log(resulttask12)


//task 13

function task13() {
    if (true) {
        let innerscope = 'its let variale'
        const ineerconstscope = 'its const variable'
    }
    console.log(innerscope)  // its coming reference error 
    console.log(ineerconstscope)  //its coming referrence error 
}


//task 14

function task14() {
    console.log(hoistedvar)
    var hoistedvar = 'var hoising'; // var is hoist but iys coming undefined

    console.log(hoistedconst)
    const hoistedconst = 'const hoisting' //const is not hoist. its coming reffernce error

    console.log(hoistedlet)
    let hoistedlet = 'let hoisting'  // let is not hoist. its coming reffernce error 
}


//task 15

//normal function
function normalfunction(name) {
    console.log(name)
}
normalfunction('Normal Vinay')

//anonymus function
function anonymousfunction(name) {
    return name
}

const resultanonymous = anonymousfunction('Anonymous Vinay')
console.log(resultanonymous)


//task 16

function normalfunction(name) {
    console.log(name)
}
normalfunction('Normal Vinay')

//arrow function
const arraowfunction = (name) => name
console.log(arraowfunction('Arror Function'))


//task 17

const arrowsingleline = (name) => `This is ${name}`
console.log(arrowsingleline('vinay'))


//task 18

function task18(wishes) {
    return `Hi, ${wishes}`
}

const resulttask18 = task18('how are u')
console.log(resulttask18)


//task 19

//normal function
function normalfunction(name) {
    console.log(name)
}
normalfunction('Normal Vinay')

//anonymus function
function anonymousfunction(name) {
    return name
}


//task 20


(
    function task19() {
        console.log('This is Immediate Invoke Functiuon')
    }
)


//task 21

function firstfunction(secound) {
    return secound()
}

function secoundfunction() {
    return 'hello secound function'
}

console.log(firstfunction(secoundfunction))


//task 22

function add(a, b) {
    return a + b
}

function sub(a, b) {
    return a - b
}

function multi(a, b) {
    return a * b
}

function task22(a, b, calculator) {
    return calculator(a, b)
}

console.log(task22(2, 6, add))
console.log(task22(12, 3, sub))
console.log(task22(23, 2, multi))


//task 23

function firstfunction22(callback) {
    console.log('this is a first section')
    callback()
}

function secoundfunctiontask() {
    console.log('this is secound function calling')
}

firstfunction22(secoundfunctiontask)


//task 24

function dealyesExcutionfunction(callback, delay) {
    setTimeout(() => {
        callback()
    }, delay)
}

function afterfirstfunction() {
    console.log('sucesfully excutes after 2sec')
}

dealyesExcutionfunction(afterfirstfunction, 2000)


//task 25

function customMap(arr, callback) {
    const result = [];

    for (let i = 0; i < arr.length; i++) {
        result.push(callback(arr[i], i, arr));
    }

    return result;
}

const numbers = [1, 2, 3, 4];

// Callback function
function double(num) {
    return num * 2;
}

const output = customMap(numbers, double);
console.log(output);


//task 26

function currying1(a) {
    return function currying2(b) {
        return function currying3(c) {
            console.log(a + b + c)
        }
    }
}

currying1(3)(6)(10)


//task 27

function curryingmulti(a) {
    return function curryingmulti2(b) {
        return function curryingmulti3(c) {
            console.log(a * b * c)
        }
    }
}


curryingmulti(12)(2)(1)


//task 28

function greet(firstname) {
    return function secoundcurrying(lastname) {
        return function thirdcurrying(wishes) {
            console.log(firstname + lastname + wishes)
        }
    }
}

greet("Hello")("John")("Good Morning")


//task 29

function* task30() {
    yield "message one";
    yield "message two";
    yield "message three";
    return 'Done';

}

const resulttask30 = task30()
console.log(resulttask30.next())
console.log(resulttask30.next())
console.log(resulttask30.next())


//task 30

function* task31() {
    yield 'excutes one';
    yield 'excutes two';
    yield 'excutes three';
    return 'Done'
}

for (const elements of task31()) {
    console.log(elements)
}


//task 31

function* task32() {
    let i = 1
    while (true) {
        yield i++
    }
}

const resulttask32 = task32()

console.log(resulttask32.next().value)
console.log(resulttask32.next().value)
console.log(resulttask32.next().value)
console.log(resulttask32.next().value)
console.log(resulttask32.next().value)
console.log(resulttask32.next().value)
console.log(resulttask32.next().value)

//task 32

const spreadarray1 = [1, 4, 2, 5]
const spreadarray2 = [10, 12, 14]

let mixedarray = [...spreadarray1, ...spreadarray2]

console.log(mixedarray)


//task 33

const spreadarray3 = [23, 24, 25, 26, 29, 30]

const copiesarray = [...spreadarray3]

copiesarray[3] = 27

console.log(copiesarray)


//task 34

let allarrays = [...spreadarray1, ...spreadarray2, ...spreadarray3, 90, 93, 95, 97]

console.log(allarrays)


//task 35


function addingallements(...numbers) {
    let total = 0
    for (const element of numbers) {
        total += element
    }

    return total
}

console.log(addingallements(2, 4, 1, 4))
console.log(addingallements(24, 33, 54, 23, 42, 16, 98, 9, 67))


//task 36

function acceptargs(...numbers) {
    console.log(numbers)
}

acceptargs(2, 4, 2, 55, 'keiil')
acceptargs('apple', 'banana', 'strawberry', 'pineapple', 'pulpy')


//task 37

function findmax(...numbers) {

    let maximumnumber = numbers[0]

    for (const element of numbers) {
        if (element > maximumnumber) {
            maximumnumber = element
        }
    }

    return maximumnumber
}

console.log(findmax(22, 34, 1, 23, 50, 21, 32))


//task 38

const day = 3

switch (day) {
    case 1: console.log('Monday'); break;
    case 2: console.log('Tuesday'); break;
    case 3: console.log('Wednesday'); break;
    case 4: console.log('Thursday'); break;
    case 5: console.log('Friday'); break;
    default: console.log('Saturday')
}


//task 39

function calculatortask38(a, b, operator) {
    switch (operator) {
        case '+': console.log(a + b); break;
        case '-': console.log(a - b); break;
        case '*': console.log(a * b); break;
        case '%': console.log(a % b); break;
        default: console.log('enter normal signs')
    }
}

calculatortask38(12, 23, '+')


//task 40

const marks = 50;

switch (true) {
    case marks >= 90: console.log('Congratulations, your top, u get A+ grade'); break;
    case marks >= 75: console.log('congrtaulation, your pass and u get A grade'); break;
    case marks >= 50: console.log('congratualion, your pass, but its not good marks, u got C grade'); break;
    default: console.log('Sorry, your fail. please try again, dont loose it agin')
}