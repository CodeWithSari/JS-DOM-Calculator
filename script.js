
    let output = document.getElementById("result");

    function displayNumber(num) {
      output.value += num;
    }

    function clearText() {
      output.value = "";
    }

    function lastDigit() {
      output.value = output.value.slice(0, -1);
    }

    function calculation() {
      try {
        output.value = eval(output.value);
      } catch {
        output.value = "Error";
      }
    }
  