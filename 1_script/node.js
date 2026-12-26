let adj = Math.floor(Math.random()* (3-1+1) + 1);
let adjective = {
    1:"Crazy",
    2:"Amazing",
    3:"Fire"
}
let shop_n = Math.floor(Math.random()* (3-1+1) + 1);
let Shop_Name = {
    1:"Engine",
    2:"Foods",
    3:"garments"
}
let Another_W = Math.floor(Math.random()* (3-1+1) + 1);
let Another_Word = {
    1:"Bros",
    2:"Limited",
    3:"Hub"
}

console.log(`${adjective[adj]} ${Shop_Name[shop_n]} ${Another_Word[Another_W]}`)
