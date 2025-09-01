
// Create a function doubleNumberLater(num) that:

// Returns a Promise that resolves to num * 2 after 500ms.

// Use async/await to get the result and log it.

// Example:

// doubleNumberLater(5); // Logs 10 after 500ms

function doubleNumberLater(num){
    return new Promise((resolve, reject) => {
        setTimeout(() => { 
            
            resolve(num * 2);
        
        }, 500)
    })
}

async function test(){
    const result = await doubleNumberLater(5);
    console.log(result)
}

test()
