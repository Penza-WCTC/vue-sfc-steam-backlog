<script>
import UserMediaItemList from '../createComponents/userMediaItemList.vue';
import ApiSearchResultList from '../createComponents/apiSearchResultList.vue';
import ApiSearchBar from '../createComponents/apiSearchBar.vue';
import FirebaseMediaCollection from '@/firebase/FirebaseMediaCollection.js';
import Media from '@/models/Media.js';

export default {
    name: "CreateView",

    components: {
        ApiSearchResultList,
        ApiSearchBar,
        UserMediaItemList
    },

    data: function () {
        return {
            userTempLibrary: [new Media("Loading...","","","")],
            foundData: [],
            resultsFound: '',
            userWarned: false,
        }
    },

    methods: {
        moveThisData(objToMove) {
            this.userTempLibrary.push(objToMove)
        },
        deleteThisData(objToDelete) {
            if(!this.userWarned){
                this.userWarned = true
                alert("By clicking on this item, you are temporarly deleting it from your list. Changes don't go into effect until you have saved.")
            }else{
                this.userTempLibrary.splice((this.userTempLibrary.findIndex(o => o === objToDelete)), 1)
            }
        },
        updateList() {
            FirebaseMediaCollection.saveChanges(this.userTempLibrary)
        },
        searchStart(){
            this.resultsFound = 'pending'
        },
        manageResults(fullResults){
            console.log("fullResultsSpot", fullResults)

            if(fullResults.length <= 0){
                this.resultsFound = 'noResults'
            }else{
                this.resultsFound = 'resultsFound'

                this.foundData = [...fullResults]
            }
        },
    },

    computed: {
        // Computed properties for the API output.

        filteredResults() {
            const filteredResults = [...this.foundData]

            //figure out a way to .disable the objects rather then splicing them out

            this.userTempLibrary.forEach(result => {
                const index = filteredResults.findIndex(r => r.name == result.name && r.constructor == result.constructor)

                if (index != -1) {
                    filteredResults.splice(index, 1)
                }
            });

            return filteredResults
        }
    },

    mounted: function() {
        FirebaseMediaCollection.fullBacklog(this.userTempLibrary)
    }
}
</script>

<template>
    <div class="container">
        <div class="row">
            <div class="col-md px-3 pb-3 border border-2 g-3 bg-light rounded">
                <ApiSearchBar @searching="searchStart()" @searchResults="manageResults"></ApiSearchBar>

                <div v-if="resultsFound == 'pending'">
                    <p>Searching ...</p>
                </div>

                <div class="d-flex justify-content-center" v-if="resultsFound == 'noResults'">
                    <p class="mt-3">No results found!</p>
                </div>

                <div v-if="resultsFound == 'resultsFound'">
                    <ApiSearchResultList :search-results="filteredResults" @move-this-data="moveThisData"></ApiSearchResultList>
                </div>

            </div>
            <div class="col-md offset-md-1 px-3 pb-3 border border-2 g-3 bg-light rounded position-relative">
                <p class="fs-3 text-center mt-3 mb-0">Your List</p>
                <hr class="my-0">
                
                <div v-if="userTempLibrary.length > 0">
                    <UserMediaItemList :user-media-list="userTempLibrary" @delete-this-data="deleteThisData"></UserMediaItemList>
                </div>

                <div v-if="userTempLibrary.length <= 0">
                    <p class="fs-6 text-center mt-3 mb-0">Your List is currently empty!</p>
                </div>
                
                <div class="d-flex justify-content-end sticky-bottom bottom-5">
                    <button class="btn btn-success mt-3" v-on:click="updateList">Save Changes</button>
                </div>
            </div>
        </div>
    </div>
</template>