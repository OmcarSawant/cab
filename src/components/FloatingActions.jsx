import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';

export default function FloatingActions() {
    return (
        <div className="floating-actions">
            <a
                href="https://wa.me/917758919483"
                className="floating-action whatsapp"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
            >
                <FaWhatsapp />
            </a>
            <a
                href="tel:+917758919483"
                className="floating-action call"
                aria-label="Call Us"
            >
                <FaPhoneAlt />
            </a>
        </div>
    );
}
