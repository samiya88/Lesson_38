//5
let Q = "Javascript"
let N = ""
for (let I = Q.length - 1; I >= 0; I--) {
    N = N + Q[I]
}

console.log(N)

//6
function getStringStars(f, q) {
    let r = ""
    for (let t = 0; t < f.length; t++) {
        r = r + f[t]
        if (t < f.length - 1) {
            for (let w = 0; w < q; w++) {
                r = r + "*"
            }
        }
    }
    return r
}
let natija = getStringStars("ABC",2)
console.log(natija)

//7
let k = "Javascript 38"
let m = 0
for (let g of k) {
    if (!isNaN(g) && g !== " ") {
        m = m + 1
    }
}
console.log(m)

//8
function raqamlarSoni(K4) {
    let L = 0

    for (let M of K) {
        if (!isNaN(M) && M !== " ") {
            L = L + 1;
        }
    }
    return L
}
let matn1 = "Javascript 2026"
console.log(raqqamlarSoni(matn1))

//9
function harflar(N) {
    let O = ""

    for (let P = 0; P < N.length; P++) {
        O = O + N[P].toLowerCase()
    }
    return O
}
let matn2 = "JAVASCRIPT"
console.log(harflar(matn2))

//10
function harf(Q) {
    let R = ""

    for (let S = 0; S < Q.length; S++) {
        let joriyHarf = Q[S]
        if (joriyHarf >= 'a' && joriyHarf <= 'z') {
            R = R + joriyHarf.toUpperCase()
        } 
        else if (joriyHarf >= 'A' && joriyHarf <= 'Z') {
            R = R + joriyHarf.toLowerCase()
        } 
        else {
            R = R + joriyHarf
        }
    }
    return R
}
let matn3 = "JaVaScrIPT 123"
console.log(harf(matn3))

