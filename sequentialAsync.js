// Now create an async function that:

// Awaits getA(), stores result in a.

// Passes a into getB(a), stores result in b.

// Logs the sum a + b.

// Expected output: 7

function getA() { return new Promise(res => setTimeout(() => res(2), 200)); }
function getB(a) { return new Promise(res => setTimeout(() => res(a + 3), 200)); }


async function sequentialAsync(){
    const a = await getA();
    const b = await getB(a);
    console.log(a + b);
}

sequentialAsync()