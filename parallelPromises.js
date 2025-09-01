// Create an async function that:

// Fetches all three in parallel using Promise.all.

// Logs their sum.

// Expected output: 6

function fetchX() { return new Promise(res => setTimeout(() => res(1), 100)); }
function fetchY() { return new Promise(res => setTimeout(() => res(2), 200)); }
function fetchZ() { return new Promise(res => setTimeout(() => res(3), 50)); }


async function parallelPromises(){
 const promises = await Promise.all([fetchX(), fetchY(), fetchZ()]);
 const sum = promises.reduce((a,c) => a + c, 0);
 console.log(sum);
}

parallelPromises()


