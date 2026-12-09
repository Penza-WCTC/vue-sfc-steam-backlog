import { addDoc, getDocs, deleteDoc, updateDoc, Timestamp } from "firebase/firestore"
import { db, activeCollection } from "@/firebase/index"
import Game from "@/models/Game"
import Album from "@/models/Album"
import Book from "@/models/Book"

class FirebaseActiveCollection {
    static activeCollection = activeCollection

    static addToFirebase(obj, date) {
        console.log(obj, date)
        const objToSubmit = obj.toFirestore()
        addDoc(this.activeCollection, objToSubmit)
        addDoc(this.activeCollection, { date: Timestamp.fromDate(date), type: "Date" })
    }

    static removeFromFirebase() {
        getDocs(this.activeCollection).then(data => {
            data.forEach(doc => {
                deleteDoc(doc.ref)
            });
        })
    }

    static getActive(activeObj) {
        getDocs(this.activeCollection).then(data => {
            data.forEach(doc => {
                console.log(doc.data())

                if (doc.data().type == "Game") {
                    activeObj.activeMedia = (Game.fromFirestore(doc))
                } else if (doc.data().type == "Album") {
                    activeObj.activeMedia = (Album.fromFirestore(doc))
                } else if (doc.data().type == "Book") {
                    activeObj.activeMedia = (Book.fromFirestore(doc))
                } else if (doc.data().type == "Date") {
                    activeObj.selectedDate = doc.data().date.toDate()
                } else {
                    mediaCollection.push(Media.fromFirestore(doc))
                }
            })
        })
    }

}

export default FirebaseActiveCollection