var url = "https://raw.githubusercontent.com/b-mcavoy/datasets/refs/heads/main/Culture%20%26%20Entertainment/RollingStone_%20500%20Albums.csv"
const artists = getColumn (url, 4);
const albumRank = getColumn (url, 1);
const year = getColumn (url, 2);
const album = getColumn (url, 3);
const genre = getColumn (url, 5);

function getAlbums(artist) {
var albums = [];
for (var i = 0; i < year.length; i++){
    if(artists[i].includes(artist)){
        albums.push(album[i]);
    }
}
return albums;
}
//console.log(getAlbums("Radio"))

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
console.log(genrecounts)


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