<script>


export default{
    name: "API Searchbar",

    methods:{
        sendSearch(){
            const fullResults = []

            this.$emit('searchResults',fullResults)
        },

        emitSearching(){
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