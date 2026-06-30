let inputBox = document.getElementById("num")
let button = document.getElementById("converter-btn")

const meterToFeet = 3.281
const literToGallon = 0.264
const kiloToPound = 2.204


const lengthResult = document.getElementById("length-result")
const volumeResult = document.getElementById("volume-result")
const massResult = document.getElementById("mass-result")

button.addEventListener("click", function(){
    let inputValue = Number(inputBox.value)

    let feet = inputValue * meterToFeet
    let meter = inputValue/meterToFeet

    let gallons = inputValue * literToGallon
    let liters = inputValue/literToGallon

    let pounds = inputValue * kiloToPound
    let kilos = inputValue/kiloToPound
 
    lengthResult.textContent = 
    `${inputValue} meters = ${feet.toFixed(3)} feet 
    | ${inputValue} feet = ${meter.toFixed(3)}`
    volumeResult.textContent = 
    `${inputValue} gallons = ${liters.toFixed(3)} 
    | ${inputValue} liters = ${gallons.toFixed(3)}`
    massResult.textContent = 
    `${inputValue} pounds = ${kilos.toFixed(3)} 
    | ${inputValue} kilos = ${pounds.toFixed(3)}`
    inputBox.value = ""
 })