import { onSnapshot, addDoc, getDocs, deleteDoc, updateDoc, doc, query, limit, startAfter } from "firebase/firestore"
import { db, mediaCollection } from "@/firebase/index"
import Game from "@/models/Game"
import Album from "@/models/Album"
import Book from "@/models/Book"
import Media from "@/models/Media"

class FirebaseMediaCollection {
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

    static smallBacklog(mediaCollection, callback){
        const q = query(this.mediaCollection, limit(50))

        onSnapshot(q, (querySnapshot) => {
            mediaCollection.splice(0)

            console.log('BACKLOG LOADED')
            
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

            if(callback){
                callback()
            }
        })
    }
 
    // idk if this is nessicary
    // static updateSeen(objToUpdate, value) {
    //     if (objToUpdate.id != '') {
    //         let objDoc = doc(this.mediaCollection, objToUpdate.id)
    //         updateDoc(objDoc, { seen: value }).then(console.log("success"))
    //     }
    // }

    static addToBacklog(mediaObjToAdd) {
        const objToSubmit = mediaObjToAdd.toFirestore()
        addDoc(this.mediaCollection, objToSubmit)
    }

    static deleteFromBacklog(mediaPath){
        deleteDoc(doc(db, mediaPath))
    }

    //this feels really really bad and like it would have a lot of calls for no reason (yikes)
    static saveChanges(newList) {
        getDocs(this.mediaCollection).then((data) =>
            data.forEach(doc => {
                let deleteIt = true

                for (let i = newList.length - 1; i >= 0; i--) {
                    if (newList[i].id == doc.id) {
                        deleteIt = false
                        newList.splice(i, 1)
                    }
                }

                if (deleteIt) {
                    deleteDoc(doc.ref)
                }
            })

        ).then(() =>
            newList.forEach(doc => {
                this.addToBacklog(doc)
            })
        )
    }
}

export default FirebaseMediaCollection