import ArticleList from "./ArticleList"
import ArticleForm from "./ArticleForm"
import { useState } from "react"

export default function Main(){

    const [newArticle, setNewArticle] = useState("");

    const articles = [
        {id: 1, title: "Ultime news"},
        {id: 2, title: "Eletto ultimo presidente"},
        {id: 3, title: "Riaperte le scuole"},
        {id: 4, title: "Nuovo concorso"},
    ]

    return(
        <main>
            <ArticleForm newArticle={newArticle} setNewArticle={setNewArticle}/>
            <ArticleList articles = {articles}/>
        </main>
    )
}