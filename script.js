let buttons = document.querySelectorAll("button")
let mode = "X"
buttons.forEach(button => {
    button.addEventListener("click", function (e) {
        if (mode === "X") {
            e.target.innerText = mode
            mode = "0"
        } else if (mode === "0") {
            e.target.innerText = mode
            mode = "X"
        }

        let algo = ""
        buttons.forEach(btn => {
            if (btn.innerText) {
                algo += btn.innerText
            }
            else {
                algo += ""
            }
        })


        console.log(algo)

        if (algo[0] == "X" && algo[1] == "X" && algo[2] == "X") {
            alert("X yutdi")
        }
        else if (algo[0] == "0" && algo[1] == "0" && algo[2] == "0") {
            alert("0 yutdi")
        }
        if (algo[3] == "X" && algo[4] == "X" && algo[5] == "X") {
            alert("X yutdi")
        }
        else if (algo[3] == "0" && algo[4] == "0" && algo[5] == "0") {
            alert("0 yutdi")
        }
        if (algo[6] == "X" && algo[7] == "X" && algo[8] == "X") {
            alert("X yutdi")
        }
        else if (algo[6] == "0" && algo[7] == "0" && algo[8] == "0") {
            alert("0 yutdi")
        }
        if (algo[0] == "0" && algo[3] == "0" && algo[6] == "0") {
            alert("0 yutdi")
        }
        else if (algo[0] == "X" && algo[3] == "X" && algo[6] == "X") {
            alert("X yutdi")
        }
        if (algo[1] == "X" && algo[4] == "X" && algo[7] == "X") {
            alert("X yutdi")
        }
        else if (algo[1] == "0" && algo[4] == "0" && algo[7] == "0") {
            alert("0 yutdi")
        }
        if (algo[2] == "X" && algo[5] == "X" && algo[8] == "X") {
            alert("X yutdi")
        }
        else if (algo[2] == "0" && algo[5] == "0" && algo[8] == "0") {
            alert("0 yutdi")
        }

        if (algo[0] == "X" && algo[4] == "X" && algo[8] == "X") {
            alert("X yutdi")
        }
        else if (algo[0] == "0" && algo[4] == "0" && algo[8] == "0") {
            alert("0 yutdi")
        }

        if (algo[6] == "0" && algo[4] == "0" && algo[2] == "0") {
            alert("0 yutdi")
        }
        else if (algo[6] == "X" && algo[4] == "X" && algo[2] == "X") {
            alert("X yutdi")
        }


    })
})