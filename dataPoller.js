class DataPoller {
  constructor(url) {
    this.url = url;
    this.count = 0;
  }

  start() {
    console.log(this)
    setInterval(async  () => {
      this.count++;
      try {
        const res = await fetch(this.url + this.count);
        const data = await res.json();
        console.log("Poll", this.count, "->", data);
      } catch (err) {
        console.error("Error:", err);
      }
    }, 2000);
  }
}

const poller = new DataPoller("https://jsonplaceholder.typicode.com/todos/");
poller.start();
