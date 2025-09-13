function MapComp() {

  const data =[

    {title: "Card 1", para: "This is card 1"},
    {title: "Card 2", para: "This is card 2"},
    {title: "Card 3", para: "This is card 3"},
    {title: "Card 4", para: "This is card 4"},
    {title: "Card 5", para: "This is card 5"},

  ];
  return(
    <div>
      {data.map((value) => (

<    div className='card' key = {value.id}>
     <img src="https://images.pexels.com/photos/33860677/pexels-photo-33860677.jpeg" />
     <h1>{value.title}</h1>
     <p>{value.para}</p>

     </div>

      ))}
    </div>
  )
}


export default MapComp;
