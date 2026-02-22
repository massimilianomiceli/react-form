export default function ArticleList(props){

    const articles = props.articles

    return(
        <>
        <ul>
            {articles.map( (article, index) => (
                <li key={index}>{article}</li>
            ))}
        </ul>
        </>
    )
}