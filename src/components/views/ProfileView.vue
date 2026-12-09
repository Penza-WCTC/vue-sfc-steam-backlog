<script>
import FirebaseReviewCollection from '@/firebase/FirebaseReviewCollection';
import SteamImage from '../SteamImage.vue';

export default {
    name: "ProfileView",

    components: {
        SteamImage
    },

    props: {
        currentUser: { type: Object, required: true }
    },

    data: function () {
        return {
            editingReview: {},

            reviewList: [],
        }
    },

    methods: {
        editReview(review) {
            review.review = this.editingReview.review;
            review.ratingNumber = this.editingReview.ratingNumber;
            review.editing = false;

            FirebaseReviewCollection.updateReview(review._path, this.editingReview.review, this.editingReview.ratingNumber)
        },

        removeItem(review){
            this.reviewList.splice(this.reviewList.findIndex(r => r == review),1)

            FirebaseReviewCollection.deleteReview(review._path)
        }
    },

    mounted: function () {
        FirebaseReviewCollection.specificUserReviews(this.reviewList, this.currentUser.id)
    }
}
</script>

<template>
    <div>
        <div class="container text-start pb-3 mb-4 border border-2 py-3 rounded bg-light">
            <div class="row g-3">
                <div class="col-md-4">
                    <img src="/src/images/test-images/testUserProfileIcon.png"
                        class="w-50 mx-auto d-block rounded rounded-3" alt="Factorio's Steam Cover">
                </div>

                <div class="col-md-8 d-flex flex-column justify-content-evenly">
                    <div class="row">
                        <div class="col-sm-12">
                            <p class="fs-4">testUser</p>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-sm-6">
                            <div class="row">
                                <p class="fs-4">Total Playtime:</p>
                            </div>
                            <div class="row">
                                <p class="fs-5">523 Hrs</p>
                            </div>
                        </div>
                        <div class="col-sm-6">
                            <div class="row">
                                <p class="fs-4">Currently Playing:</p>
                            </div>
                            <div class="row">
                                <p class="fs-5">Stardew Valley</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div v-for="review in reviewList">
            <div
                :class="{ 'container': true, 'pb-3': true, 'my-4': true, 'rounded': true, 'border': true, 'border-opacity-50': true, 'border-danger': review.ratingNumber < 3, 'border-success': review.ratingNumber > 2, 'py-3': true, 'px-1': true, 'bg-light': true, 'position-relative': true }">
                <div class="d-flex justify-content-center">
                    <div class="col-11">
                        <div class="row g-3">
                            <div class="col-md-6">
                                <p class="fs-3">{{ review.reviewedMedia.name }}</p>
                            </div>
                            <div class="col-md" v-if="review.completion != ''">
                                <p class="px-2 py-1 fs-6">{{ review.completion }}
                                </p>
                            </div>
                            <div class="col-md-3">
                                <p class="fs-3" v-if:="!review.editing">
                                    <i :class="{ 'bi': true, 'bi-star-fill ms-1': true, 'text-success': review.ratingNumber > 2, 'text-danger': review.ratingNumber <= 2 }"
                                        v-for="n in review.ratingNumber"></i>
                                    <i :class="{ 'bi': true, 'bi-star ms-1': true, 'text-black': review.ratingNumber > 2, 'text-black': review.ratingNumber <= 2 }"
                                        v-for="n in (review.ratingNumber - 5) * -1"
                                        v-if="(review.ratingNumber - 5) * -1"></i>
                                </p>
                                <div class="col-md-6" v-if="review.editing">
                                    <p class="fs-4 text-secondary">
                                        <i :class="{ 'bi': true, 'pointer': true, 'bi-star-fill': editingReview.ratingNumber > 0, 'bi-star': editingReview.ratingNumber == 0, 'ms-1': true }"
                                            @click="editingReview.ratingNumber = 1"></i>

                                        <i :class="{ 'bi': true, 'pointer': true, 'bi-star-fill': editingReview.ratingNumber > 1, 'bi-star': editingReview.ratingNumber <= 1, 'ms-1': true }"
                                            @click="editingReview.ratingNumber = 2"></i>

                                        <i :class="{ 'bi': true, 'pointer': true, 'bi-star-fill': editingReview.ratingNumber > 2, 'bi-star': editingReview.ratingNumber <= 2, 'ms-1': true }"
                                            @click="editingReview.ratingNumber = 3"></i>

                                        <i :class="{ 'bi': true, 'pointer': true, 'bi-star-fill': editingReview.ratingNumber > 3, 'bi-star': editingReview.ratingNumber <= 3, 'ms-1': true }"
                                            @click="editingReview.ratingNumber = 4"></i>

                                        <i :class="{ 'bi': true, 'pointer': true, 'bi-star-fill': editingReview.ratingNumber > 4, 'bi-star': editingReview.ratingNumber <= 4, 'ms-1': true }"
                                            @click="editingReview.ratingNumber = 5"></i>
                                    </p>
                                </div>
                            </div>

                        </div>
                        <hr>
                        <div class="row g-3">
                            <div v-if="!review.editing">
                                <div class="col" v-if="review.review">
                                    <p class="fs-6">{{ review.review }}</p>
                                </div>
                                <div class="col" v-if="!review.review">
                                    <p class="fs-6">This user has chosen to keep thier thoughts to themselves</p>
                                </div>
                                <div class="d-flex justify-content-end">
                                    <p class="p-2"><i class="bi bi-trash-fill pointer" @click="removeItem(review)"></i>
                                    </p>
                                    <p class="p-2"><i class="bi bi-pencil-fill pointer"
                                            @click="review.editing = !review.editing, editingReview.review = review.review, editingReview.ratingNumber = review.ratingNumber"></i>
                                    </p>
                                </div>
                            </div>

                            <form class="row mt-3" @submit.prevent="editReview(review)" v-if="review.editing">
                                <textarea name="editReview"
                                    v-model="editingReview.review">{{ editingReview.review }}</textarea>
                                <div class="mt-2 justify-content-end d-flex">
                                    <button type="submit" class="btn btn-primary mx-2">Submit</button>
                                    <button type="button" class="btn btn-danger"
                                        @click="review.editing = !review.editing">Cancel</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    </div>
</template>