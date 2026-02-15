# Real Number DFA
This is a basic/minimal implementation of DFA (State Machine) to matching real number. Developed for learning purpose only. Deu to that we have ignored lot of valid cases. 
- The `RealNumber.js` file contains the implementation of the DFA.
- The `RealNumber_Test.js` file contains some test case to validate the implementation.



## DFA Diagram
![DFA to match real number](./DFA_for_real_number.drawio.png)


We intentionally ignore some case. So the following numbers will be invalid in our implementation:

- 0.0
- +0
- -0
- 2.0
- 4.00

We also consider the P3, P6 and P2 are final state (In the diagram the P2 is not shown as the final state)

## Implementation

The `states` enum contains all the available states. The `transactions` object is a truth table of state change. Each property of `transactions` object is a state and each property of those states are alphabet/symbol (input).

Thats why the `Zero` appeared as property of inner/nested objects but not as direct property of `transactions` object. The `Beginning_Zero` and `After_Zero` is a state. It's use to differenciate the zeros (0) that appear before the floating point and after the floating point. Because we are not considering that the `23.0` as valid. Because `23.0` is same as `23`.

Transactions truth table:

|  States/Input  |   +/-   |         0       |  .  |  1/9  |
|----------------|---------|-----------------|-----|-------|
|          START |  SIGN   | ZERO_BEFORE_DOT |     | DIGIT |
|           SIGN |         | ZERO_BEFORE_DOT |     | DIGIT | 
|            DOT |         | ZERO_AFTER_DOT  |     | FINAL |
|ZERO_BEFORE_DOT |         |                 | DOT |       |
| ZERO_AFTER_DOT |         | ZERO_AFTER_DOT  |     | FINAL |
|          DIGIT |         | DIGIT           | DOT | DIGIT |
|          FINAL |         | FINAL           |     | FINAL |
