// function sayHelloWorld(name="Rob") {
//     console.log("Hello World!")
//     console.log("It's a-me mario!")
// }

const sayHelloWorld = () => {
    console.log("Hello World!")
    console.log("It's a-me mario!")
}

const sayMyName = (name = "Tom") => console.log(`Hi! My name is ${name}`)

sayMyName("Rob")
sayMyName("Bert")
sayMyName()

const sayMyFullName = (age = 21, firstName ="John", lastName ) => {
    console.log(`Hi! I am a ${age} year old human. My full name is ${firstName} ${lastName}.`)
    console.log("Goodbye")
}

sayMyFullName(undefined, "Lennon") 

const petSounds = animal => {
    if (animal === "prawn") {
        return ''
    } 
    
    return "My animal is super fluffy and says miaow"
}

const petHello = () => petSounds("cat");

console.log(petHello())

console.log(petSounds("prawn"))
console.log(petSounds("cat"))


const printName = name => `My name is ${name}`

console.log(printName("Dave"))


