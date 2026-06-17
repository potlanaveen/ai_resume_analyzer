import {Link} from "react-router";
import {usePuterStore} from "~/lib/puter";

const Navbar = () => {
    const { auth, isLoading } = usePuterStore();
    
    return (
        <nav className="navbar">
            <Link to="/">
                <p className="text-2xl font-bold text-gradient">RESUMIND</p>
            </Link>
            <div className="flex items-center gap-4">
                <Link to="/upload" className="primary-button w-fit">
                    Upload Resume
                </Link>
                {auth.isAuthenticated ? (
                    <button 
                        className="auth-button w-fit" 
                        onClick={auth.signOut}
                        disabled={isLoading}
                    >
                        <p>Log Out</p>
                    </button>
                ) : (
                    <Link to="/auth" className="auth-button w-fit">
                        <p>Log In</p>
                    </Link>
                )}
            </div>
        </nav>
    )
}
export default Navbar
