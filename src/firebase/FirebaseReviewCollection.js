import { onSnapshot, addDoc, deleteDoc, doc, query, getDocs, updateDoc, where } from "firebase/firestore"
import { db, reviewCollection } from "@/firebase/index"
import Review from "@/models/Review"

class FirebaseReviewCollection {
    static reviewCollection = reviewCollection

    static allReviews(reviewCollection) {
        onSnapshot(this.reviewCollection, (querySnapshot) => {
            reviewCollection.splice(0)

            querySnapshot.forEach(doc => {
                reviewCollection.push(Review.fromFirestore(doc))
            })
        })
    }

    static updateReview(reviewPath, newReview, newRating){
        updateDoc(doc(db, reviewPath), {
            ratingNumber: newRating,
            review: newReview
        })
    }

    static deleteReview(reviewPath){
        deleteDoc(doc(db, reviewPath))
    }

    static specificUserReviews(reviewCollection, userId){
        const q = query(this.reviewCollection, where("userId", "==" ,userId))

        getDocs(q).then((data) =>{
            data.forEach(review => {
                reviewCollection.push(Review.fromFirestore(review))
            });
        })
    }

    static findReviewsByMedia(reviewList, mediaSearch){
        const tempToFirestore =  mediaSearch.toFirestore()

        const q = query(this.reviewCollection, where("reviewedMedia.name", "==", tempToFirestore.name), where("reviewedMedia.description", "==", tempToFirestore.description))

        getDocs(q).then((data) => {
            data.forEach(review => {
                reviewList.push(Review.fromFirestore(review))
            });
        })
    }

    static addReview(reviewToAdd){
        const reviewToSubmit = reviewToAdd.toFirestore()
        addDoc(this.reviewCollection, reviewToSubmit)
    }
}

export default FirebaseReviewCollection