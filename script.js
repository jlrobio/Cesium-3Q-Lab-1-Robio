const e= 2.7183;
const r= 8.4611 * 10 ** -5;

function caculateTheRateOfGrowth(){
    let P0 = Number(document.getElementById("input_InitialPopulation").value);
    let t = Number(document.getElementById("input-Time").value);


    let result = P0*(e**(r*t));


    let output = `The Rate Growth is ${result}.`;
    document.getElementById("result").innerText = output;
}