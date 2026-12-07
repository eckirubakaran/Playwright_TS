// Callback functions are functions that are passed as arguments to other functions and Run after the outer function has completed its execution. They are often used for asynchronous operations, event handling, and to customize the behavior of functions.



// function runTest(testName: string, testSteps: () => void) {
//   console.log("Starting: " + testName);
//   testSteps();
//   console.log("Finished: " + testName);
// }

// // TODO: call runTest with the name "Login test"
// // and a callback that prints "Entering username" and "Clicking login"


// function testSteps() {
//     console.log("Entering username");
//     console.log("Clicking login");
// }
// runTest("Login test",testSteps)



function runTest(testName: string, testSteps: (name: string) => void) {
  console.log("Starting: " + testName);
  testSteps(testName);    // pass the name into the callback
  console.log("Finished: " + testName);
}


function testSteps(name:string){
    console.log("Running steps for " + name);
}

runTest("Login test",testSteps)

// TODO: call runTest with "Login test" and a callback
// that prints: "Running steps for Login test"
// (use the name that the callback receives, don't type it again!)


function checkResult(actual: number, expected: number, onCheck: (passed: boolean) => void) {
  const passed = actual === expected;
  onCheck(passed);
}
function onCheck(passed: boolean) {
  if (passed) {
    console.log("PASS");
  } else {
    console.log("FAIL");
  }
}

checkResult(5, 5, onCheck);


// TODO: call checkResult with actual = 5, expected = 5
// and a callback that prints "PASS" if passed is true,
// otherwise prints "FAIL"


