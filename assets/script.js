// ============================== Task 1  ===========================
const btns = document.querySelectorAll(".cal-body button");
const screen = document.querySelector(".calc #screen p");
let num1 = '', num1Count = 0, num2Count = 0, num2 = '', opp = '', res;
btns.forEach((element) => {
    element.addEventListener("click", () => {
        if ((element.innerHTML != "Del") && (element.innerHTML != "RESET") && (element.innerHTML != "=") && (element.innerHTML != "+") && (element.innerHTML != "-") && (element.innerHTML != "X") && (element.innerHTML != "/")) {
            if (opp == '') {
                num1Count = + element.innerHTML;
                screen.innerHTML += num1Count;
                num1 = screen.innerHTML;
                console.log(`num1=${num1}`)
                console.log(`screen : ${screen.innerHTML}`)
            } else {
                num2Count = element.innerHTML;
                screen.innerHTML += num2Count;
                num2 += element.innerHTML;
                console.log(`num2=${num2}`)
                console.log(`screen : ${screen.innerHTML}`)
            }
        } else if ((element.innerHTML == "+") || (element.innerHTML == "-") || (element.innerHTML == "X") || (element.innerHTML == "/")) {
            opp = element.innerHTML;
            screen.innerHTML += opp;
            console.log(`opp=${opp}`)
            console.log(`screen : ${screen.innerHTML}`)
        }
        /*------Del------ */
        if (element.innerHTML == "Del") {
            if (screen.innerHTML == num1) {
                num1 = num1.slice(0, -1)
                screen.innerHTML = num1;
                console.log(`num1 After Del=${num1}`)
                console.log(`screen After Del: ${screen.innerHTML}`)
            } else if (screen.innerHTML == num1 + opp) {
                screen.innerHTML = num1;
                console.log(console.log(`screen After Del: ${screen.innerHTML}`))
            }
            else {
                num2 = num2.slice(0, -1);
                screen.innerHTML = num1 + opp + num2;
                console.log(`num2 After Del=${num2}`)
                console.log(`screen After Del: ${screen.innerHTML}`)
            }
        }
        /*------Reset------ */
        if (element.innerHTML == "RESET") {
            num1 = 0;
            num2 = 0;
            opp = '';
            screen.innerHTML = '';
            console.log(`num1 After Reset=${num1}`)
            console.log(`num2 After Reset=${num2}`)
            console.log(`screen After Reset: ${screen.innerHTML}`)
        }
        /*------Equal = ------ */
        if ((element.innerHTML == "=") && (num1 != '') && (num2 != '')) {
            switch (opp) {
                case "+":
                    res = parseFloat(num1) + parseFloat(num2);
                    break;
                case "-":
                    res = parseFloat(num1) - parseFloat(num2);
                    break;
                case "X":
                    res = parseFloat(num1) * parseFloat(num2);
                    break;
                case "/":
                    if (num2 != 0) {
                        res = parseFloat(num1) / parseFloat(num2);
                    }
                    else { res = 'cannot devide by Zero' }
                    break;

                default: 'Invalid Operation'
                    break;
            }
            screen.innerHTML = res;
            num1 = res;
            num2 = 0;
            console.log(res);
            console.log(`num1 after opp= ${num1}`);
        }
    })
})
console.log(`Task1 ==> Done`);
console.log("------------------------------------");
// ============================== Task 2 ============================
const mode = document.querySelector("#mode-icon");
const iconMode = document.querySelectorAll("#mode-icon img")
const content = document.querySelector("#task-two-content")

mode.addEventListener("click", () => {
    if (content.classList.contains("dark-theme")) {
        content.classList.remove("dark-theme");
        content.classList.add("light-theme");
        iconMode[0].style.display = "none";
        iconMode[1].style.display = "block";
    } else {
        content.classList.remove("light-theme");
        content.classList.add("dark-theme");
        iconMode[1].style.display = "none";
        iconMode[0].style.display = "block";
    }
})
console.log(`Task2 ==> Done`);
console.log("------------------------------------");
// ============================== Task 3 ============================
const question = document.querySelectorAll(".question-box");
const arrow = document.querySelectorAll(".question-box i");
const answer = document.querySelectorAll(".answer");

answer.forEach((element) => {
    element.style.display = "none";
})
question.forEach((e, index, ques) => {
    answer.forEach((element) => {
        element.style.display = "none";
    })
    ques[index].addEventListener("click", () => {
        if (answer[index].style.display == "none") {
            answer[index].style.display = "block";
            arrow[index].style.rotate = "180deg";
        } else {
            answer[index].style.display = "none";
            arrow[index].style.rotate = "0deg";
        }
    })
})
console.log(`Task3 ==> Done`);
console.log("------------------------------------");
// ============================== Task 4 ============================
const star = document.querySelectorAll(".stars i");
const description = document.querySelector(".description")

star.forEach((element, index) => {
    element.addEventListener("click", () => {
        star.forEach((element, index2) => {
            (index >= index2 ? element.classList.add("active") : element.classList.remove("active"))
        })
        switch (index) {
            case 0:
                description.innerHTML = "I Just Hate It 😡";
                break;
            case 1:
                description.innerHTML = "I dont Like It 😒";
                break;
            case 2:
                description.innerHTML = "It Is awesome 😌";
                break;
            case 3:
                description.innerHTML = "I Love It 😍";
                break;
        }
    })
})
console.log(`Task4 ==> Done`);
console.log("------------------------------------");
// ============================== Task 5 ============================
const tabs = document.querySelectorAll(".tabs_wrap ul li");
const male = document.querySelector(".male-tab");
const female = document.querySelector(".female-tab");

tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        tabs.forEach((tab) => {
            tab.classList.remove("active");
        })
        tab.classList.add("active");
        if (tab.classList.contains("male")) {
            female.style.display = "none";
            male.style.display = "block";
        } else if (tab.classList.contains("female")) {
            male.style.display = "none";
            female.style.display = "block";
        } else {
            female.style.display = "block";
            male.style.display = "block";
        }
    });
});
console.log(`Task5 ==> Done`);
console.log("------------------------------------");
// ============================== Task 6 ============================
const imgs = document.querySelectorAll(".small-img")
const mainImg = document.querySelector("#mainImg")
imgs.forEach((imag) => {
    imag.addEventListener("click", () => {
        mainImg.src = imag.src;
    })
})
console.log(`Task6 ==> Done`);
console.log("------------------------------------");
// ============================== Task 7 ============================
const form = document.querySelector(".form");
const inputs = document.querySelectorAll(".inputs");
const errMsg = document.querySelectorAll(".errMsg");
const check = document.querySelector("#check");
const Fname = document.querySelector("#Fname");
const email = document.querySelector("#email");
const msg = document.querySelector("#msg");

errMsg.forEach((msg) => {
    msg.innerHTML = "This Field is required";
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    inputs.forEach((input, index) => {
        if (input.value == "") {
            errMsg[index].style.display = "block";
        }
    })
    if (check.checked) {
        console.log({
            name: Fname.value,
            emaill: email.value,
            message: msg.value,
            status: true
        })
    } else {
        console.log({
            name: Fname.value,
            emaill: email.value,
            message: msg.value,
            status: false
        })
    }

})

console.log(`Task7 ==> Done`);
console.log("------------------------------------");