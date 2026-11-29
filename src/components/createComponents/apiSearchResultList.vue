<script>
import ApiSearchResult from './apiSearchResult.vue';
import Book from '@/models/Book.js';
import Album from '@/models/Album.js';
import Game from '@/models/Game.js';

export default {
    name: "API Search Result List",

    data: function () {
        return {
            filterChoices: {
                showBook: true,
                showAlbum: true,
                showGame: true
            },

            currentPage:0,

            pageMaxLength:3,
        }
    },

    components: {
        ApiSearchResult
    },

    props: {
        searchResults: { type: Array }
    },

    methods: {
        moveThisData(objToMove) {
            this.$emit('move-this-data', objToMove)
        },

        paginateLeft() {
            this.currentPage--
        },

        paginateRight() {
            this.currentPage++
        },
    },

    computed: {
        filteredResults() {
            const resultsCopy = [...this.searchResults]

            for (let index = resultsCopy.length - 1; index > -1; index--) {

                if (!this.filterChoices.showBook && resultsCopy[index].constructor == Book) {
                    resultsCopy.splice(index, 1)
                } else if (!this.filterChoices.showAlbum && resultsCopy[index].constructor == Album) {
                    resultsCopy.splice(index, 1)
                } else if (!this.filterChoices.showGame && resultsCopy[index].constructor == Game) {
                    resultsCopy.splice(index, 1)
                }
            }

            this.currentPage = 0

            return resultsCopy
        },

        paginatedList() {
            const paginatedList = [...this.filteredResults].splice(this.currentPage* this.pageMaxLength, this.pageMaxLength)

            return paginatedList
        }
    }
}

</script>

<template>

    <div>
        <div class="row mt-3">
            <label class="col-md"><input type="checkbox" checked name="visibleFilters" value="showBook"
                    v-model="filterChoices.showBook">📖 Book</label>
            <label class="col-md"><input type="checkbox" checked name="visibleFilters" value="showAlbum"
                    v-model="filterChoices.showAlbum">🎵
                Album</label>
            <label class="col-md"><input type="checkbox" checked name="visibleFilters" value="showGame"
                    v-model="filterChoices.showGame">🎮 Game</label>
        </div>

        <div class="row" v-for="result in paginatedList">
            <apiSearchResult :search-result="result" @move-this="moveThisData"></apiSearchResult>
        </div>

        <div class="d-flex justify-content-around mt-3">
            <button class="btn btn-secondary" :disabled="currentPage==0" v-on:click="paginateLeft">Prev Page</button>
            <p>{{ this.currentPage+1 }}</p>
            <button class="btn btn-secondary" :disabled="filteredResults.length - currentPage*pageMaxLength <= pageMaxLength" v-on:click="paginateRight">Next Page</button>
        </div>
    </div>

</template>