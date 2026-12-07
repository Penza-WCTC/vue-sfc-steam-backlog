<script>
import BacklogCollection from './models/BacklogCollection.js';

import Album from './models/Album.js';
import Book from './models/Book.js';
import Game from './models/Game.js';
import ReviewCollection from './models/ReviewCollection.js';
import FirebaseMediaCollection from './firebase/FirebaseMediaCollection.js';
import Media from './models/Media.js';


export default {
    name: 'App',

    data: function () {
        return {
            reviewData: [
                {
                    ratingNumber: 1,
                    completion: 'Game got too repetitive',
                    review: 'too many machines to build. would not build again. too many machines to build. would not build again. too many machines to build. would not build again.',
                    reviewedMedia: new Game("Factorio", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/427520/ab9a2df0a77caebde20dc45adc021de8cdcf7cc5/header.jpg?t=1792752343", ["Casual", "Indie", "Simulation", "Strategy"], "Factorio is a game about building and creating automated factories to produce items of increasing complexity, within an infinite 2D world. Use your imagination to design your factory, combine simple elements into ingenious structures, and finally protect it from the creatures who don't really like you.", 88),
                    userId: '76561198449377399',
                    userName: 'chromokiz',
                    communityVote: 10,
                    editing: false
                },

                {
                    ratingNumber: 4,
                    completion: 'Finished main quest',
                    review: "I really like how you can build your own base. I think that it's neat that you can build any way you want. I wish the tutorial was more robust. I like it more then Satisfactory. Here are more test words to make this review longer then the last.",
                    reviewedMedia: new Game("Factorio", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/427520/ab9a2df0a77caebde20dc45adc021de8cdcf7cc5/header.jpg?t=1792752343", ["Casual", "Indie", "Simulation", "Strategy"], "Factorio is a game about building and creating automated factories to produce items of increasing complexity, within an infinite 2D world. Use your imagination to design your factory, combine simple elements into ingenious structures, and finally protect it from the creatures who don't really like you.", 88),
                    userId: '76561199086724709',
                    userName: 'FranksSinatra',
                    communityVote: 4,
                    editing: false
                },

                {
                    ratingNumber: 4,
                    completion: 'Fully Completed',
                    review: "This game was really cool. One of the best dark fantasy RPGs. It is brutal, random, and unforgiving, but absolutely worth every minute of your time. The story, lore, and overall experience will stick with me for a long time.",
                    reviewedMedia: new Game("ENDER LILIES: Quietus of the Knights", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1369630/header.jpg?t=1788931074", ["Action", "Indie", "RPG"], "ENDER LILIES is a dark fantasy 2D action RPG about unraveling the mysteries of a destroyed kingdom. On this sorrowful journey, encounter horrific enemies against whom a moment of inattention could be fatal. Overcome these hardships and seek the truth with the help of fallen knights.", 38),
                    userId: '123123123123123123',
                    userName: 'testUser',
                    communityVote: 4,
                    editing: false
                },

                {
                    ratingNumber: 2,
                    completion: 'Game was boring',
                    review: "Core Keeper combines many gameplay elements from different genres in one game. That makes it a lot of fun and keeps you hooked. Unfortunately, in the endgame you notice that all these different areas ultimately lead nowhere. One example is the automation with conveyor belts. What do I actually need thousands of resources for that I produce there through automation? They pile up by the thousands in the box and barely help you in the further course of the game. The automated farms are fun, but in the end they aren't really needed.",
                    reviewedMedia: new Album("Black Elvis", "https://is1-ssl.mzstatic.com/image/thumb/Music123/v4/0d/1d/3f/0d1d3f70-63ed-d13f-c94d-e81171e59532/886447096628.jpg/100x100bb.jpg", ["Hip Hop / Rap"], "Black Elvis/Lost in Space (1999) is an album by underground hip-hop pioneer Kool Keith, released under his Black Elvis persona. The album blends experimental hip-hop, futuristic production, eccentric storytelling, and surreal humor.", "Kool Keith", "LP"),
                    userId: '123123123123123123',
                    userName: 'testUser',
                    communityVote: 4,
                    editing: false
                }

            ],

            allData: [new Media("loading...","","","")],
        }
    },

    computed: {
        fullLibrary() {
            return BacklogCollection(this.allData);
        },

        reviewList(){
            return ReviewCollection(this.reviewData);
        }
    },

    mounted: function(){
        FirebaseMediaCollection.fullBacklog(this.allData)
    }
}
</script>

<template>

    <body class="bg-secondary-subtle">
        <nav class="navbar bg-primary mb-4">
            <div class="container">
                <router-link class="navbar-brand" to="/">
                    <img src="./images/Logo v1.png" alt="Logo" width="30" height="24"
                        class="d-inline-block align-text-top">
                </router-link>
                <div class="justify-content-end">
                    <router-link to="/create">
                        <p class="text-black">Create</p>
                    </router-link>
                    
                    <router-link to="/profile">
                        <p class="text-black">Profile</p>
                    </router-link></div>
            </div>
        </nav>

        <div class="container-fluid">
            <router-view :review-list="reviewList" :full-library="fullLibrary"/>
        </div>

        <footer class="d-flex justify-content-center bg-secondary pt-2 mt-5">
            <p>
                Steam Backlog - Kyle Penza <i class="bi bi-c-circle"></i>2025
            </p>
        </footer>
    </body>

</template>

<style scoped></style>
