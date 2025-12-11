//your JS code here. If required.
const inputs = document.querySelectorAll(".code");

    inputs[0].focus(); // Auto-focus first box

    inputs.forEach((input, index) => {

      input.addEventListener("input", (e) => {
        const value = e.target.value;

        // Allow only digits
        if (!/^[0-9]$/.test(value)) {
          input.value = "";
          return;
        }

        // Move to next input
        if (index < inputs.length - 1) {
          inputs[index + 1].focus();
        }
      });

      input.addEventListener("keydown", (e) => {
        if (e.key === "Backspace") {

          // If current field is empty → go back to previous
          if (input.value === "" && index > 0) {
            inputs[index - 1].focus();
            inputs[index - 1].value = "";
          }
        }
      });

    });
 