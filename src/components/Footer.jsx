import react from "react";

const date = new Date()
const year = date.getFullYear();

function Footer(){
    return (        
        <footer className="footer">
        <p>Copyright &copy; {year} Yaser Wahaj</p>
        </footer>
    );
}

export default Footer;