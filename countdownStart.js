function Countdown(start) {
  this.start = start;
}

Countdown.prototype.begin = function() {
  console.log("Starting countdown from:", this.start);
 
  for (let i = this.start; i >= 0; i--) {
    setTimeout(() => {
     
      console.log("i is", i);
    }, (this.start - i) * 1000);
  }
};

const cd = new Countdown(3);
cd.begin();


//cd = { start: 3}
