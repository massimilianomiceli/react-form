export default function ArticleList(props){

    const {articles, setArticles} = props

    const removeArticle = index => {
        const updatedArticles = articles.filter((article, i) => i !== index)
        setArticles(updatedArticles)
    }

    const modifyArticle = (index, article) => {
        const modifiedArticle = prompt("Modifica il valore inserito", article)
        const updatedArticles = [...articles]
        updatedArticles[index] = modifiedArticle
        setArticles(updatedArticles)
    }

    return(
        <>
        <ul>
            {articles.map( (article, index) => (
                <li key={index}>
                    <span>{article}</span>
                    <button className="btn btnDelete" type="button" onClick={() => removeArticle(index)}></button>
                    <button className="btn btnModify" type="button" onClick={() => modifyArticle(index, article)}></button>
                </li>
            ))}
        </ul>
        </>
    )
}