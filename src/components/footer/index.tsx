import React from "react";
import './style.css'
import Image from "next/image";

const Footer = () => {
    return (
        <div className="footer">
                <Image
                    aria-hidden
                    src={`/icons/footer.svg`}
                    alt="Dinno"
                    width={177}
                    height={16}
                    priority
                />
        </div>
    );
};

export default Footer;
