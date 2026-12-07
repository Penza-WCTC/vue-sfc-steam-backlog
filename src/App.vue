<script>
import BacklogCollection from './models/BacklogCollection.js';

import Album from './models/Album.js';
import Book from './models/Book.js';
import Game from './models/Game.js';
import ReviewCollection from './models/ReviewCollection.js';
import FirebaseMediaCollection from './firebase/FirebaseMediaCollection.js';
import Media from './models/Media.js';
import FirebaseReviewCollection from './firebase/FirebaseReviewCollection.js';
import Review from './models/Review.js';


export default {
    name: 'App',

    data: function () {
        return {
            reviewData: [new Review(1, "", "", new Media("loading...","","",""), 1, "loading...")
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
        FirebaseReviewCollection.allReviews(this.reviewData)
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
