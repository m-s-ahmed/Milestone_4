// problem:02

function onlyCharacter(str) {
  if (typeof str !== "string") {
    return "Invalid";
  }
  let splitSen = str.split(" ").join("");
  let completeOutput = splitSen.toUpperCase();
  return completeOutput;
}

// console.log(onlyCharacter(["hack", "me"]));
