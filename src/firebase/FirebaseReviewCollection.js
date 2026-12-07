import { onSnapshot, addDoc, deleteDoc, doc } from "firebase/firestore"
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

    static addReview(reviewToAdd){
        const reviewToSubmit = reviewToAdd.toFirestore()
        addDoc(this.reviewCollection, reviewToSubmit)
    }

    static deleteDoc(reviewToRemove){
        let reviewDoc = doc(reviewCollection, reviewToRemove.id)
        deleteDoc(reviewDoc)
    }
}

export default FirebaseReviewCollection