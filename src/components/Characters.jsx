export default function Characters({characters}){
    return(
        <div className="characters">
            <h1>Personajes</h1>
            <button className="back-home"
                onClick={() =>window.location.reload()}>
                Volver a inicio
            </button>
            <div className="container-characters">
                {characters.map((character)=>(
                    <div className="character-container" key={character.id}>
                        <div className="character-image">
                            <img src={character.image} alt={character-name} />
                        </div>
                            <div className="character-info">
                                <h3>{character.name}</h3>
                                <h6>
                                    <span className={character.status === 'Alive'
                                        ? 'alive'
                                        :'dead'
                                    }>
                                        
                                    </span>
                                    {character.satatus}
                                </h6>
                                <p>
                                    <strong>Species</strong>
                                    {''}
                                    {character.species}
                                </p>
                                <p>
                                     <strong>Origin</strong>
                                    {''}
                                    {character.origin.name}
                                </p>
                            </div>
                        
                        </div>
                ))}
            </div>

        </div>
    )
}