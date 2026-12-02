// Gorbert Snugglesworth, under the bed
// 5 colors: night #221C42, wood #7A583E, purple #8E64DC,
// cream #FAECC8, rose #E878A0

let palette;

function setup() {
    let canvas = createCanvas(400, 400);
    canvas.parent('mySketch');
    palette = {
        night: color(34, 28, 66),
        wood: color(122, 88, 62),
        purple: color(142, 100, 220),
        cream: color(250, 236, 200),
        rose: color(232, 120, 160)
    };
}

function draw() {
    background(palette.night);
    stroke(palette.night);
    strokeWeight(3);

    // floor boards
    fill(palette.wood);
    rect(0, 330, 400, 70);
    line(0, 362, 400, 362);
    line(120, 330, 120, 362);
    line(290, 330, 290, 362);
    line(60, 362, 60, 400);
    line(220, 362, 220, 400);
    line(350, 362, 350, 400);

    // bottom of the bed, legs and ruffle
    fill(palette.wood);
    rect(0, 0, 400, 44);
    rect(8, 44, 22, 290);
    rect(370, 44, 22, 290);
    fill(palette.rose);
    for (let x = 0; x < 400; x += 40) {
        triangle(x, 44, x + 40, 44, x + 20, 70);
    }

    // dust bunny (Kevin)
    fill(palette.cream);
    ellipse(66, 350, 46, 34);
    ellipse(52, 332, 10, 20);
    ellipse(66, 330, 10, 20);
    fill(palette.night);
    ellipse(58, 347, 5, 5);
    ellipse(73, 347, 5, 5);

    // horns
    fill(palette.cream);
    triangle(122, 172, 112, 108, 158, 150);
    triangle(278, 172, 288, 108, 242, 150);

    // feet
    fill(palette.purple);
    ellipse(150, 335, 78, 32);
    ellipse(250, 335, 78, 32);
    fill(palette.cream);
    triangle(118, 330, 126, 330, 122, 320);
    triangle(132, 326, 140, 326, 136, 316);
    triangle(260, 326, 268, 326, 264, 316);
    triangle(274, 330, 282, 330, 278, 320);

    // left arm
    fill(palette.purple);
    ellipse(88, 250, 44, 80);

    // body
    fill(palette.purple);
    ellipse(200, 235, 240, 210);

    // tuft on top
    fill(palette.purple);
    triangle(182, 136, 192, 108, 202, 134);
    triangle(198, 134, 210, 104, 218, 136);

    // spots and cheeks
    noStroke();
    fill(palette.night);
    ellipse(130, 230, 20, 16);
    ellipse(278, 248, 16, 14);
    ellipse(262, 300, 12, 10);
    fill(palette.rose);
    ellipse(150, 248, 30, 16);
    ellipse(252, 238, 30, 16);
    stroke(palette.night);
    strokeWeight(3);

    // eyes (they blink every few seconds)
    let blinking = frameCount % 180 < 8;
    drawEye(200, 192, 74, 6, blinking);
    drawEye(146, 206, 36, 3, blinking);
    drawEye(252, 186, 28, 2, blinking);

    // mouth with one fang and one snaggletooth
    fill(palette.night);
    rect(160, 252, 80, 30, 0, 0, 22, 22);
    fill(palette.rose);
    ellipse(208, 276, 30, 12);
    fill(palette.cream);
    triangle(168, 252, 182, 252, 175, 268);
    triangle(214, 252, 224, 252, 220, 262);

    // right arm holding up a sock
    fill(palette.purple);
    ellipse(314, 222, 44, 80);
    fill(palette.cream);
    rect(318, 108, 26, 64, 4);
    rect(318, 150, 50, 24, 12);
    fill(palette.rose);
    ellipse(358, 162, 16, 20);
    stroke(palette.rose);
    line(321, 118, 341, 118);
    line(321, 128, 341, 128);
    stroke(palette.night);
    fill(palette.purple);
    ellipse(322, 180, 32, 28);
}

function drawEye(x, y, size, pupil, blinking) {
    if (blinking) {
        fill(palette.purple);
        ellipse(x, y, size, size);
        line(x - size / 2 + 4, y, x + size / 2 - 4, y);
    } else {
        fill(palette.cream);
        ellipse(x, y, size, size);
        fill(palette.night);
        ellipse(x + 2, y + 3, size * 0.45, size * 0.45);
    }
}
