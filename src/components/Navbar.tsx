import {NavLink} from 'react-router-dom';

function Navbar(){

    return (
        <nav className='navbar navbar-expand navbar-dark px-4 bg-dark'>
            <div className='container justify-content-center'>
                
                <div className='navbar-nav gap-3'>
                    <NavLink className="nav-link" to="/origin">
                        Origin
                    </NavLink>
                    <NavLink className="nav-link" to="/">
                        iPhone
                    </NavLink>
                    <NavLink className="nav-link" to="/future">
                        Future
                    </NavLink>
            </div>
        </div>
        
    </nav>
    );
} 

export default Navbar;

