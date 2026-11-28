<script>
import Book from '@/models/Book.js';
import ApiSearchResult from './apiSearchResult.vue';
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

            for (let index = 0; index < resultsCopy.length; index++) {
                
                if (!this.filterChoices.showBook && resultsCopy[index].constructor == Book) {
                    resultsCopy.splice(index, 1)
                }
                
                if (!this.filterChoices.showAlbum && resultsCopy[index].constructor == Album) {
                    resultsCopy.splice(index, 1)
                }
                
                if (!this.filterChoices.showGame && resultsCopy[index].constructor == Game) {
                    resultsCopy.splice(index, 1)
                }
            }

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