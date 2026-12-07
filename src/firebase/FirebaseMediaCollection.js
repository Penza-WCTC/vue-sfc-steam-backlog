import { onSnapshot, addDoc } from "firebase/firestore"
import { db, mediaCollection } from "@/firebase/index"
import Game from "@/models/Game"
import Album from "@/models/Album"
import Book from "@/models/Book"
import Media from "@/models/Media"

class FirebaseMediaCollection{
    static mediaCollection = mediaCollection

    static fullBacklog(mediaCollection) {
        onSnapshot(this.mediaCollection, (querySnapshot) => {
            mediaCollection.splice(0)

            querySnapshot.forEach(doc => {
                if (doc.data().type == "Game") {
                    mediaCollection.push(Game.fromFirestore(doc))
                } else if (doc.data().type == "Album") {
                    mediaCollection.push(Album.fromFirestore(doc))
                } else if (doc.data().type == "Book") {
                    mediaCollection.push(Book.fromFirestore(doc))
                } else {
                    mediaCollection.push(Media.fromFirestore(doc))
                }
            })
        })
    }

    static addToBacklog(mediaObjToAdd){
        const objToSubmit = mediaObjToAdd.toFirestore()
        addDoc(this.mediaCollection, objToSubmit)
    }
}

export default FirebaseMediaCollection