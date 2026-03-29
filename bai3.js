    function kiemtrabai1() {
    let kq = document.getElementById("kq");

    let chuoi = "";

    for (let i = 1; i <= 10; i++) {
        chuoi += i + " ";
    }
    kq.innerHTML = chuoi;
}
function kiemtrabai2() {
    let kq2 = document.getElementById("kq2");
    let chuoi = "";

    for (let i = 1; i <= 10; i++) {
        if (i % 2 != 0) {   
            chuoi += i + " ";
        }
    }
    kq2.innerHTML = chuoi;
}
function kiemtrabai3() {
    let kq3 = document.getElementById("kq3");
    let chuoi = "";

    for (let i = 1; i <= 10; i++) {
        if (i <5) {   
            chuoi += i + " ";
        }
    }

    kq3.innerHTML = chuoi;
}
function kiemtrabai4() {
    let kq4 = document.getElementById("kq4");
    let chuoi = "";

    for (let i = 1; i<=10 ; i++) {
        if (i === 6) {   
            chuoi += i + " ";
        }
    }
    kq4.innerHTML = chuoi;
}

function kiemtrabai5() {
    let kq5 = document.getElementById("kq5");
    let tong = 0;

    for (let i = 1; i<=10 ; i++) {
                tong += i;   // cộng dồn

    }
    kq5.innerHTML = "Tổng = " + tong;
}
function kiemtrabai6() {
    let n = Number(document.getElementById("so").value);
    let kq6 = document.getElementById("kq6");

    let tong = 1;

    for (let i = 1; i <= n; i++) {
        tong += 1 / i;
    }

    kq6.innerHTML = "Tổng = " + tong;
}
function kiemtrabai7(){
    let a = Number(document.getElementById("a").value);
     let b = Number(document.getElementById("b").value);
     let c = Number(document.getElementById("c").value);
    if (a >= b && a >= c) {
        document.getElementById("kq7").innerHTML = "a là số lớn nhất: " ;
    } 
    else if (b >= a && b >= c) {
        document.getElementById("kq7").innerHTML = "b là số lớn nhất: " ;
    } 
    else {
        document.getElementById("kq7").innerHTML = "c là số lớn nhất: " ;
    }

}   

