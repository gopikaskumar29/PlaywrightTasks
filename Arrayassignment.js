let array = ["Playwright", "note", "course"]
console.log("Initial Array:",array);

//push

array.push("JIRA","car")
console.log("After push:",array);

//pop
let removedarray=array.pop()
console.log("After pop:",array,"| removed:",removedarray);

//shift
let removedfirst=array.shift()
console.log("After shift:",array,"| removed:",removedfirst);

//unshift
array.unshift("Java")
console.log("After unshift:",array);

//includes() to check whether an element exists

let has=array.includes("data")
console.log("includes:",has);

//indexOf() to find the position of an element

let index = array.indexOf('course')
console.log("indexof:",index);

//join() to convert array into string

let joinstring =array.join(",")
console.log("join(','):",joinstring);

// reverse() to reverse the array

let reversearray = array.reverse()
console.log("After reverse:",reversearray);

//sort() to sort the array

array.push(9,7)
console.log("After push:",array);
let sortarray=array.sort()
console.log("After sort:",sortarray)


