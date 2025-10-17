import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="animated-bg">
            {/* Hero Section */}
            <div className="container-fluid">
                <div className="row min-vh-100 align-items-center">
                    <div className="col-12">
                        <div className="text-center fade-in">
                            <div className="glass-card p-5 mx-auto" style={{ maxWidth: '800px' }}>
                                <h1 className="display-3 fw-bold text-white mb-4">
                                    Welcome to <span className="text-gradient">TaskMaster</span>
                                </h1>
                                <p className="lead text-white-50 mb-5">
                                    Organize your life with our beautiful, modern task management system.
                                    Built with React, Redux, and Bootstrap for the ultimate user experience.
                                </p>
                                <div className="d-flex flex-column flex-md-row gap-3 justify-content-center">
                                    <Link
                                        to="/Listtask"
                                        className="btn btn-modern btn-success-modern btn-lg px-5 py-3 pulse"
                                    >
                                        <i className="fas fa-tasks me-2"></i>
                                        Start Managing Tasks
                                    </Link>
                                    <button className="btn btn-modern btn-warning-modern btn-lg px-5 py-3">
                                        <i className="fas fa-info-circle me-2"></i>
                                        Learn More
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="container py-5">
                <div className="row g-4">
                    <div className="col-md-4">
                        <div className="glass-card p-4 h-100 card-animated">
                            <div className="text-center">
                                <div className="feature-icon mb-3">
                                    <i className="fas fa-rocket fa-3x text-white"></i>
                                </div>
                                <h4 className="text-white mb-3">Lightning Fast</h4>
                                <p className="text-white-50">
                                    Built with modern React and Redux for optimal performance and smooth user experience.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="glass-card p-4 h-100 card-animated" style={{ animationDelay: '0.2s' }}>
                            <div className="text-center">
                                <div className="feature-icon mb-3">
                                    <i className="fas fa-palette fa-3x text-white"></i>
                                </div>
                                <h4 className="text-white mb-3">Beautiful Design</h4>
                                <p className="text-white-50">
                                    Modern glass morphism design with smooth animations and professional styling.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="glass-card p-4 h-100 card-animated" style={{ animationDelay: '0.4s' }}>
                            <div className="text-center">
                                <div className="feature-icon mb-3">
                                    <i className="fas fa-mobile-alt fa-3x text-white"></i>
                                </div>
                                <h4 className="text-white mb-3">Responsive</h4>
                                <p className="text-white-50">
                                    Fully responsive design that works perfectly on all devices and screen sizes.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="container py-5">
                <div className="row g-4">
                    <div className="col-md-3 col-6">
                        <div className="glass-card p-4 text-center card-animated">
                            <h2 className="text-white fw-bold">100%</h2>
                            <p className="text-white-50 mb-0">Efficient</p>
                        </div>
                    </div>
                    <div className="col-md-3 col-6">
                        <div className="glass-card p-4 text-center card-animated" style={{ animationDelay: '0.1s' }}>
                            <h2 className="text-white fw-bold">24/7</h2>
                            <p className="text-white-50 mb-0">Available</p>
                        </div>
                    </div>
                    <div className="col-md-3 col-6">
                        <div className="glass-card p-4 text-center card-animated" style={{ animationDelay: '0.2s' }}>
                            <h2 className="text-white fw-bold">∞</h2>
                            <p className="text-white-50 mb-0">Tasks</p>
                        </div>
                    </div>
                    <div className="col-md-3 col-6">
                        <div className="glass-card p-4 text-center card-animated" style={{ animationDelay: '0.3s' }}>
                            <h2 className="text-white fw-bold">Free</h2>
                            <p className="text-white-50 mb-0">Forever</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;