const arr1 = [2, 20, "rohit", 50, 19];
console.log(arr1.length)
console.log(arr1)
console.log(arr1[2])
console.log(arr1.at(-1)); //latest and can take negative index

const newarr = arr1;
console.log(newarr == arr1); // is newarr equalto arr: true

// push , push the element in array

arr1.push(95);
console.log(arr1)

// pop , pop the last element from array
arr1.pop();
arr1.pop();
console.log(arr1);

// unshift, add element at start

arr1.unshift(245);
arr1.unshift(30);
console.log(arr1);

// shift, delete element from start

arr1.shift();
console.log(arr1);

// slice  !important

console.log(arr1.slice(2,5))

// splice , splice will make changes in original array
// splice (starting_index , total_element_delete, add value)

console.log(arr1)
arr1.splice(2, 2, "money")
console.log(arr1)

// concat , add arrays with each other

let arr2 = [3, 30, 54, 67, "money"];
let arr3 = ["hey", "honey"];
let arr4 = arr2.concat(arr3);
console.log(arr4)

// 2d array

let arr2d = [[45,47,33,43], [776,65,79,43], [54.98,57,67]]
console.log(arr2d[1][3])

// flat, use to convert 2d array to 1d

console.log(arr2d.flat(1))
