// Simulate async fetches
function fetchA() {
  return new Promise(resolve => {
    setTimeout(() => resolve("A done"), 500);
  });
}

function fetchB() {
  return new Promise(resolve => {
    setTimeout(() => resolve("B done"), 300);
  });
}

// Your task:
// 1. Write an async function `runTasks`

async function runTasks(){
    // 2. Use await to get `fetchA` result, then `fetchB` result
    const resultA = await fetchA();
    const resultB = await fetchB();
    // 3. Console.log them in order: first the result of A, then B
    console.log(resultA, " is resultA");
    console.log(resultB, " is resultB")
    
}

async function runTasksParallel(){
    const result = await Promise.all([fetchA(), fetchB()])
    //👉 Bonus (only if you feel ready):
    // Try running them in parallel instead of in sequence, so the total time is ~500ms instead of ~800ms.
    console.log(result);
}

runTasks()
runTasksParallel()




