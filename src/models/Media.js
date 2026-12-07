/**
 * Class for Media Model
 * @param {String} name This is the name
 * @param {String} imageUrl This is the URL of the game cover
 * @param {Array<String>} tags This is a list of tags
 * @param {String} shortDescription This is a short description
 * @constructor
*/
export default class Media{
    constructor(name,imageUrl,tags,shortDescription){
        this.id = '';
        this._path = '';

        this.name = name ?? "Unnamed Work"

        this.imageUrl = imageUrl ?? ""
        
        this.tags = tags ?? [""]
        
        this.shortDescription = shortDescription ?? "Undescribed Work"
        
        this.seen = false
    }

    creator() {
        return null;    
    }

    //Firebase Code

    toFirestore() {
        return {
            name: this.name,
            type: "Media",
            image: this.imageUrl,
            tags: this.tags,
            description: this.shortDescription,
            seen: this.seen,
        }
    }

    static collectionName = 'backlogList'

    static fromFirestore(snapshot, options){
        const data  = snapshot.data(options)
        const media = new Media(data.name, data.image, data.tags, data.description)

        media.seen = data.seen
        media.id = snapshot.id
        media._path = snapshot.ref.path

        return media
    }
}
