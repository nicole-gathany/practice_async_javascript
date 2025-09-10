let value = 0;

function fetchData() {
  return new Promise(resolve => {
    setTimeout(() => {
      value++;
      resolve(value);
    }, 1000);
  });
}

function updateUI() {
  console.log("UI updated with value:", value);
}

async function loadData() {
  const data = await fetchData(); // ❌ bug hiding here
  updateUI(data);
}

loadData();
