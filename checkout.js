const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY)


function checkOut() {
    let name = PARAMS.get("name");
    document.getElementById("greetings").innerText = `Hello, ${name}!`;

    let eggplant = PARAMS.get("eggplant");
    document.getElementById("eggplant").innerText = `You purchased ${eggplant} pcs of eggplant.`;

    let squash = PARAMS.get("squash");
    document.getElementById("squash").innerText = `You purchased ${squash} pcs of squash.`;

    let result = (((eggplant) * 10) + ((squash) * 15));
    document.getElementById("result").innerText = `Your total is ${result} pesos.`;

    let pay = PARAMS.get("pay");
    document.getElementById("pay").innerText = `You paid ${pay} pesos.`;

    let change = pay - result;
    if (pay < result) {
        change = document.getElementById("change").innerText = "Your money is not enough.";
    } else if (pay > result) {
        document.getElementById("change").innerText = `Your change is ${change} pesos.`;
    }
}