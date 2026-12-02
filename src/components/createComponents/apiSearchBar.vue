<script>
import Game from '@/models/Game';



export default {
    name: "API Searchbar",

    methods: {

        //make this one promise chain .then .then ykwim
        sendSearch() {
            const fullResults = [new Game("Factorio", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/427520/ab9a2df0a77caebde20dc45adc021de8cdcf7cc5/header.jpg?t=1792752343", ["Casual", "Indie", "Simulation", "Strategy"], "Factorio is a game about building and creating automated factories to produce items of increasing complexity, within an infinite 2D world. Use your imagination to design your factory, combine simple elements into ingenious structures, and finally protect it from the creatures who don't really like you.", 88),
            ]

            this.$emit('searchResults', fullResults)
        },

        emitSearching() {
            this.$emit('searching')
        },
    }
}
</script>

<template>
    <form class="row mt-3" @submit.prevent="sendSearch()">
        <div class="col-9">
            <input type="text" aria-label="Searchbar" class="form-control">
        </div>
        <div class="col">
            <button class="btn btn-success" type="submit" v-on:click="emitSearching()">Search!</button>
        </div>
    </form>
</template>