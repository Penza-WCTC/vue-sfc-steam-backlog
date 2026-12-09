<script>
import Album from '@/models/Album.js';
import Game from '@/models/Game.js';
import Book from '@/models/Book.js';

import ImageCarousel from './ImageCarousel.vue';
import SteamImage from '@/components/SteamImage.vue';
import FirebaseMediaCollection from '@/firebase/FirebaseMediaCollection.js';
import BacklogCollection from '@/models/BacklogCollection.js';

export default {
    name: "SteammCarouselHeader",

    components: {
        ImageCarousel,
        SteamImage,
    },

    props: {
        rerollsAllowed: { type: Number, default: 5 },
    },

    data: function () {
        return {
            rerollsLeft: this.rerollsAllowed + 1,

            fullLibrary: [],

            activeSelection: [{ name: "hi", imageUrl: "" }, { name: "hi", imageUrl: "" }, { name: "hi", imageUrl: "" }, { name: "hi", imageUrl: "" }, { name: "hi", imageUrl: "" }],
        };
    },

    methods: {
        getRandomGames() {
            if (this.rerollsLeft >= 1) {
                for (let i = 0; i < 5; i++) {
                    this.activeSelection[i] = this.fullLibrary.getUnseenRandom();
                }

                this.rerollsLeft--;
            }
        },

        pickForMe() {
            this.$emit('save-this-now', this.fullLibrary.getUnseenRandom());
        },

        shiftListRight() {
            const holder = this.activeSelection.shift();
            this.activeSelection.push(holder);
        },

        shiftListLeft() {
            const holder = this.activeSelection.pop();
            this.activeSelection.unshift(holder);
        }
    },

    mounted() {
        FirebaseMediaCollection.smallBacklog(BacklogCollection(this.fullLibrary), this.getRandomGames)
    },

    watch: {
        activeSelection: {
            handler(newValue, oldValue) {
                this.$emit('save-this', newValue[0]);
            },
            deep: true
        }
    },

}
</script>

<template>
    <div>
        <div v-if="fullLibrary.length < 1" class="mb-3">
            <div  class="d-flex justify-content-center">
                <h1>Welcome to my Backlog Manager!</h1>
            </div>
            <div  class="d-flex justify-content-center text-center">
                <p>I hope you like clearing a backlog as much as I do!<br>Today, I hope we can get your long list all sorted and ready to work through!<br>To start out, head up to "create", and lets whip up a list!</p>
            </div>
        </div>

        <div>
            <image-carousel>
                <template v-slot:mobile-image>
                    <steam-image :image-url="activeSelection[0].imageUrl"
                        :game-name="activeSelection[0].name"></steam-image>
                </template>
                <template v-slot:back-left>
                    <steam-image :image-url="activeSelection[3].imageUrl"
                        :game-name="activeSelection[3].name"></steam-image>
                </template>
                <template v-slot:top-left>
                    <steam-image :image-url="activeSelection[4].imageUrl"
                        :game-name="activeSelection[4].name"></steam-image>
                </template>
                <template v-slot:center>
                    <steam-image :image-url="activeSelection[0].imageUrl"
                        :game-name="activeSelection[0].name"></steam-image>
                </template>
                <template v-slot:top-right>
                    <steam-image :image-url="activeSelection[1].imageUrl"
                        :game-name="activeSelection[1].name"></steam-image>
                </template>
                <template v-slot:back-right>
                    <steam-image :image-url="activeSelection[2].imageUrl"
                        :game-name="activeSelection[2].name"></steam-image>
                </template>
            </image-carousel>
            <div class="d-flex justify-content-evenly">
                <button @click="shiftListLeft" class="button btn btn-primary"><i class="bi bi-arrow-left"></i></button>
                <button @click="getRandomGames" v-if="rerollsLeft > 0" type="button"
                    class="btn btn-success position-relative">
                    Roll All
                    <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-primary">
                        {{ rerollsLeft }}
                        <span class="visually-hidden">Re-rolls left</span>
                    </span>
                </button>
                <button @click="pickForMe" v-if="rerollsLeft == 0" type="button"
                    class="btn btn-success position-relative">
                    Pick for me
                </button>
                <button @click="shiftListRight" class="button btn btn-primary"><i
                        class="bi bi-arrow-right"></i></button>
            </div>
        </div>
    </div>
</template>