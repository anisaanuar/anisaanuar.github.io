import useTitle from '../hooks/useTitle.js';

// Contact, as in 2021: a few words, the links below (the round icons in the footer), and the form.
export default function Contact() {
  useTitle('Get in touch');
  return (
    <div className="page">
      <p className="page-title">Get in touch</p>
      <div className="text-container">
        <h1>Get in touch</h1>
        <p style={{ maxWidth: '52rem' }}>
          If you have any questions about what I do or just want to get in touch with me, I’m accessible via e-mail or most
          forms of social media! Feel free to send me a message through one of the links below or by filling out the form!
        </p>
        <iframe
          className="form-embed"
          title="Contact form"
          src="https://form.typeform.com/to/aZXT602r?typeform-embed=embed-widget&typeform-source=anisaanuar.github.io&typeform-medium=embed-snippet"
          loading="lazy"
          allow="camera; microphone; autoplay; encrypted-media; fullscreen"
        />
      </div>
    </div>
  );
}
