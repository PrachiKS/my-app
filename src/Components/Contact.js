import React, { useState } from 'react';

const Contact = (props) => {

    const [name, setName] = useState('');

    const [email, setEmail] = useState('');

    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {

        e.preventDefault();

        console.log(name, email, message);

    };

    return (

        <div className="contact" id="contact">
            <form className="contact-form" onSubmit={handleSubmit}>
                <h2>{props.contactTitle}</h2>
                <label> Name:
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
                </label>

                <label>
                    Email:
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </label>

                <label>
                    Message:
                    <textarea value={message} onChange={(e) => setMessage(e.target.value)} />
                </label>

                <button type="submit">Send</button>

            </form>
        </div>

    );

};

export default Contact;