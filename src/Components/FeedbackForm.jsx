import React, { useState } from 'react';
import './FeedbackForm.css'; // Import CSS for styling

const FeedbackForm = () => {
    const [formData, setFormData] = useState({
    name: '',
    email: '',
    feedback: '',
    rating: ''
  });

const handleChange = (event) => {
    const { name, value } = event.target;
    //equivalente a
    //const name = event.target.name;
    //const value = event.target.value;
    setFormData({
        ...formData, 
        [name]: value
    });
};

const handleSubmit = (event) => {

    event.preventDefault();
    //the page doesn't reload

    const confirmationMessage = `
        Name: ${formData.name}
        Email: ${formData.email}
        Feedback: ${formData.feedback}
        Rating: ${formData.rating}
    `;

    const isConfirmed = window.confirm(
        `Please confirm your details:\n\n${confirmationMessage}`
    );

    if (isConfirmed) {

        console.log('Submitting feedback:', formData);

        setFormData({
            name: '',
            email: '',
            feedback: '',
            rating: ''
        });

        alert('Thank you for your valuable feedback!');
    }
};

  return (
    <>
    <nav>
    Tell Us What You Think
    </nav>
      <form onSubmit={handleSubmit} className="feedback-form">
        <h2>We'd Love to Hear From You!</h2>
        <p>Please share your feedback with us.</p>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange} 
          //runs handleChange when the user change the text
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="feedback"
          placeholder="Your Feedback"
          value={formData.feedback}
          onChange={handleChange}
          required
        ></textarea>
        
        <div>
            <p>Rate Us:</p>

            {['1', '2', '3', '4', '5'].map((rating) => (

                <div key={rating}>

                    <label>

                        <input
                            type="radio"
                            name="rating"
                            value={rating}
                            checked={formData.rating === rating}
                            onChange={handleChange}
                            required
                        />
                        {rating}
                        

                    </label>
                    

                </div>

            ))}

        </div>

        <button type="submit">Submit Feedback</button>

        
      </form>
    </>
  );
};

export default FeedbackForm;
