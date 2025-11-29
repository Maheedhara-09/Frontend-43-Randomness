var arr = [
    {
        team: "CSK",
        primary: "yellow",
        secondary: "blue"
    },
    {
        team: "RCB",
        primary: "red",
        secondary: "black"
    },
    {
        team: "MI",
        primary: "blue",
        secondary: "gold"
    },
    {
        team: "KKR",
        primary: "purple",
        secondary: "gold"
    },
    {
        team: "SRH",
        primary: "orange",
        secondary: "black"
    },
    {
        team: "PBKS",
        primary: "crimson",
        secondary: "white"
    },
];

var btn = document.querySelector("button");
var h1 = document.querySelector("h1");
var main = document.querySelector("main");

btn.addEventListener("click", function () {
    var num = Math.floor(Math.random() * arr.length);
    h1.innerHTML = arr[num].team;
    h1.style.backgroundColor = arr[num].primary;
    main.style.backgroundColor = arr[num].secondary;
});
