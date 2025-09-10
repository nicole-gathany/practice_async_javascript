class Counter {
  constructor() {
    this.value = 0;
  }
 
  start() {
    setInterval(() => {
      this.value++;
      console.log("Value:", this.value);
    }, 1000);
  }
}

const c = new Counter();
c.start();

