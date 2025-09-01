function waitOneSecond(){
    return new Promise(resolve => setTimeout(()=> resolve("done!"), 1000))
}

async function callWaitOneSecond(){
    const result = await waitOneSecond();
    console.log(result);
}

callWaitOneSecond()