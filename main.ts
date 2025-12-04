enum RadioMessage {
    message1 = 49434,
    love = 42380
}
let score = 0
input.onButtonPressed(Button.A, function () {
    if (input.buttonIsPressed(Button.B)) {
        score += 10
    }
    basic.showString("" + (score))
    music.play(music.stringPlayable("C5 B G A G G B C5 ", 230), music.PlaybackMode.UntilDone)
    PlanetX_Display.showUserNumber(2, score)
})
