var url = "https://raw.githubusercontent.com/b-mcavoy/datasets/refs/heads/main/Culture%20%26%20Entertainment/RollingStone_%20500%20Albums.csv"
const artists = getColumn (url, 4);
const albumRank = getColumn (url, 1);
const year = getColumn (url, 2);
const album = getColumn (url, 3);
const genre = getColumn (url, 5);

// this function returns a list of albums in the top 500 by an artist
//artist {artist} is what you enter to find albums
function getAlbums(artist) {
var albums = [];
for (var i = 0; i < year.length; i++){
    if(artists[i].includes(artist)){
        albums.push(album[i]);
    }
}
return albums;
}console.log(getAlbums("Radio"))
  
//this find the alnbums in the most popular genre
function mostgenre(){
var raregenre = ["Rock", "Pop", "Funk", "Hip Hop", "Reggae", "Blues", "Soul", "Jazz", "Country", "Electronic", "Latin"];
var genrecounts = [];

for (var i = 0; i < raregenre.length; i++){
    var count = 0;
   for(var j = 0; j < year.length; j++){
        if(genre[j].includes(raregenre[i])){
       count++
        }
    }
    genrecounts.push(count)

}


var genremost = "";
var count2 = 0;
for (var i = 0; i < genrecounts.length; i++){
   if(count2<genrecounts[i]){
        count2 = genrecounts[i]
        genremost = raregenre[i]
    }
}
return genremost;
}
console.log(mostgenre())

//Finds the latest album in the list
// creates the variable greatest
//then theres a for loop to loop through the list and update the albums if a year is greater than the latest year documented
function getLatestYear(){
var latest = year[0]
for (var i = 1; i < year.length; i++){
   if (year[i] > latest){
       latest = year[i]
   }
}
return latest
}
//  console.log(getLatestYear())
//Finds the earliest album in the list
//creates the earliest variable
//for loop to go through the whole list
// if statement to tell the loop to check if a year is less than the earliest so it can set the earliest to the newest variable
year.splice(3, 0, 20);
function getEarliestYear(){
var earliest = year[0]
for (var i = 1; i < year.length; i++){
   if (year[i] < earliest){
       earliest = year[i]
   }
}
return earliest
}
// console.log(getEarliestYear())


//finds the total sum of all the genres ranks
//takes two variables total and count
//for loop to loop through all the genres and if genre[i] includes genre
//add one to the count and add the genres rank to the total
//divide total by count and return that value
function rankingofGenres (genres){
   var total = 0;
   var count = 0
   for (var i =0; i < genre.length; i++){
     
       if (genre[i].includes(genres)){
        total += parseFloat(albumRank[i]);
        count++
       }
   }
    var average = total / count;
   return average


}
// console.log(rankingofGenres("Hip Hop"))
