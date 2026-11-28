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
            }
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
        }
    },

    computed: {
        filteredResults() {
            const resultsCopy = [...this.searchResults]

            for (let index = resultsCopy.length - 1; index > -1; index--) {

                if (!this.filterChoices.showBook && resultsCopy[index].constructor == Book) {
                    console.log(index,resultsCopy[index])
                    resultsCopy.splice(index, 1)
                } else if (!this.filterChoices.showAlbum && resultsCopy[index].constructor == Album) {
                    console.log(index,resultsCopy[index])
                    resultsCopy.splice(index, 1)
                } else if (!this.filterChoices.showGame && resultsCopy[index].constructor == Game) {
                    console.log(index,resultsCopy[index])
                    resultsCopy.splice(index, 1)
                }
            }

            console.log(resultsCopy)

            return resultsCopy
        }
    }
}

</script>

<template>

    <div>
        <div class="row">
            <label class="col-md"><input type="checkbox" checked name="visibleFilters" value="showBook"
                    v-model="filterChoices.showBook">📖 Book</label>
            <label class="col-md"><input type="checkbox" checked name="visibleFilters" value="showAlbum"
                    v-model="filterChoices.showAlbum">🎵
                Album</label>
            <label class="col-md"><input type="checkbox" checked name="visibleFilters" value="showGame"
                    v-model="filterChoices.showGame">🎮 Game</label>
        </div>

        <div class="row" v-for="result in filteredResults">
            <apiSearchResult :search-result="result" @move-this="moveThisData"></apiSearchResult>
        </div>
    </div>

</template>