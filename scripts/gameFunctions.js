let teams = ["Bajen", "AIK", "Vänarmo", "Mjällby", "DIF", "GAIS"]

const getRandomValue = maxNumber => Math.floor(Math.random() * maxNumber)

let homeTeam = teams[getRandomValue(teams.length)]

let remainingTeams = teams.filter(team => team !== homeTeam)

let awayTeam = remainingTeams[getRandomValue(remainingTeams.length)]

let homeTeamScore = 0;
let awayTeamScore = 0;

const gameIntroduction = () => {
    console.log("Welcome to game day 1 of All Svenska!")
    console.log(`Today ${homeTeam} play host to ${awayTeam} in a match for the ages`)
}

let teamWithBall = getRandomValue(2) === 0 ? homeTeam : awayTeam;

const gamePlay = () => {
    let eventNumber = getRandomValue(9) + 1;

    if (eventNumber === 1) {
        console.log(`Oh no! ${teamWithBall} gets a red card for a dangerous tackle!`)
    } else if (eventNumber === 2) {
        console.log(`Penalty!! ${teamWithBall} has a great chance to score!`);
        let scored = getRandomValue(4);
        if (scored === 0) {
            console.log(`Great save by the keeper! ${teamWithBall} are denied! The score remains ${homeTeam}: ${homeTeamScore}, ${awayTeam}: ${awayTeamScore}`)
        } else {
            if (teamWithBall === homeTeam) {
                homeTeamScore++
            } else {
                awayTeamScore++
            }
            console.log(`Goooaaaallll! ${teamWithBall} score from the spot! The score is ${homeTeam}: ${homeTeamScore}, ${awayTeam}: ${awayTeamScore}`)
        }
    } else if (eventNumber < 5) {
        if (teamWithBall === homeTeam) {
            homeTeamScore++
        } else {
            awayTeamScore++
        }
        console.log(`Goooaaaallll! ${teamWithBall} score from a ferocious shot! The score is ${homeTeam}: ${homeTeamScore}, ${awayTeam}: ${awayTeamScore}`)
    } else if (eventNumber < 10) {
        console.log(`Offside, just when ${teamWithBall} ere looking likely to score`)
    }

    teamWithBall = teamWithBall === homeTeam ? awayTeam : homeTeam;
}

const determineResult = () => {
    if (homeTeamScore > awayTeamScore) {
        return `${homeTeam} win at home! ${homeTeamScore} - ${awayTeamScore}`
    }
    if (awayTeamScore > homeTeamScore) {
        return `${awayTeam} win on the road`
    }
    return `It was a ${homeTeamScore} all draw!!`
}

const playMatch = () => {
    gameIntroduction()

    for (let i = 0; i < 20; i++) {
        gamePlay()
    }

    console.log(determineResult())
}


let playButton = document.querySelector(".play-game")
playButton.onclick = () => playMatch()

// let playAMatch;

// while (playAMatch !== 'n') {
//     playAMatch = prompt("Do you want to play a game? Enter 'y' for yes and 'n' for no")

//     if (playAMatch === "y") {
//         playMatch()
//     } 
// }


/*for loop runs 20 times {
Generate a Random Number between 1-20:
  if (1) 
      Red card
   else if (2)
      Penalty - rng 3/4 goal
  else if (3 or 4)
     Goal 
  else if (5 6 7 8)
      Offside
  else if ( 9 10 11 12)
     Pass goes out
 
  else 
      Lose Possession

  Swap to other team
}

compare scores 
   show winner

   if draw - 

  */
