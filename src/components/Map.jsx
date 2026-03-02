export default function Map() {
    const locations = [
        {
            title: "Hinjawadi Office",
            src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.364731326442!2d73.73145!3d18.55705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bb3683df093b%3A0xe5a3c0e359a60e6e!2sSakhare%20Vasti%20Rd%2C%20Hinjawadi%2C%20Pimpri-Chinchwad%2C%20Maharashtra%20411057!5e0!3m2!1sen!2sin!4v1709322600000!5m2!1sen!2sin"
        },
        {
            title: "Walvekar Nagar Office",
            src: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3783.9810112933474!2d73.8560308!3d18.4845193!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c01d656bf5cf%3A0xbd5857a4d9495cba!2sDarshan%20-%20II%20Co-operative%20HSG%20Society%2C%20Annabhau%20Sathe%20Jhopadpatti%20Complex%2C%20Walvekar%20Nagar%2C%20Parvati%20Paytha%2C%20Pune%2C%20Maharashtra%20411009!5e0!3m2!1sen!2sin!4v1772378990088!5m2!1sen!2sin"
        }
    ];

    return (
        <section id="map" className="map-section">
            <div className="container">
                <h2>Find Us</h2>
                <div className="maps-grid">
                    {locations.map((loc, index) => (
                        <div key={index} className="map-item">
                            <h3>{loc.title}</h3>
                            <div className="map-container">
                                <iframe
                                    src={loc.src}
                                    width="100%"
                                    height="400"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title={loc.title}
                                ></iframe>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
