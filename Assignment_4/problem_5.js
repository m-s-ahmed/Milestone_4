// problem:05

function resultReport(marks) {
  if (Array.isArray(marks) !== true) {
    return "Invalid";
  }

  let pass = [];
  let fail = [];
  let sum = 0;
  let avg;

  for (let i = 0; i < marks.length; i++) {
    if (marks[i] >= 40) {
      pass.push(marks[i]);
    } else fail.push(marks[i]);
  }

  for (let j = 0; j < marks.length; j++) {
    sum = sum + marks[j];
  }

  if (marks.length === 0) {
    avg = 0;
  } else {
    avg = Math.round(sum / marks.length);
  }

  return {
    finalScore: avg,
    pass: pass.length,
    fail: fail.length,
  };
}

// console.log(resultReport([99]));
