export default function ArticleList(props){

    const articles = props.articles

    return(
        <>
        <ul>
            {articles.map( article => (
                <li key={article.id}>{article.title}</li>
            ))}
        </ul>
        </>
    )
}