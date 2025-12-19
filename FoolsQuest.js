//JavaScript practice - scripting an RPG game to be coded in GML in GameMaker
console.log("FoolsQuest: Lear's Revenge (an RPG game)")

let play = prompt("Would you like to play this game? Y/N");

if (play == 'Y' || play == 'y'){
    console.log("Good, let's play!")
}
else if (play == 'N' || play == 'n'){
    console.log("Ok, see you next time!")
}
else {
    console.log("That doesn't make sense! Try again.")
}

