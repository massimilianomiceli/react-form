

export default function ArticleForm(props){

    const {newArticle, setNewArticle, articles, setArticles} = props

    const handleSubmit = (event) => {
        event.preventDefault()
        setArticles([...articles, newArticle])
    }

    return(
        <>
        <form onSubmit={handleSubmit}>
            <input 
                type="text"
                value={newArticle}
                onChange={e => {setNewArticle(e.target.value)}}
            />
            <button type="submit">Invia</button>
        </form>
        </>
    )
}