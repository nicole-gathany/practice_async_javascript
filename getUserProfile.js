// Create a function getUserProfile(userId) that:

// Returns a Promise resolving to an object { id: userId, name: "Your Name" } after 300ms.

// Use async/await to extract name and log "Hello, <name>!".

// Example:

// getUserProfile(123); // Logs "Hello, Your Name!"


const data = [{userId: 123, name: "Michelle"}, {userId: 124, name: "Whitney"}, {userId: 125, name: "Beyonce"}, {userId: 126, name: "Sade"}]
function getUserProfile(userId){
    return new Promise((resolve, reject) => {
        setTimeout(()=> { resolve(data.find(el => el.userId === userId))}, 300) 
    })
}



async function test(){
    const result = await getUserProfile(126);
    if(result){
        console.log(`Hello, ${result.name}!`)
    }
    else{
        console.log("User not found")
    }
}

test()