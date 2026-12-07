import Media from "./Media.js"

/**
 * Class for Game Model that extends Media
 * @param {String} name This is the name
 * @param {String} imageUrl This is the URL of the game cover
 * @param {Array<String>} tags This is a list of tags
 * @param {String} shortDescription This is a short description
 * @param {String} achievementCount This is a count of all available achievements
 * @constructor
 * @extends models.Media
 */
export default class Game extends Media{
    constructor(name,imageUrl,tags,shortDescription,achievementCount,developer = ""){
        super(name,imageUrl,tags,shortDescription)

        this.achievementCount = achievementCount ?? 0

        this.hoursPlayed = 0

        this.developer = developer ?? ""
    }

    creator() {
        return this.developer;    
    }

    toFirestore(){
        const returnedObj = super.toFirestore() 

        returnedObj.type = "Game"
        returnedObj.achievementCount = this.achievementCount
        returnedObj.hoursPlayed = this.hoursPlayed
        returnedObj.developer = this.developer

        return returnedObj
    }
    
    static fromFirestore(snapshot, options){
        const data  = snapshot.data(options)
        const media = new Game(data.name, data.image, data.tags, data.description, data.achievementCount, data.developer)

        media.hoursPlayed = snapshot.hoursPlayed

        media.id = snapshot.id
        media._path = snapshot.ref.path

        return media
    }
}
