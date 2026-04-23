// ts read -> write to main.js
// utils begin
const body = document.getElementById("body")!;

function createText(text: string, parent: HTMLElement, callback: (parent_div: HTMLDivElement, text_array: HTMLSpanElement[]) => void) {
    const parentDiv = document.createElement("div");

    const textArray = [] as HTMLSpanElement[];

    for (let text_string of text) {
        if (text_string == " ") {text_string = "\u00a0"}
        const element = document.createElement("span");
        element.textContent = text_string;
        parentDiv.appendChild(element);
        textArray.push(element);
    }

    parent.appendChild(parentDiv);

    if (callback) {
        callback(parentDiv, textArray);
    }
}
function randomInt(min: number, max: number) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
function getRandomCoords() {
    const IN_WIDTH = window.innerWidth;
    const IN_HEIGHT = window.innerHeight;
    return {x: Math.random() * IN_WIDTH, y: Math.random() * IN_HEIGHT}
}
// utils end

// begin startup animations
window.setTimeout(()=>{
    const SEAHORSETEXT = document.getElementById("seahorseText")!;
    SEAHORSETEXT.style.animation = "seahorseBoxLoad 2s cubic-bezier(0.76, 0, 0.24, 1) 1 forwards"
}, 500)
// 

// the rest is in a timeout so that startup animations can play before the rest of the site loads..

window.setTimeout(()=>{
    const SEAHORSETEXT = document.getElementById("seahorseText");
    const BACKGROUND = document.getElementById("bgSeahorses");
    createText("SEAHORSES", SEAHORSETEXT as HTMLDivElement, (parent: HTMLDivElement, text: HTMLSpanElement[])=>{
        let incWait = 0;
        for (const element of text) { // opacity set
            element.style.opacity = "0";    
        }
        for (const element of text) {
            let additive = randomInt(25, 50);
            incWait += additive;
            window.setTimeout(()=>{
                element.style.display = "inline-block";
                element.style.position = "relative";
                element.style.animation = "transPopin 1s cubic-bezier(0.76, 0, 0.24, 1) 1 forwards"
            }, incWait)
        }
    })

    // complicated idle animation go lol
    
    window.setInterval(()=>{
        const START = getRandomCoords();
        const END = getRandomCoords();
        const R_SCALE = Math.random() * 0.3 + 0.05;
    
        const SEAHORSE = document.createElement("img");
        SEAHORSE.style.content = `url("https://static.vecteezy.com/system/resources/previews/054/809/531/non_2x/blue-sea-horse-isolated-on-the-transparent-background-marine-creature-free-png.png")`;
        SEAHORSE.style.position = "absolute";
        SEAHORSE.style.transform = `scale(${R_SCALE})`;
        SEAHORSE.style.overflow = "hidden";

        // SEAHORSE.style.
        
        BACKGROUND?.appendChild(SEAHORSE);
    }, randomInt(0.5, 3) * 700)
}, 2000)
