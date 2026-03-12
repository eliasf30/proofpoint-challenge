import fs from "fs";

const file = fs.readFileSync("episodes.csv", "utf8");

const lines = file.split("\n");



let totalInput = 0;
let discarded = 0;
let corrected = 0;
let duplicates = 0;

const episodesMap = new Map();

function parseNumber(value) {
  const n = parseInt(value);

  if (isNaN(n) || n < 0) {
    return 0;
  }

  return n;
}

function validateDate(date) {
  const d = new Date(date);

  if (isNaN(d.getTime())) {
    return "Unknown";
  }

  return date;
}

function normalize(text) {
  return text.trim().toLowerCase();
}

for (let line of lines) {
  if (!line.trim()) continue;

  totalInput++;

  const parts = line.split(",");

  let [series,season,episode,title,airDate] = parts


if (!series || series.trim() == ""){
    discarded++;
    continue;
}

series = series.trim()


season = parseNumber(season);
episode = parseNumber(episode);


if(!title || title.trim() ===""){
    title = "Untitled Episode"
}else{
    title = title.trim()
}


airDate = validateDate(airDate);


if(episode === 0 && title === "Untitled Episode" && airDate === "Unknown"){
    discarded++;
    continue
}

const key = `${normalize(series)}-${season}-${episode}`;

if(episodesMap.has(key)) {
    duplicates++;
    continue;
}


episodesMap.set(key,{series,season,episode,title,airDate});
corrected++


}




const episodes = [...episodesMap.values()];

let csvOutput = "SeriesName, SeasonNumber, EpisodeNumber, EpisodeTitle, AirDate\n"

for(let ep of episodes){
    csvOutput += ` ${ep.series}, ${ep.season}, ${ep.episode}, ${ep.title}, ${ep.airDate}\n`;
}

fs.writeFileSync("episodes_clean.csv", csvOutput);


const report = `
data quality report

total input records: ${totalInput}
total output records: ${episodes.length}
discarded entries: ${discarded}
corrected entries ${corrected}
duplicates detected: ${duplicates}

## Deduplication Strategy

Episodes are considered duplicates when they have the same
Series Name, Season Number and Episode Number.


`
fs.writeFileSync("report.md", report)