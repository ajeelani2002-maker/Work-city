let money = 1000
let job = "Unemployed"
let plots = 0

player.onChat("city", function () {
    player.say("🏗️ Starting City Engine...")

    loops.pause(1000)
    buildRoadNetwork()

    loops.pause(1000)
    buildSkyscrapers()

    loops.pause(1000)
    buildHouses()

    loops.pause(1000)
    buildShops()

    loops.pause(1000)
    buildPark()

    loops.pause(1000)
    buildGovernment()

    loops.pause(1000)
    spawnSystems()

    player.say("🏙️ CITY COMPLETE!")
})


// ================= ROADS =================

function buildRoadNetwork() {
    for (let i = -50; i <= 50; i += 10) {

        blocks.fill(
            GRAY_CONCRETE,
            pos(-50, 0, i),
            pos(50, 0, i + 2),
            FillOperation.Replace
        )

        blocks.fill(
            GRAY_CONCRETE,
            pos(i, 0, -50),
            pos(i + 2, 0, 50),
            FillOperation.Replace
        )
    }
}


// ================= SKYSCRAPERS =================

function buildSkyscrapers() {
    for (let i = 0; i < 6; i++) {
        let x = -40 + i * 15
        let z = -30

        blocks.fill(
            GLASS,
            pos(x, 0, z),
            pos(x + 8, 20, z + 8),
            FillOperation.Hollow
        )

        blocks.place(GLOWSTONE, pos(x + 4, 21, z + 4))
    }
}


// ================= HOUSES =================

function buildHouses() {
    for (let i = 0; i < 8; i++) {
        let x = -40 + i * 10
        let z = 20

        blocks.fill(
            BRICKS,
            pos(x, 0, z),
            pos(x + 6, 5, z + 6),
            FillOperation.Hollow
        )

        blocks.place(OAK_DOOR, pos(x + 3, 1, z))
    }
}


// ================= SHOPS =================

function buildShops() {
    for (let i = 0; i < 5; i++) {
        let x = 20
        let z = -40 + i * 10

        blocks.fill(
            PLANKS_OAK,
            pos(x, 0, z),
            pos(x + 8, 6, z + 8),
            FillOperation.Hollow
        )

        blocks.place(CRAFTING_TABLE, pos(x + 4, 1, z + 4))
    }
}


// ================= PARK =================

function buildPark() {
    blocks.fill(
        GRASS_BLOCK,
        pos(-20, 0, -20),
        pos(-5, 0, -5),
        FillOperation.Replace
    )

    for (let i = 0; i < 5; i++) {
        let x = -18 + i * 3

        blocks.place(LOG_OAK, pos(x, 1, -10))

        blocks.fill(
            LEAVES_OAK,
            pos(x - 1, 4, -11),
            pos(x + 1, 6, -9),
            FillOperation.Replace
        )
    }
}


// ================= GOVERNMENT BUILDING =================

function buildGovernment() {
    blocks.fill(
        LIGHT_BLUE_CONCRETE,
        pos(-50, 0, -50),
        pos(-35, 10, -35),
        FillOperation.Hollow
    )

    blocks.place(IRON_DOOR, pos(-43, 1, -50))
}


// ================= SYSTEMS =================

function spawnSystems() {
    spawnCars()
    spawnNPCs()
    setupEconomy()
}


// ================= CARS =================

function spawnCars() {
    for (let i = 0; i < 6; i++) {
        mobs.spawn(CHICKEN, pos(-10 + i * 3, 1, -5))
    }
}


// ================= NPCs =================

function spawnNPCs() {
    mobs.spawn(VILLAGER, pos(5, 1, 5))
    mobs.spawn(VILLAGER, pos(-5, 1, 5))
}


// ================= ECONOMY SYSTEM =================

player.onChat("job police", function () {
    job = "Police"
    money += 300
    player.say("👮 Police job +300")
})

player.onChat("job worker", function () {
    job = "Worker"
    money += 150
    player.say("👷 Worker job +150")
})

player.onChat("money", function () {
    player.say("💰 Money: " + money)
})

player.onChat("buy plot", function () {
    if (money >= 500) {
        money -= 500
        plots += 1
        player.say("🏠 Plot bought: " + plots)
    } else {
        player.say("❌ Not enough money")
    }
})

player.onChat("subway", function () {
    player.teleport(pos(0, 0, 30))
    player.say("🚇 Subway travel")
})
