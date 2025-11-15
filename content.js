var a = document.getElementsByTagName("a");
for (var i = 0; i < a.length; i++) {
    var random = Math.floor((Math.random() * 4) +1);
    if (random == 2) {
    a[i].href = "https://www.youtube.com/watch?v=xvFZjo5PgG0" 
    }
}
//Hi :D