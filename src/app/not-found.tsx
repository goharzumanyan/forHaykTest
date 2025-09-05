import React from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import Error from "@/components/error";

export default function NotFound() {

    return (

        <div className="wrapper-container">
            <Header/>
            <div className={`form-container error`}>
                <Error text='technical' image={'empty-box'}  language=''/>
            </div>
            <Footer/>
        </div>
    );
}
