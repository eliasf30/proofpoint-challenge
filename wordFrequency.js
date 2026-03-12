import fs from "fs";

const text = fs.readFileSync("text.txt", "utf8");

let cleanedText = text.toLowerCase();

cleanedText = cleanedText.replace(/[^\w\s]/g, "");

const words = cleanedText.split(/\s+/);

const frequency = {};

for (let word of words){
    if(!word) continue;

    if(frequency[word]){
        frequency[word]++;

    }else{
        frequency[word] =1
    }
}

const sorted = Object.entries(frequency).sort((a, b) => b[1] - a[1]).slice(0, 10);

console.log("top 10 most frequent words: \n")

for (let [word, count] of sorted) {
  console.log(`${word}: ${count}`);
}