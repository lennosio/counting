let getal = 0
basic.forever(function () {
    for (let index = 0; index < 1e+53; index++) {
        getal += 1
        basic.pause(1000)
    }
})
basic.forever(function () {
    for (let index = 0; index < 1e+48; index++) {
        basic.showNumber(getal)
    }
})
