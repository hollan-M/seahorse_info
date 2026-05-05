var cobbersong = new Howl({
    src: [cobbers],
    autoplay: false,
    loop: true,
    volume: 10
})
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

// this pmo but here,
const BGS = document.getElementById("bgSeahorses")!;
const LIST = document.getElementById("list")!;
console.log("???? oohmwawitchu")
LIST.style.display = "none";
const FACTLIST = document.getElementById("factList")!;
FACTLIST.style.display = "none";
const OPENER = document.getElementById("seahorseText")!;
const SEAHORSETEXT = document.getElementById("seahorseText")!;
const BACKGROUND = document.getElementById("bgSeahorses")!;
const FASTFORWARD = document.getElementById("FF")!;
window.setTimeout(()=>{
    createText("SEAHORSES", SEAHORSETEXT as HTMLDivElement, (parent: HTMLDivElement, text: HTMLSpanElement[])=>{
        let incWait = 0;
        for (const element of text) { // opacity set
            element.style.opacity = "0";    
            element.style.filter = "initial";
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
}, 2000)

OPENER?.addEventListener("click", (e) => {
    LIST.style.display = "unset";
    OPENER.style.animation = "positionTransition 5s cubic-bezier(0.45, 0, 0.55, 1) 1 forwards"

    FACTLIST.style.display = "unset";

    OPENER.style.opacity = "1";
    OPENER.style.width = "150px";
    OPENER.style.height = "90px";
    cobbersong.play();

    // the rest is in a timeout so that startup animations can play before the rest of the site loads..

    window.setTimeout(()=>{
        // begin starting up the list and other visuals
        const LIST = document.getElementById("list")!;
        LIST.style.animation = "transPopin 2s cubic-bezier(0.45, 0, 0.55, 1) 1 forwards"
        FASTFORWARD.style.animation = "transPopin 3s cubic-bezier(0.45, 0, 0.55, 1) 1 forwards"

        let INCREMENTSPEED = 1;
        FASTFORWARD.addEventListener("click", ()=>{
            INCREMENTSPEED = 0.25;
        })

        // create list
        const FACTLIST = document.getElementById("factList");
        createText(`The Latin name for seahorse is Hippocampus which means "Horse Caterpillar"`, FACTLIST as HTMLDivElement, (parent: HTMLDivElement, text: HTMLSpanElement[])=>{
            let incWait = 0;
            for (const element of text) { // opacity set
                element.style.opacity = "0";    
                element.style.filter = "initial";
            }
            for (const element of text) {
                let additive = INCREMENTSPEED * 35;
                incWait += additive;
                window.setTimeout(()=>{
                    element.style.display = "inline-block";
                    element.style.position = "relative";
                    element.style.animation = `textFadeIn ${INCREMENTSPEED}s cubic-bezier(0.76, 0, 0.24, 1) 1 forwards`
                }, incWait)
            }
        })
        createText(`Seahorses are fish. They live in water, breath through gills and have a swim bladder. However they do not have caudal fins and have a long snake-like tail. They also have a neck and a snout that points down.`, FACTLIST as HTMLDivElement, (parent: HTMLDivElement, text: HTMLSpanElement[])=>{
            let incWait = 0;
            for (const element of text) { // opacity set
                element.style.opacity = "0";    
                element.style.filter = "initial";
            }
            for (const element of text) {
                let additive = INCREMENTSPEED * 35;
                incWait += additive;
                window.setTimeout(()=>{
                    element.style.display = "inline-block";
                    element.style.position = "relative";
                    element.style.animation = `textFadeIn ${INCREMENTSPEED}s cubic-bezier(0.76, 0, 0.24, 1) 1 forwards`
                }, incWait)
            }
        })
        createText(`Seahorses have excellent eyesight and their eyes are able to work independently on either side of their head. This means they can look forwards and backwards at the same time! This is particularly useful as they hunt for food by sight.`, FACTLIST as HTMLDivElement, (parent: HTMLDivElement, text: HTMLSpanElement[])=>{
            let incWait = 0;
            for (const element of text) { // opacity set
                element.style.opacity = "0";    
                element.style.filter = "initial";
            }
            for (const element of text) {
                let additive = INCREMENTSPEED * 35;
                incWait += additive;
                window.setTimeout(()=>{
                    element.style.display = "inline-block";
                    element.style.position = "relative";
                    element.style.animation = `textFadeIn ${INCREMENTSPEED}s cubic-bezier(0.76, 0, 0.24, 1) 1 forwards`
                }, incWait)
            }
        })
        createText(`Seahorses have long thin snouts enabling them to probe into nooks and
      crannies for food. When they find food they suck it up through their
      snouts like a vacuum cleaner. Their snouts can expand if their prey is
      larger than the snout. They are not able to chew and have to
      disintegrate the food as they eat it.`, FACTLIST as HTMLDivElement, (parent: HTMLDivElement, text: HTMLSpanElement[])=>{
            let incWait = 0;
            for (const element of text) { // opacity set
                element.style.opacity = "0";    
                element.style.filter = "initial";
            }
            for (const element of text) {
                let additive = INCREMENTSPEED * 35;
                incWait += additive;
                window.setTimeout(()=>{
                    element.style.display = "inline-block";
                    element.style.position = "relative";
                    element.style.animation = `textFadeIn ${INCREMENTSPEED}s cubic-bezier(0.76, 0, 0.24, 1) 1 forwards`
                }, incWait)
            }
        })
        createText(`Seahorses eat small crustacea such as Mysis Shrimp. An adult eats 30-50
      times a day. Seahorse fry (baby seahorses) eat a staggering 3000 pieces
      of food per day.`, FACTLIST as HTMLDivElement, (parent: HTMLDivElement, text: HTMLSpanElement[])=>{
            let incWait = 0;
            for (const element of text) { // opacity set
                element.style.opacity = "0";    
                element.style.filter = "initial";
            }
            for (const element of text) {
                let additive = INCREMENTSPEED * 35;
                incWait += additive;
                window.setTimeout(()=>{
                    element.style.display = "inline-block";
                    element.style.position = "relative";
                    element.style.animation = `textFadeIn ${INCREMENTSPEED}s cubic-bezier(0.76, 0, 0.24, 1) 1 forwards`
                }, incWait)
            }
        })
        createText(`Seahorses have a prehensile tail. This allows them to grip onto
      eelgrass and other weeds and prevents them from being washed away by
      strong currents and waves.`, FACTLIST as HTMLDivElement, (parent: HTMLDivElement, text: HTMLSpanElement[])=>{
            let incWait = 0;
            for (const element of text) { // opacity set
                element.style.opacity = "0";    
                element.style.filter = "initial";
            }
            for (const element of text) {
                let additive = INCREMENTSPEED * 35;
                incWait += additive;
                window.setTimeout(()=>{
                    element.style.display = "inline-block";
                    element.style.position = "relative";
                    element.style.animation = `textFadeIn ${INCREMENTSPEED}s cubic-bezier(0.76, 0, 0.24, 1) 1 forwards`
                }, incWait)
            }
        })
        createText(`Seahorses can change colour very quickly and match any surroundings in
      which it finds itself. They have even been known to turn bright red to
      match floating debris.`, FACTLIST as HTMLDivElement, (parent: HTMLDivElement, text: HTMLSpanElement[])=>{
            let incWait = 0;
            for (const element of text) { // opacity set
                element.style.opacity = "0";    
                element.style.filter = "initial";
            }
            for (const element of text) {
                let additive = INCREMENTSPEED * 35;
                incWait += additive;
                window.setTimeout(()=>{
                    element.style.display = "inline-block";
                    element.style.position = "relative";
                    element.style.animation = `textFadeIn ${INCREMENTSPEED}s cubic-bezier(0.76, 0, 0.24, 1) 1 forwards`
                }, incWait)
            }
        })
        createText(`Both males and females also change colour during their courtship
      display.`, FACTLIST as HTMLDivElement, (parent: HTMLDivElement, text: HTMLSpanElement[])=>{
            let incWait = 0;
            for (const element of text) { // opacity set
                element.style.opacity = "0";    
                element.style.filter = "initial";
            }
            for (const element of text) {
                let additive = INCREMENTSPEED * 35;
                incWait += additive;
                window.setTimeout(()=>{
                    element.style.display = "inline-block";
                    element.style.position = "relative";
                    element.style.animation = `textFadeIn ${INCREMENTSPEED}s cubic-bezier(0.76, 0, 0.24, 1) 1 forwards`
                }, incWait)
            }
        })
        createText(`Unlike most other fish, seahorses have an exoskeleton. Their bodies are
      made up of hard, external, bony plates that are fused together with a
      fleshy covering. They do not have scales.`, FACTLIST as HTMLDivElement, (parent: HTMLDivElement, text: HTMLSpanElement[])=>{
            let incWait = 0;
            for (const element of text) { // opacity set
                element.style.opacity = "0";    
                element.style.filter = "initial";
            }
            for (const element of text) {
                let additive = INCREMENTSPEED * 35;
                incWait += additive;
                window.setTimeout(()=>{
                    element.style.display = "inline-block";
                    element.style.position = "relative";
                    element.style.animation = `textFadeIn ${INCREMENTSPEED}s cubic-bezier(0.76, 0, 0.24, 1) 1 forwards`
                }, incWait)
            }
        })
              
        // complicated idle animation go lol

        window.setInterval(()=>{
            const BACKGROUND = document.getElementById("bgSeahorses");
        
            let start = getRandomCoords();
            let end = getRandomCoords();
            
            const created_drifter = document.createElement("p"); // element of drift
            // created_drifter.innerHTML = "▉"; /// sets character
            created_drifter.style.border = "10px solid black"
            created_drifter.style.borderRadius = "15px";
            created_drifter.classList.add("water_drip"); // gives the drift element its respective class
            // set start and end coords
            created_drifter.style.setProperty("--start-x", `${start.x}px`);
            created_drifter.style.setProperty("--start-y", `${start.y}px`);
            created_drifter.style.setProperty("--end-x", `${end.x}px`);
            created_drifter.style.setProperty("--end-y", `${end.y}px`);
            created_drifter.style.animation = "drift2 5s cubic-bezier(0.45, 0, 0.55, 1) 1";
            created_drifter.style.filter = "blur(10px)";
            created_drifter.style.setProperty("animation-duration", `${randomInt(1, 5)}s`);
            // 
            created_drifter.style.setProperty("font-size", randomInt(5, 15) + "px");
            created_drifter.addEventListener("animationend", (element: any) => { // LIIITERALLY .target on the element RETURNS THE ELEMENT WHY CAN I NOT FUCKING REMOVE IT TYSM TS
                // console.log(element.target);
                element.target.remove(); // when animation ends, remove
            })
            
            BACKGROUND?.appendChild(created_drifter);
        }, randomInt(10, 50))
        
        window.setInterval(()=>{
            const START = getRandomCoords();
            const END = getRandomCoords().y;
            const FADEIN_TIME = randomInt(4, 7.5);
            const FLOAT_TIME = randomInt(8, 10);

            const R_SCALE = Math.random() * 0.3 + 0.05;
        
            const SEAHORSE = document.createElement("img");
            SEAHORSE.style.content = `url("https://static.vecteezy.com/system/resources/previews/054/809/531/non_2x/blue-sea-horse-isolated-on-the-transparent-background-marine-creature-free-png.png")`;
            SEAHORSE.style.position = "absolute";
            // this sucks
            SEAHORSE.style.opacity = "0";
            SEAHORSE.style.transition = `opacity ${randomInt(1, 3)}s linear`;
            window.setTimeout(()=>{
                SEAHORSE.style.opacity = "1";
                window.setTimeout(()=>{
                    SEAHORSE.style.opacity = "0";
                }, randomInt(5, 10) * 1000)
            }, randomInt(10, 100))
            // 
            SEAHORSE.style.transform = `scale(${R_SCALE})`;
            SEAHORSE.style.overflow = "hidden";
            SEAHORSE.style.left = "0";
            SEAHORSE.style.top = "0";
            SEAHORSE.style.filter = "blur(8px)";
            SEAHORSE.classList.add("SEAHORSE_FLOAT");
            SEAHORSE.style.setProperty("--scale", `${R_SCALE}`);
            SEAHORSE.style.setProperty("--start-x", `${START.x}px`);
            SEAHORSE.style.setProperty("--start-y", `${START.y}px`);
            SEAHORSE.style.setProperty("--end-x", `${START.x}px`);
            SEAHORSE.style.setProperty("--end-y", `${END}px`);
            SEAHORSE.style.zIndex = "3";
            // SEAHORSE.style.animation = `seahorseTransparency ${FADEIN_TIME}s linear 1 forwards`
            //to-fix, instant fadeback sucks..
            // SEAHORSE.style.
            SEAHORSE.style.animation = `seahorseFloat ${FLOAT_TIME}s cubic-bezier(0.37, 0, 0.63, 1) 1 forwards`;
            SEAHORSE.style.animationIterationCount = "infinite";
            // SEAHORSE.style.
            
            BACKGROUND?.appendChild(SEAHORSE);

            SEAHORSE.addEventListener("animationend", (element: any) => { // LIIITERALLY .target on the element RETURNS THE ELEMENT WHY CAN I NOT FUCKING REMOVE IT TYSM TS
                // console.log(element.target);
                element.target.remove(); // when animation ends, remove
            })
            // t
        }, randomInt(1, 3) * 700)
    }, 2000)
})
// 