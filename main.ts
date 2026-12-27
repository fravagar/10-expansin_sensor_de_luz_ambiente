let luz = 0
let strip: neopixel.Strip = null
basic.forever(function () {
    luz = pins.analogReadPin(AnalogPin.P0)
    basic.showNumber(luz)
    if (luz < 70) {
        basic.showIcon(IconNames.Asleep)
    } else {
        basic.showIcon(IconNames.Happy)
    }
    strip = neopixel.create(DigitalPin.P16, 8, NeoPixelMode.RGB)
    strip.setBrightness(Math.constrain(luz, 0, 255))
    strip.showRainbow(1, 360)
    strip.show()
})
