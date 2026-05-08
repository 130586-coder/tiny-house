radio.setGroup(1)

let huidigeTemp = 0
let gewensteTemp = 20

let error = 0
let integrator = 0
let output = 0

// 🔧 iets rustiger PID (voorkomt volle blokken)
let Kp = 3
let Ki = 0.1

let scherm = 0
let ontvangen = false  // 👈 check of we data krijgen

basic.showString("M2")

// 🔧 instellen gewenste temperatuur
input.onButtonPressed(Button.A, function () {
    gewensteTemp -= 1
    basic.showNumber(gewensteTemp)
})

input.onButtonPressed(Button.B, function () {
    gewensteTemp += 1
    basic.showNumber(gewensteTemp)
})

// 🔄 wisselen scherm
input.onButtonPressed(Button.AB, function () {
    scherm += 1
    if (scherm > 2) {
        scherm = 0
    }
})

// 📡 ontvangen temperatuur
radio.onReceivedValue(function (name, value) {
    if (name == "temp") {
        huidigeTemp = value
        ontvangen = true
    }
})

basic.forever(function () {

    // ❌ geen signaal ontvangen
    if (!ontvangen) {
        basic.showString("NO")
        return
    }

    // 🔥 fout (verschil)
    error = gewensteTemp - huidigeTemp

    // 🧠 simpele integrator
    integrator += error
    integrator = Math.constrain(integrator, -50, 50)

    // ⚙️ PID-achtig signaal
    output = Kp * error + Ki * integrator
    output = Math.constrain(output, 0, 100)

    // 👇 WEERGAVE
    if (scherm == 0) {
        basic.showNumber(huidigeTemp)   // 🌡️ huidige temp
    } else if (scherm == 1) {
        basic.showNumber(gewensteTemp) // 🎯 gewenste temp
    } else {
        led.plotBarGraph(output, 100)  // 📊 verwarming
    }

    basic.pause(500)
})