// Take input from user in one variable until user enters -1.
// if user enter 6 three times consuctively, win

const func1 = () => {
  let num = Number(prompt("Enter number"));
  let i = 0;
  while (num != -1) {
    // console.log("store", num);
    if (num == 6) {
      // console.log("i",i);
      i++;
      if (i == 3) {
        num = -1;
        console.log("You won!");
      }
    } else {
      i = 0;
    }
    if (i != 3) num = Number(prompt("Enter number"));
  }
  console.log("game end...");
};
// func1();

// Take three inputs from user
//Check if two consectively inputs have value of 1, declared win!
// inputs:
// 1 1 0 win
// 0 1 1 win

const func2 = () => {
  let c1 = Number(prompt("Enter a number1"));
  let c2 = Number(prompt("Enter a number2"));
  let c3 = Number(prompt("Enter a number3"));
  if (c1 == 1) {
    if (c1 == c2) {
      //Asuming c2 = 1
      console.log("You won!");
    } else {         //c2 = 0
      console.log("you lose!");
    }
  } else if (c2 == 1) {
    if (c2 == c3) {
      //Asuming c3 = 1
      console.log("you won");
    } else {
      console.log("you lose");
    }
  } else {
    console.log("you lose");
  }
};
// func2();

const test = () => {
  while (1) {
    let num = Number(prompt("enter number"));
    console.log("i = ", num);
    if (num == 10) {
      console.log("loop ends...bye");
      return 0;
    }
  }
};
test();

