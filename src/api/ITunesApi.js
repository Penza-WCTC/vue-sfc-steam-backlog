import Album from "@/models/Album";

//search creates and returns a promise. Maybe make one large "promise handler" class?

export default class ITunesApi {
    static limitAmmount = 10;
    
    static url = "https://itunes.apple.com/search";

    options = {
    params: {
        term: query,
        country: 'us',
        media: 'music',
        limit: limitAmmount,
    }}

    search(query = "",) {

        this.options.query = query

        const results = fetch(this.url + '?' + new URLSearchParams(this.options.params).toString())
        .then(response => {
            return response.json();
        }
        )
        .then(data => {

            if(data.resultCount == 0){
                throw new Error("There were no results")
            }else{
                let returnedList = []

                data.forEach(dataItem => {
                    returnedList.push(new Album(dataItem.trackName,dataItem.artworkUrl100,['check','postman'],"check postman",dataItem.artistName,"ALBUM"))
                });

                return returnedList
            }

        }).catch(
            //write this later
        )

        return results
    }
}