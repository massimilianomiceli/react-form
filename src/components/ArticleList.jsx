export default function ArticleList(props){

    const {articles, setArticles} = props

    const removeArticle = index => {
        const updatedArticles = articles.filter((article, i) => i !== index)
        setArticles(updatedArticles)
    }

    return(
        <>
        <ul>
            {articles.map( (article, index) => (
                <li key={index}>
                    <span>{article}</span>
                    <button className="btn btnDelete" type="button" onClick={() => removeArticle(index)}></button>
                    <button className="btn btnModify" type="button"></button>
                </li>
            ))}
        </ul>
        </>
    )
}