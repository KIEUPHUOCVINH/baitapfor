function xuLy1(){
    let span = document.getElementById("span");
     let check = span.classList.contains("ACTIVE");

    if(check == true){
        span.classList.remove("ACTIVE");
    }else{
        span.classList.add("ACTIVE");
    }
}

function xuLy2() {
    let span2 = document.getElementById("span2");
    let p = document.getElementById("p");

    if (span2.classList.contains("ACTIVE")) {
        span2.classList.remove("ACTIVE");
        p.style.display = "block";
    } else {
        span2.classList.add("ACTIVE");
        p.style.display = "none";
    }
}

let li1 = document.getElementById("li1");
let li2 = document.getElementById("li2");
let li3 = document.getElementById("li3");
let li4 = document.getElementById("li4");

function clickLi(li) {
    li.onclick = function () {
        li.classList.add("ACTIVE");
    }
}

clickLi(li1);
clickLi(li2);
clickLi(li3);
clickLi(li4);