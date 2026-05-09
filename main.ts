function CreateInstructions () {
    game.setDialogFrame(img`
        ..bbabbaabbaabbaabbbbb..
        .bddbaddbaddbaddbabbddb.
        addddbaddbaddbaddbadddda
        addddbbaabbaabbaabbdddda
        abddb11111111111111bddba
        bbab1111111111111111bbab
        babb1111111111111111badb
        abda1111111111111111adda
        adda1111111111111111adba
        bdab1111111111111111bbab
        babb1111111111111111badb
        abda1111111111111111adda
        adda1111111111111111adba
        bdab1111111111111111bbab
        babb1111111111111111badb
        abda1111111111111111adda
        adda1111111111111111adba
        bdab1111111111111111bbab
        babb1111111111111111babb
        abddb11111111111111bddba
        addddbbaabbaabbaabbdddda
        addddabddabddabddabdddda
        .addbbabddabddabddabdda.
        ..aaabbaabbaabbaabbaaa..
        `)
    game.showLongText("Oh no!", DialogLayout.Bottom)
    game.showLongText("It seems you've been trapped in a dungeon.", DialogLayout.Full)
    game.showLongText("The only way to get out is to collect all 13 ghost cookies.", DialogLayout.Full)
    game.showLongText("Make sure to avoid all monkeys! Two hits and you're a gonner!", DialogLayout.Full)
    game.showLongText("GOOD LUCK!!!", DialogLayout.Full)
}
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.doorOpenSouth, function (sprite, location) {
    if (info.score() == 13) {
        music.stopAllSounds()
        music.play(music.melodyPlayable(music.magicWand), music.PlaybackMode.UntilDone)
        effects.confetti.endScreenEffect()
        game.gameOver(true)
    } else {
        tiles.placeOnRandomTile(mySprite, sprites.dungeon.floorDarkDiamond)
        game.setDialogFrame(img`
            ..bbabbaabbaabbaabbbbb..
            .bddbaddbaddbaddbabbddb.
            addddbaddbaddbaddbadddda
            addddbbaabbaabbaabbdddda
            abddb11111111111111bddba
            bbab1111111111111111bbab
            babb1111111111111111badb
            abda1111111111111111adda
            adda1111111111111111adba
            bdab1111111111111111bbab
            babb1111111111111111badb
            abda1111111111111111adda
            adda1111111111111111adba
            bdab1111111111111111bbab
            babb1111111111111111badb
            abda1111111111111111adda
            adda1111111111111111adba
            bdab1111111111111111bbab
            babb1111111111111111babb
            abddb11111111111111bddba
            addddbbaabbaabbaabbdddda
            addddabddabddabddabdddda
            .addbbabddabddabddabdda.
            ..aaabbaabbaabbaabbaaa..
            `)
        game.showLongText("You still need to collect the remaining ghost cookies to leave!", DialogLayout.Bottom)
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile`, function (sprite, location) {
    tiles.setTileAt(location, assets.tile`baseTransparency16`)
    info.changeScoreBy(1)
})
function MakePlayerAni () {
    if (controller.anyButton.isPressed()) {
        animation.runImageAnimation(
        mySprite,
        assets.animation`turner ani ud`,
        200,
        true
        )
    } else {
        animation.stopAnimation(animation.AnimationTypes.All, mySprite)
    }
}
info.onScore(13, function () {
    music.stopAllSounds()
    music.play(music.stringPlayable("E D E D E D E D ", 370), music.PlaybackMode.LoopingInBackground)
    game.setDialogFrame(img`
        ..bbabbaabbaabbaabbbbb..
        .bddbaddbaddbaddbabbddb.
        addddbaddbaddbaddbadddda
        addddbbaabbaabbaabbdddda
        abddb11111111111111bddba
        bbab1111111111111111bbab
        babb1111111111111111badb
        abda1111111111111111adda
        adda1111111111111111adba
        bdab1111111111111111bbab
        babb1111111111111111badb
        abda1111111111111111adda
        adda1111111111111111adba
        bdab1111111111111111bbab
        babb1111111111111111badb
        abda1111111111111111adda
        adda1111111111111111adba
        bdab1111111111111111bbab
        babb1111111111111111babb
        abddb11111111111111bddba
        addddbbaabbaabbaabbdddda
        addddabddabddabddabdddda
        .addbbabddabddabddabdda.
        ..aaabbaabbaabbaabbaaa..
        `)
    game.showLongText("You've collected them all. Now quickly, find the exit!", DialogLayout.Bottom)
    info.startCountdown(20)
})
info.onCountdownEnd(function () {
    DestroyPlayer()
})
info.onLifeZero(function () {
    DestroyPlayer()
})
function MakePlayer () {
    mySprite = sprites.create(assets.image`turner`, SpriteKind.Player)
    mySprite.setPosition(74, 89)
    controller.moveSprite(mySprite)
    mySprite.changeScale(0.000001, ScaleAnchor.Middle)
    mySprite.setScale(0.97, ScaleAnchor.Middle)
    info.setLife(2)
}
function MakeMonkey () {
    myEnemy = sprites.create(img`
        . . . . f f f f f . . . . . . . 
        . . . f e e e e e f . . . . . . 
        . . f d d d d e e e f . . . . . 
        . c d f d d f d e e f f . . . . 
        . c d f d d f d e e d d f . . . 
        c d e e d d d d e e b d c . . . 
        c d d d d c d d e e b d c . f f 
        c c c c c d d d e e f c . f e f 
        . f d d d d d e e f f . . f e f 
        . . f f f f f e e e e f . f e f 
        . . . . f e e e e e e e f f e f 
        . . . f e f f e f e e e e f f . 
        . . . f e f f e f e e e e f . . 
        . . . f d b f d b f f e f . . . 
        . . . f d d c d d b b d f . . . 
        . . . . f f f f f f f f f . . . 
        `, SpriteKind.Enemy)
    myEnemy.follow(mySprite, 30)
    myEnemy.setScale(0.97, ScaleAnchor.Middle)
    animation.runImageAnimation(
    myEnemy,
    [img`
        . . . . . . . f f f f f . . . . 
        . . . . . . f e e e e e f . . . 
        . . . . . f e e e d d d d f . . 
        . . . . f f e e d f d d f d c . 
        . . . f d d e e d f d d f d c . 
        . . . c d b e e d d d d e e d c 
        f f . c d b e e d d c d d d d c 
        f e f . c f e e d d d c c c c c 
        f e f . . f f e e d d d d d f . 
        f e f . f e e e e f f f f f . . 
        f e f f e e e e e e e f . . . . 
        . f f e e e e f e f f e f . . . 
        . . f e e e e f e f f e f . . . 
        . . . f e f f b d f b d f . . . 
        . . . f d b b d d c d d f . . . 
        . . . f f f f f f f f f . . . . 
        `,img`
        . . . . . . . f f f f f . . . . 
        . . . . . . f e e e e e f . . . 
        . . . . . f e e e d d d d f . . 
        . . . . . f e e d f d d f d c . 
        . . . . f f e e d f d d f d c . 
        . . . f d d e e d d d d e e d c 
        . . . c d b e e d d c d d d d c 
        f f . c d b e e e d d c c c c c 
        f e f . c f f e e e d d d d f . 
        f e f . f e e e e f f f f f f . 
        f e f f e e e e e e e f f f f . 
        . f f e e e e f e f d d f d d f 
        . . f e e e e f e f b d f b d f 
        . . f e f f f f f f f f f f f f 
        . . f d d c f . . . . . . . . . 
        . . f f f f . . . . . . . . . . 
        `,img`
        . . . . . . . f f f f f . . . . 
        . . . . . . f e e e e e f . . . 
        . . . . f f e e e d d d d f . . 
        . . . f d d e e d d d d d d c . 
        . . . c d b e e d f d d f d c . 
        f f . c d b e e d f d d f d d c 
        f e f . c f e e d d d d e e d c 
        f e f . . f e e e d c d d d d c 
        f e f . . f f e e e d c c c f . 
        f e f . f e e e e f f f f f . . 
        . f f f e e e e e e e f . . . . 
        . . f e e e e f e e f e f f . . 
        . . f e e e f f f e e f f e f . 
        . f b f f f f f f c d d b d d f 
        . f d d c f . . f d d d c d d f 
        . . f f f . . . f f f f f f f . 
        `,img`
        . . . . . . . f f f f f . . . . 
        . . . . f f f e e e e e f . . . 
        . . . f d d e e e e d d d f . . 
        . . . c d b e e e d d d d d c . 
        . . . c d b e e d d d d d d c . 
        . f f . c f e e d f d d f d d c 
        f e f . . f e e d f d d f d d c 
        f e f . . f e e d d d d e e d c 
        f e f . . f f e e d c d d d f . 
        f e f . f e e e e e d f f f . . 
        . f f f e e e e e e e f . . . . 
        . . f f b e e e e e f f . . . . 
        . . f f d d c e e f f e f . . . 
        . . . . f f f c d d b d d f . . 
        . . . . . f f d d d c d d f . . 
        . . . . . . f f f f f f f . . . 
        `,img`
        . . . . . . . f f f f f . . . . 
        . . . . . . f e e e e e f . . . 
        . . . . . f e e e d d d d f . . 
        . . . . f f e e d f d d f d c . 
        . . . f d d e e d f d d f d c . 
        . . . c d b e e d d d d e e d c 
        . . . c d b e e d d c d d d d c 
        . . . . c f e e e d d c c c c c 
        . . . . . f f e e e d d d d f . 
        . . . . f e e e e f f f f f . . 
        f f . f e e e e e e f f . . . . 
        f e . f e e f e e f e e f . . . 
        f e . f e e e f e e f e e f . . 
        f e f f e f b b f b d f d b f . 
        f f f f e b d d f d d f d d f . 
        . f f f f f f f f f f f f f . . 
        `],
    500,
    true
    )
    tiles.placeOnRandomTile(myEnemy, sprites.dungeon.floorDark3)
    scene.cameraFollowSprite(mySprite)
}
function DestroyPlayer () {
    music.stopAllSounds()
    music.play(music.melodyPlayable(music.pewPew), music.PlaybackMode.UntilDone)
    sprites.destroy(mySprite, effects.spray, 500)
    game.setGameOverEffect(false, effects.splatter)
    game.gameOver(false)
    game.setGameOverMessage(false, "GAME OVER!")
}
function HurtPlayer () {
    sprites.destroy(myEnemy)
    music.play(music.melodyPlayable(music.thump), music.PlaybackMode.UntilDone)
    info.changeLifeBy(-1)
    mySprite.startEffect(effects.spray, 1000)
    mySprite.sayText("Owch!", 500, false)
    pause(200)
    effects.clearParticles(mySprite)
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    HurtPlayer()
    if (true) {
        MakeMonkey()
    }
})
let myEnemy: Sprite = null
let mySprite: Sprite = null
CreateInstructions()
music.play(music.stringPlayable("E B C5 A B G A F ", 100), music.PlaybackMode.LoopingInBackground)
tiles.setCurrentTilemap(tilemap`level1`)
MakePlayer()
MakePlayerAni()
MakeMonkey()
