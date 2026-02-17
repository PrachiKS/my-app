import React from 'react'

const Home = (props) => {
    return (
        <div className="home" id="home">

            <h1>{props.welcomeMessage}</h1>

            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum totam repellendus quasi quibusdam natus harum corporis optio modi nisi, nam atque, deleniti omnis inventore cumque nostrum iure, earum facilis maxime?
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Vel dolorum quas libero laudantium hic cupiditate enim doloribus, deleniti, qui delectus, nesciunt aperiam pariatur voluptates repellendus odio! Minus minima architecto cumque?
            </p>

        </div>
    );
};

export default Home