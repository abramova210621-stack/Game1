player.onItemInteracted(DIAMOND_PICKAXE, function () {
    castles.buildCastleWall(
    3,
    21,
    6,
    COBBLESTONE
    )
})
player.onChat("Spawn", function () {
    gameplay.setDifficulty(PEACEFUL)
    mobs.give(
    mobs.target(NEAREST_PLAYER),
    DIAMOND_PICKAXE,
    1
    )
    blocks.place(COBBLESTONE, pos(12, 12, 12))
    player.teleport(pos(12, 13, 12))
})
