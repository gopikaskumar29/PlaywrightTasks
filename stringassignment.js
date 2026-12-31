//return the length of the last word in the string.
//example1

let s = "Hello World"
let array =s.trim().split(/\s+/)
console.log(array);
let lastword =array[array.length-1]
console.log("length of lastword:",lastword.length);//

//example2
let x =  " fly me to the moon "
let array1 =x.trim().split(/\s+/)
console.log(array1);
let lastword1 =array1[array1.length-1]
console.log("length of lastword:",lastword1.length);

//example 3: function to check if two strings are anagrams.

function isAnagram(word1,word2){
   if(typeof word1!=='string' || typeof word2!=='string'){
    return false
}
const clean1 = word1.replace(/\s+/g, '').toLowerCase();
  const clean2 = word2.replace(/\s+/g, '').toLowerCase(); 

  const sorted1 = clean1.split('').sort().join('');
  const sorted2 = clean2.split('').sort().join('');

  return sorted1 === sorted2;
}

console.log(isAnagram('listen', 'silent'));           
console.log(isAnagram('hello','world'));

