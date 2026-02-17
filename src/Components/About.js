import React from 'react'

const About = (props) => {

  return (

    <section className="about" id="about">

      <h2>{props.aboutTitle}</h2>

      <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Illo in quibusdam tenetur aspernatur suscipit itaque minima veritatis alias autem? Exercitationem sint incidunt rerum vel maiores, quod magnam distinctio numquam expedita.
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Praesentium vero quia voluptatum ex obcaecati impedit soluta accusantium natus, distinctio aut consectetur magni fugit vel sed rerum. Fugiat, tempore nobis! Sint.
      </p>

      <ul>

        <li>Feature 1</li>

        <li>Feature 2</li>

        <li>Feature 3</li>

      </ul>

    </section>

  );

};

export default About