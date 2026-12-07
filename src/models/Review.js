import Album from "./Album.js";
import Book from "./Book.js";
import Game from "./Game.js";
import Media from "./Media.js"

/**
 * Class for Review
 * @param {Number} ratingNumber How many stars rated.
 * @param {String} completion How far the user got.
 * @param {String} review User written review. 
 * @param {Media} reviewedMedia This will be the Media-Extended Object being reviewed
 * @param {String} userId UserID of the user who wrote the review
 * @param {String} userName UserName of the user who wrote the review
 */
export default class Review {
    constructor(ratingNumber, completion, review, reviewedMedia, userId, userName) {
        this.id = '';
        this._path = '';

        this.ratingNumber = ratingNumber ?? 0

        this.completion = completion ?? ""

        this.review = review ?? ""

        if (!(reviewedMedia instanceof Media)) {
            throw new Error(reviewedMedia + " is not an acceptable review")
        } else {
            this.reviewedMedia = reviewedMedia
        }

        if (!userId) {
            throw new Error(userId + " is null when it cannot be")
        } else {
            this.userId = userId
        }

        if (!userName) {
            throw new Error(userName + " is null when it cannot be")
        } else {
            this.userName = userName
        }

        this.communityVote = 0;

        this.editing = false;
    }

    /**
     * Allows for the review to be called and edited as needed
     * @param {Number} ratingNumber This is the star count of the review. 
     * @param {String} review This is the user written text of the review.
     * @param {String} completion This is how far the user got, as described by user.
     */
    edit(ratingNumber = this.ratingNumber, review = this.review, completion = this.review) {
        this.ratingNumber = ratingNumber
        this.review = review
        this.completion = completion
    }

    toFirestore() {
        return {
            ratingNumber: this.ratingNumber,
            completion: this.completion,
            review: this.review,
            reviewedMedia: this.reviewedMedia.toFirestore(),
            userId: this.userId,
            userName: this.userName,
            communityVote: this.communityVote
        }
    }

    static collectionName = 'reviews'

    static fromFirestore(snapshot, options) {
        const data = snapshot.data(options)

        let refreshedObject = new Media ("Unloaded Content", "", "", "")

        if(data.reviewedMedia.type = "Game"){
            refreshedObject = new Game(data.reviewedMedia.name,data.reviewedMedia.imageUrl,data.reviewedMedia.tags,data.reviewedMedia.shortDescription,data.reviewedMedia.achievementCount,data.reviewedMedia.developer)
        }else if(data.reviewedMedia.type = "Album"){
            refreshedObject = new Album(data.reviewedMedia.name,data.reviewedMedia.imageUrl,data.reviewedMedia.tags,data.reviewedMedia.shortDescription,data.reviewedMedia.artist,data.reviewedMedia.albumType)
        }else if(data.reviewedMedia.type = "Book"){
            refreshedObject = new Book(data.reviewedMedia.name,data.reviewedMedia.imageUrl,data.reviewedMedia.tags,data.reviewedMedia.shortDescription,data.reviewedMedia.author,data.reviewedMedia.pageCount)
        }

        const media = new Review(data.ratingNumber, data.completion, data.review, refreshedObject, data.userId, data.userName)



        media.id = snapshot.id
        media._path = snapshot.ref.path

        return media
    }
}
