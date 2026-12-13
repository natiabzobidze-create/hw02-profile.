/*ფრონტ ენდის საწყის ეტაპზე. დავალება 2.პროფილის შექმნა.
ნამუშევარი 2 ლექციის შემდეგ.*/

const name = "ნათია"
let age = 33
let city = "ყვარელი"
const profession = "front end developer"

let firstSession = "8 დეკემბერი"
const totalLevels =8
let currentLevel=1
let remainingLevels = totalLevels - currentLevel
const isLearning= true

console.log("მომხმარებლის პროფილი")


console.log("სახელი:", name)
console.log("ასაკი:", age)
console.log("ქალაქი:", city)
console.log(`არჩეული პროფესია: ${profession}`)
console.log(`პირველი სესიის დრო: ${firstSession}`)
console.log(`სრული კურსი შედგება ${totalLevels} დონისგან.`)
console.log(`დარჩენილია: ${remainingLevels} დონე`)   
console.log(`დაესწრო სესიებს: ${isLearning}`)


console.log(typeof name)
console.log(typeof age)
console.log(typeof isLearning)