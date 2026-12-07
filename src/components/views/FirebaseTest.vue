<script>
import Game from "@/models/Game";
import { onSnapshot, addDoc } from "firebase/firestore"
import { db, mediaCollection, reviewCollection } from "@/firebase/index"

export default {
    name: "FirebaseTest",
    data: function () {
        return { mediaCollection: [], }
    },
    methods: {
        loadRecords() {
            onSnapshot(mediaCollection, (querySnapshot) => {
                this.mediaCollection = []

                querySnapshot.forEach(doc => {
                    this.mediaCollection.push(doc.data())
                })
            })
        },
        testAddRecords() {
            const objToSubmit = new Game("Factorio", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/427520/ab9a2df0a77caebde20dc45adc021de8cdcf7cc5/header.jpg?t=1792752343", ["Casual", "Indie", "Simulation", "Strategy"], "Factorio is a game about building and creating automated factories to produce items of increasing complexity, within an infinite 2D world. Use your imagination to design your factory, combine simple elements into ingenious structures, and finally protect it from the creatures who don't really like you.", 88).toFirestore()
            addDoc(mediaCollection, objToSubmit)
        }
    },
    mounted: function () {
        this.loadRecords()
    }
}
</script>

<template>

    <div>

        <h1>hi</h1>

        <div v-for="record in mediaCollection">
            <p> {{ record }} </p>
        </div>

        <button v-on:click="testAddRecords"></button>

    </div>

</template>