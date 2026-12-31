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