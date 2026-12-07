import React from "react";
import { useState } from "react";
import { Mail, Send } from "lucide-react";

export default function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: ""
    });

    const [submitted, setSubmitted] = useState(false);

    function update(event) {
        setForm({
            ...form,
            [event.target.name]: event.target.value
        });

        setSubmitted(false);
    }

    function submit(event) {
        event.preventDefault();
        setSubmitted(true);

        setForm({
            name: "",
            email: "",
            message: ""
        });
    }

    return (
        <section className="content-page contact-page">
            <p className="eyebrow">GET IN TOUCH</p>

            <h1>Contact us.</h1>

            <p className="lead">
                Have feedback or an idea for the project? Send a message using the form below.
            </p>

            <form className="contact-form" onSubmit={submit}>
                <div className="field">
                    <label htmlFor="name">Name</label>

                    <input
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={update}
                        autoComplete="name"
                        required
                    />
                </div>

                <div className="field">
                    <label htmlFor="email">Email</label>

                    <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={update}
                        autoComplete="email"
                        required
                    />
                </div>

                <div className="field">
                    <label htmlFor="message">Message</label>

                    <textarea
                        id="message"
                        name="message"
                        rows="6"
                        value={form.message}
                        onChange={update}
                        required
                    />
                </div>

                <button className="submit-button" type="submit">
                    <Send size={17} />
                    Send message
                </button>

                {submitted && (
                    <p className="success" role="status">
                        Thank you! Your message has been recorded in this demo.
                    </p>
                )}

                <p className="form-note">
                    <Mail size={14} />
                    Demo form only — it does not send email to a server.
                </p>
            </form>
        </section>
    );
}
