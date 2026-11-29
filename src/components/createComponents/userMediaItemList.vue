<script>
import userMediaItem from './userMediaItem.vue';

export default {
    name: "User Media Item List",

    components: {
        userMediaItem
    },

    data: function () {
        return {
            currentPage: 0,

            pageMaxLength: 10,
        }
    },

    props: {
        userMediaList: { Array }
    },

    methods: {
        deleteThisData(objToDelete){
            this.$emit('delete-this-data', objToDelete)
        },

        paginateLeft() {
            this.currentPage--
        },

        paginateRight() {
            this.currentPage++
        }
    },

    computed: {
        paginatedList() {
            const paginatedList = [...this.userMediaList].splice(this.currentPage * this.pageMaxLength, this.pageMaxLength)

            return paginatedList
        }
    }
}

</script>

<template>

    <div>
        <div class="row" v-for="item in paginatedList">
            <userMediaItem :user-media="item" @delete-this="deleteThisData"></userMediaItem>
        </div>

        <div class="d-flex justify-content-around mt-3">
            <button class="btn btn-secondary" :disabled="this.currentPage == 0" v-on:click="paginateLeft">left</button>
            <p>{{ this.currentPage + 1 }}</p>
            <button class="btn btn-secondary" :disabled="this.userMediaList.length - this.currentPage <= this.pageMaxLength"
                v-on:click="paginateRight">right</button>
        </div>
    </div>

</template>