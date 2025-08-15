// Problem-01:

function totalFine(fare) {
  if (typeof fare !== "number" || fare <= 0) {
    return "Invalid";
  }
  let sc = fare * 0.2;
  const fine = fare + sc + 30;
  return fine;
}

// console.log("Fine=", totalFine(552));