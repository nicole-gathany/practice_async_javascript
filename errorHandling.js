// Modify fetchY() to sometimes reject:

function fetchX() { 
  const randomNumber =  Math.random();
  console.log(randomNumber, " is random number for x")
  return new Promise((res, rej) => setTimeout(() => randomNumber > 0.5 ? res(1) : rej("X failed"), 200)); 
}

function fetchY() { 
  const randomNumber =  Math.random();
  console.log(randomNumber, " is random number for y")
  return new Promise((res, rej) => setTimeout(() => randomNumber > 0.5 ? res(2) : rej("Y failed"), 200)); 
}

function fetchZ() { 
  const randomNumber =  Math.random();
  console.log(randomNumber, " is random number for z")
  return new Promise((res, rej) => setTimeout(() => randomNumber > 0.5 ? res(3) : rej("Z failed"), 200)); 
}


// Use async/await to fetch all three (X, Y, Z) safely.
// If any promise rejects, catch the error and log "Error: <error message>".
async function resolveXYZ(){
    try{
       
        const result = await Promise.all([fetchX(), fetchY(), fetchZ()])
        console.log(result);
        return result
    } catch (err){
        console.log("Error: ", err)
    }
   
}

resolveXYZ()

