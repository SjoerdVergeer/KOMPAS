basic.forever(function () {
    let de_waarde_van_het_kompas = 0
    if (de_waarde_van_het_kompas < 135) {
        basic.showArrow(ArrowNames.West)
    } else if (de_waarde_van_het_kompas < 225) {
        basic.showArrow(ArrowNames.South)
    } else if (de_waarde_van_het_kompas < 315) {
        basic.showArrow(ArrowNames.East)
    } else if (de_waarde_van_het_kompas < 45 || de_waarde_van_het_kompas > 315) {
        basic.showArrow(ArrowNames.North)
    }
})
