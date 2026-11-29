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

            pageMaxLength: 12,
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
            <button class="btn btn-secondary" :disabled="currentPage == 0" v-on:click="paginateLeft">Prev Page</button>
            <p>{{ currentPage + 1 }}</p>
            <button class="btn btn-secondary" :disabled="userMediaList.length - currentPage*pageMaxLength <= pageMaxLength"
                v-on:click="paginateRight">Next Page</button>
        </div>
    </div>

</template>