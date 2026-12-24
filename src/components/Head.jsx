import './Head.css';
import logo from '../assets/6286665.png';



function Head({ elnav }) {
  return (
    <>
    <nav className="navbar navbar-expand-lg navbar-light bg-light flex-column align-items-center py-5">
      <a className="navbar-brand mb-2 elbrand-skew mt-1" id="elbrand">مَــــــــهامُّــــــــكَ</a>
      <button className="navbar-toggler"  type="button" data-bs-toggle="collapse"  data-bs-target="#navbarNav"  aria-controls="navbarNav"  aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse w-100" id="navbarNav">
        <ul className="navbar-nav justify-content-center w-100 mt-4" id='navlinks'>
          {elnav.map((link, index) => (
            <li className="nav-item mx-3" key={index}>
              <a className="nav-link" href={link.link}>{link.title}</a>
              {console.log(link.link)}
            </li>
          ))}
        </ul>
      </div>
      
      
    </nav>

    </>
    
  );
}

export default Head;