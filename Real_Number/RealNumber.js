class RealNumberDFA {
  #states = Object.freeze({
    START: "Start", // S
    SIGN: "Sign", // P1
    DOT: "Dot", //P4
    ZERO_BEFORE_DOT: "Beginning_Zero", // P2
    DIGIT: "Digit", // P3 also Final
    ZERO_AFTER_DOT: "After_Zero", // P5
    FINAL: "Final", // P3, P6
    INVALID: "Invalid", // P7
  });

  #transactions = {
    Start: {
      Sign: this.#states.SIGN,
      Zero: this.#states.ZERO_BEFORE_DOT,
      Digit: this.#states.DIGIT,
    },
    Sign: {
      Zero: this.#states.ZERO_BEFORE_DOT,
      Digit: this.#states.DIGIT,
    },
    Dot: {
      Zero: this.#states.ZERO_AFTER_DOT,
      Digit: this.#states.FINAL,
    },
    Beginning_Zero: {
      Dot: this.#states.DOT,
    },
    After_Zero: {
      Zero: this.#states.ZERO_AFTER_DOT,
      Digit: this.#states.FINAL,
    },
    Digit: {
      Digit: this.#states.DIGIT,
      Zero: this.#states.DIGIT,
      Dot: this.#states.DOT,
    },
    Final: {
      Digit: this.#states.FINAL,
      Zero: this.#states.FINAL,
    },
    Invalid: {},
  };

  #getNextState(current, type) {
    if (this.#transactions[current].hasOwnProperty(type)) {
      return this.#transactions[current][type];
    } else {
      return this.#states.INVALID;
    }
  }

  execute(alphabets) {
    let currentState = this.#states.START;

    for (let p of alphabets) {
      if (p === "+" || p === "-") {
        currentState = this.#getNextState(currentState, "Sign");
      } else if (p === "0") {
        currentState = this.#getNextState(currentState, "Zero");
      } else if (p === ".") {
        currentState = this.#getNextState(currentState, "Dot");
      } else if (
        p.charCodeAt(0) >= "1".charCodeAt(0) &&
        p.charCodeAt(0) <= "9".charCodeAt(0)
      ) {
        currentState = this.#getNextState(currentState, "Digit");
      } else {
        currentState = this.#states.INVALID;
      }
    }

    if (
      currentState === this.#states.FINAL ||
      currentState === this.#states.DIGIT ||
      currentState === this.#states.ZERO_BEFORE_DOT
    ) {
      return {
        status: true,
        message: "Valid Number",
      };
    } else {
      return {
        status: false,
        message: "Invalid Number",
      };
    }
  }
}

export default new RealNumberDFA();
