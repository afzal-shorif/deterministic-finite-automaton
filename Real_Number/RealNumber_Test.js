import RealNumber from "./RealNumber.js";

export default function realNumber_Test() {
  let testCases = [
    "-",
    "-2",
    "0",
    "0.",
    "0.0",
    "+2349.2340",
    "-0.0",
    "1.0",
    "-1.0",
    "3.1415926535",
    "-2.7182818284",
    "0.000001",
    "-0.000001",
    "123456.789",
    "-987654.321",
    "1e10",
    "-1e-10",
    "6.022e23",
    "-9.109e-31",
    "1.7976931348623157e308",
    "2.2250738585072014e-308",
    "5e-324",
  ];

  console.log("Test Real Numbers: ");

  for (let x of testCases) {
    console.log("Run Test For: ", x);

    const result = RealNumber.execute(x);

    console.log("\t Response: ", result);

    if ((!isNaN(x) && result.status) || (isNaN(x) && !result.status)) {
      console.log("\t Result: \x1b[32m Passed");
    } else {
      console.log("\t Result: \x1b[31m Failed");
    }
    console.log("\x1b[0m");
  }
}

realNumber_Test();
