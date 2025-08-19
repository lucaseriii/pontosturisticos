import "./card.css";
import cristo from '../../assets/cristo.webp'
import cataratas from '../../assets/cataratas.jpg'
import lencoes from '../../assets/lencois.jpeg'

export default function Card() {
  // Array de pontos turísticos definido aqui dentro
  const pontos = [
    {
      id: 1,
      name: "Cristo Redentor",
      location: "Rio de Janeiro - RJ",
      image: cristo,
      curiosities: [
        "Uma das 7 maravilhas do mundo moderno",
        "Altura de 38 metros",
        "Inaugurado em 1931"
      ]
    },
    {
      id: 2,
      name: "Cataratas do uguaçú",
      location: "Paraná - PR",
      image: cataratas,
      curiosities: [
        "Uma das 7 maravilhas do mundo moderno",
        "Altura de 38 metros",
        "Inaugurado em 1931"
      ]
    },
    {
      id: 3,
      name: "Lençõis",
      location: "Maranhão - MA",
      image: lencoes,
      curiosities: [
        "Uma das 7 maravilhas do mundo moderno",
        "Altura de 38 metros",
        "Inaugurado em 1931"
      ]
    },
  ];

  return (
    <>
    
    <section className="cards-grid">
        {pontos.map((p)=> ( 
        <article className="card" key={p.id}> 
          <div className="card__imageWrap">
            <img className="card__image" src={p.image} alt={p.name} />
          </div>

          <div className="card__content">
            <h3 className="card__title">{p.name}</h3>
            <p className="card__subtitle">{p.location}</p>

            <ul className="card__facts">
                {p.curiosities.map((c,i)=> (
                <li key={i}className="card__fact">{c}</li>  
                ))}
               
            </ul>
          </div>
        </article>
        ))}
    </section>
    </>
  );
}
