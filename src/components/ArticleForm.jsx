

export default function ArticleForm(props){

    const {newArticle, setNewArticle} = props

    const handleSubmit = (event) => {
        event.preventDefault()
        alert("Form inviato con successo!")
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