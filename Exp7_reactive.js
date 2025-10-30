// Import RxJS operators and functions
const { of, from, merge, zip, concat } = require('rxjs');
const { map, filter, mergeMap, reduce } = require('rxjs/operators');


console.log("=== MAP OPERATOR ===");
of(1, 2, 3, 4, 5)
  .pipe(
    map(num => num * num) 
  )
  .subscribe(result => console.log(result));


console.log("\n=== FILTER OPERATOR ===");
from([1, 2, 3, 4, 5, 6])
  .pipe(
    filter(num => num % 2 === 0)
  )
  .subscribe(result => console.log(result));


console.log("\n=== FLATMAP (mergeMap) OPERATOR ===");
from(["Vedant", "Reactor"])
  .pipe(
    mergeMap(name => from(name.split(''))) 
  )
  .subscribe(char => console.log(char));


console.log("\n=== REDUCE OPERATOR ===");
from([10, 20, 30, 40])
  .pipe(
    reduce((acc, val) => acc + val, 0) 
  )
  .subscribe(sum => console.log("Sum =", sum));


console.log("\n=== MERGE OPERATOR ===");
const stream1 = of(1, 3, 5);
const stream2 = of(2, 4, 6);
merge(stream1, stream2).subscribe(val => console.log(val));


console.log("\n=== ZIP OPERATOR ===");
const names$ = of("A", "B", "C");
const numbers$ = of(1, 2, 3);
zip(names$, numbers$, (n, num) => `${n}-${num}`)
  .subscribe(result => console.log(result));


console.log("\n=== CONCAT OPERATOR ===");
const first$ = of(10, 20, 30);
const second$ = of(40, 50);
concat(first$, second$).subscribe(result => console.log(result));
