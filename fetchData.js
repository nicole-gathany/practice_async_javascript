async function fetchData(){
    const randomNumber = Math.random()
    return new Promise((resolve, reject) => randomNumber > 0.5 ? resolve("✅") : reject("❌"))
}

async function retryWithBackOff(fn, retries, delay){

    let attempts = 0;
    let timeDelayed = delay;

    while (attempts < retries){
    try{
        const result = await fn();
        return result;
    } catch(err){
        if(attempts === retries) throw err;
        await new Promise(res => setTimeout(res, timeDelayed));
        timeDelayed *= 2;
        attempts++
        console.log(`${attempts} ${attempts > 1 ? "attempts" : "attempt"}`)
     }
    }

    
}


retryWithBackOff(fetchData, 5, 500)
  .then(console.log)
  .catch(console.error);
