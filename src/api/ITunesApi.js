import Album from "@/models/Album";

//search creates and returns a promise. Maybe make one large "promise handler" class?

export default class ITunesApi {
    limitAmmount = 10;
    
    url = "https://itunes.apple.com/search";

    options = {
        params: {
            term: 'test',
            country: 'us',
            media: 'music',
            limit: this.limitAmmount,
            entity: 'album',
        }
    }

    search(query = "",) {

        this.options.params.term = query

        const results = fetch(this.url + '?' + new URLSearchParams(this.options.params).toString())
        .then(response => {
            console.log("response=",response)
            return response.json();
        }
        )
        .then(data => {
            console.log("data=",data.results)
            if(data.resultCount == 0){
                throw new Error("There were no results")
            }else{
                let returnedList = []

                data.results.forEach(dataItem => {
                    
                    let shortDesc = ""

                    if(dataItem.trackCount >1){
                        shortDesc = dataItem.collectionName+" is "+dataItem.trackCount+" tracks long. It costs $"+dataItem.collectionPrice+"."
                    }else{
                        shortDesc = dataItem.collectionName+" is "+dataItem.trackCount+" track long. It costs $"+dataItem.collectionPrice+"."
                    }

                    returnedList.push(new Album(dataItem.collectionName,dataItem.artworkUrl100,[dataItem.primaryGenreName],shortDesc,dataItem.artistName,"ALBUM"))
                });

                console.log("endList=",returnedList)

                return returnedList
            }

        }).catch((err) => {
            console.warn("Could not search:", err)
            return []
        }
        )

        return results
    }
}