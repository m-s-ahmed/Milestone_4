// problem:03

function bestTeam(player1, player2) {
  if (typeof player1 !== "object") {
    return "Invalid";
  } else if (typeof player2 !== "object") {
    return "Invalid";
  }

  const p1sum = player1.foul + player1.cardY + player1.cardR;
  const p2sum = player2.foul + player2.cardY + player2.cardR;

  if (p1sum < p2sum) {
    return player1.name;
  } else if (p1sum === p2sum) {
    return "Tie";
  } else return player2.name;
}

// console.log(
//   bestTeam({ name: "Germany", foul: 10, cardY: 1, cardR: 1 }, "France")
// );
