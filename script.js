document.getElementById("operation_result").onclick = function () {

    let a = document.getElementById("first1").value;
    let b = document.getElementById("second2").value;

    let c;

    // Convert to numbers
    a = Number(a);
    b = Number(b);

    // Check if inputs are valid
    if (isNaN(a) || isNaN(b)) {
        c = "Помилка: введіть числа!";
    } else if (document.getElementById("plus").checked) {
        c = a + b;
    } else if (document.getElementById("minus").checked) {
        c = a - b;
    } else if (document.getElementById("div").checked) {
        if (b === 0) {
            c = "Помилка: ділення на нуль!";
        } else {
            c = a / b;
        }
    } else if (document.getElementById("mult").checked) {
        c = a * b;
    } else {
        c = "Операцію не було обрано";
    }

    document.getElementById("result").textContent = `Відповідь: ${c}`;
    document.getElementById("result").classList.add("show");
}
