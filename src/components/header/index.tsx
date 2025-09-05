import React from "react";
import Image from "next/image";
import Language from "../language";
import './style.css'

const Header = ({ lang = false, partnerLogo = '', onError = () => {} }) => {

    return (
        <div className="heading">
            {!partnerLogo?.length ?
                <div className="flex">
                    <Image
                        aria-hidden
                        src={`/images/logo.svg`}
                        alt="PayLink"
                        width={90}
                        height={20}
                        priority
                    />
                </div>
                :
                <Image
                    aria-hidden
                    src={partnerLogo}
                    alt="Logo"
                    onError={onError}
                    width={90}
                    height={20}
                    priority
                />
            }
            {lang ? <Language/> : null}
        </div>
    );
};

export default Header;
