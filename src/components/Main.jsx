import ArticleList from "./ArticleList"
import ArticleForm from "./ArticleForm"
import { useState } from "react"

export default function Main(){

    const defaultArticleValues = ["Ultime news", "Eletto ultimo presidente", "Riaperte le scuole", "Nuovo concorso"]

    const [articles, setArticles] = useState(defaultArticleValues)
    const [newArticle, setNewArticle] = useState("");

    return(
        <main>
            <ArticleForm newArticle={newArticle} setNewArticle={setNewArticle} articles={articles} setArticles={setArticles}/>
            <ArticleList articles={articles} setArticles={setArticles} />
        </main>
    )
}