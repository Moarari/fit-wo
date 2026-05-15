input.onGesture(Gesture.Shake, function () {
    kroky += 1
    timer = 0
})
let timer = 0
timer = 0
let kroky = 0
basic.forever(function () {
    basic.pause(1000)
    timer += 1
})
basic.forever(function () {
    basic.showNumber(kroky)
    if (timer > 3600) {
        music.play(music.tonePlayable(262, music.beat(BeatFraction.Double)), music.PlaybackMode.UntilDone)
        timer = 0
    }
})
