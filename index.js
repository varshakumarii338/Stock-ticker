import getStockData from './fakeStockAPI.js'

/*
App requirements:
 - The app should display the name, symbol, and 
   price of the stock, with a timestamp as per the 
   screenshot. 
 - The triangle compares the current stock price to 
   its previous price. If the price has increased, it 
   should be a green triangle pointing up, if the price 
   has decreased it should be a red triangle pointing 
   down, and if there has been no change it should be a 
   grey triangle pointing to the right.
 - The price should update every 1.5 seconds. 
*/

export function formattedTime(){
const randomDate = new Date()
const hours = randomDate.getHours()
const min = randomDate.getMinutes()
const sec = randomDate.getSeconds()
return `${hours}:${min}:${sec}`
}
console.log(getStockData())
setInterval(function(){
  renderStockTicker(getStockData())
}, 1500)

/*
Challenge:
  1. Find a way to get fresh stock data every 1.5 seconds.
  2. Call the renderStockTicker function with the fresh data.
  3. Add logic to renderStockTicker to display the correct 
     information.
  ⚠️ You will need to write code here in index.js and in
   fakeStockAPI.js.
*/
let prevPrice = null;
function renderStockTicker(stockData) {
    const {name, sym, price, time} = stockData
    let triangleIcon
    if(prevPrice === null){
      triangleIcon = "./svg/grey.svg"
    }else if(price>prevPrice){
      triangleIcon = "./svg/green.svg"
    }else{
      triangleIcon = "./svg/red.svg"
    }
    const stockDisplayName = document.getElementById('name')
    stockDisplayName.textContent = name
    const stockDisplaySymbol = document.getElementById('symbol')
    stockDisplaySymbol.textContent = sym
    const stockDisplayPrice = document.getElementById('price')
    stockDisplayPrice.textContent = price
    prevPrice = price
    const stockDisplayPriceIcon = document.getElementById('price-icon')
    stockDisplayPriceIcon.innerHTML = `<img src="${triangleIcon}" alt="Price icon" />`;
    const stockDisplayTime = document.getElementById('time')
    stockDisplayTime.textContent = time
}

console.log(renderStockTicker(getStockData()))

