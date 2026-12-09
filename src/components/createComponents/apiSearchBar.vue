<script>
import ITunesApi from '@/api/ITunesApi';
import Game from '@/models/Game';



export default {
    name: "API Searchbar",

    data(){
        return{
            searchQuery:''
        }
    },

    methods: {

        //make this one promise chain .then .then ykwim
        sendSearch() {            

            const ITunes = new ITunesApi

            ITunes.search(this.searchQuery).then((resultsList) => {

                this.$emit('searchResults', resultsList)
            })
        },

        emitSearching() {
            this.$emit('searching')
        },
    }
}
</script>

<template>
    <form class="row mt-3" @submit.prevent="sendSearch">
        <div class="col-7 col-md-9">
            <input type="text" v-model="searchQuery" aria-label="Searchbar" class="form-control">
        </div>
        <div class="col">
            <button class="btn btn-success" type="submit" v-on:click="emitSearching()">Search!</button>
        </div>
    </form>
</template>