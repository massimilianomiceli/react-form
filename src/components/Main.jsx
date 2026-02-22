import ArticleList from "./ArticleList"

export default function Main(){

    const articles = [
        {id: 1, title: "Ultime news"},
        {id: 2, title: "Eletto ultimo presidente"},
        {id: 3, title: "Riaperte le scuole"},
        {id: 4, title: "Nuovo concorso"},
    ]

    return(
        <main>
            <ArticleList articles = {articles}/>
        </main>
    )
}