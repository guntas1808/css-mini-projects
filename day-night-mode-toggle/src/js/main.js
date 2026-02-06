import '../css/style.css'
import '../css/shapes.css'
import '../css/stars.css'

// document.querySelector('#app').innerHTML = `
//   <div>
//     <a href="https://vite.dev" target="_blank">
//       <img src="${viteLogo}" class="logo" alt="Vite logo" />
//     </a>
//     <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
//       <img src="${javascriptLogo}" class="logo vanilla" alt="JavaScript logo" />
//     </a>
//     <h1>Hello Vite!</h1>
//     <div class="card">
//       <button id="counter" type="button"></button>
//     </div>
//     <p class="read-the-docs">
//       Click on the Vite logo to learn more
//     </p>
//   </div>
// `

function toggleClass(event) {
  const selectorList = [
    "#toggle-outer-container",
    "#toggle-slider-knob",
    "#cloud-container-1",
    "#star-container"
  ]
  
  for (const selector of selectorList) {
    const classList = document.querySelector(selector).classList;
    if (classList.contains("day")) {
      classList.remove("day")
      classList.add("night")
    } else {
      classList.remove("night")
      classList.add("day")
    }
  }
}

document.querySelector("#toggle-outer-container").onclick = toggleClass;

// setupCounter(document.querySelector('#counter'))
