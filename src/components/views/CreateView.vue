<script>
import UserMediaItemList from '../createComponents/userMediaItemList.vue';
import ApiSearchResultList from '../createComponents/apiSearchResultList.vue';
import ApiSearchBar from '../createComponents/apiSearchBar.vue';

export default {
    name: "CreateView",

    components: {
        ApiSearchResultList,
        ApiSearchBar,
        UserMediaItemList
    },

    props: {
        fullLibrary: { type: Array }
    },

    data: function () {
        return {
            userTempLibrary: [...this.fullLibrary]
        }
    },

    methods: {
        moveThisData(objToMove) {
            this.userTempLibrary.push(objToMove)
        },
        deleteThisData(objToDelete) {
            this.userTempLibrary.splice((this.userTempLibrary.findIndex(o => o === objToDelete)), 1)
        },
        updateList() {
            this.$emit('update-full-library', [...this.userTempLibrary])
        }
    },

    computed: {
        // Computed properties for the API output.

        filteredResults() {
            //instead of full library here, we would use the full API output.
            const filteredResults = [...this.fullLibrary]

            this.userTempLibrary.forEach(result => {
                const index = filteredResults.findIndex(r => r.name == result.name && r.constructor == result.constructor)

                if (index != -1) {
                    filteredResults.splice(index, 1)
                }
            });

            return filteredResults
        }
    },

}
</script>

<template>
    <div class="container">
        <div class="row">
            <div class="col-md px-3 pb-3 border border-2 g-3 bg-light rounded">
                <ApiSearchBar></ApiSearchBar>
                <ApiSearchResultList :search-results="filteredResults" @move-this-data="moveThisData"></ApiSearchResultList>
            </div>
            <div class="col-md offset-md-1 px-3 pb-3 border border-2 g-3 bg-light rounded position-relative">
                <UserMediaItemList :user-media-list="this.userTempLibrary" @delete-this-data="deleteThisData"></UserMediaItemList>
                <div class="d-flex justify-content-end sticky-bottom bottom-5">
                    <button class="btn btn-success mt-3" v-on:click="updateList">Save Changes</button>
                </div>
            </div>
        </div>
    </div>
</template>