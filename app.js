const { useState, useEffect } = React;

function Portfolio() {
    const [whatsappNumber, setWhatsappNumber] = useState('082245934331');
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);
    const [zoom, setZoom] = useState(1);
    const [imageLoading, setImageLoading] = useState(true);

    const projects = [
        {
            id: 2,
            title: '📍 Digitization Project',
            image: 'assets/dig.png',
            workflow: 'Converting analog geographic data into digital formats for analysis and mapping.',
            skills: 'Data accuracy, attention to detail, GIS software proficiency, quality control.',
            description: 'A comprehensive digitization project focused on converting legacy analog maps and geographic data into modern digital formats. This work required meticulous attention to detail and quality control to ensure data accuracy and integrity throughout the conversion process.'
        },
        {
            id: 3,
            title: '🗺️ Final Map Output',
            image: 'assets/final.jpg',
            workflow: 'Production of professional-grade maps with proper cartographic principles.',
            skills: 'Cartography, design principles, data visualization, technical presentation.',
            description: 'Professional cartographic outputs demonstrating mastery of map design principles, color theory, and effective data visualization. These maps were created following industry-standard cartographic conventions while maintaining visual appeal and clarity of information.'
        }
    ];

    const openModal = (project) => {
        setSelectedProject(project);
        setModalOpen(true);
        setZoom(1);
        setImageLoading(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setSelectedProject(null);
        setZoom(1);
    };

    const zoomIn = () => {
        setZoom(prev => Math.min(prev + 0.25, 3));
    };

    const zoomOut = () => {
        setZoom(prev => Math.max(prev - 0.25, 0.5));
    };

    const resetZoom = () => {
        setZoom(1);
    };

    useEffect(() => {
        let animationFrameId = null;
        
        const handleMouseMove = (e) => {
            if (animationFrameId) {
                return;
            }
            
            animationFrameId = requestAnimationFrame(() => {
                setMousePosition({ x: e.clientX, y: e.clientY });
                animationFrameId = null;
            });
        };

        window.addEventListener('mousemove', handleMouseMove, { passive: true });

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            if (animationFrameId) {
                cancelAnimationFrame(animationFrameId);
            }
        };
    }, []);

    return (
        <>
            {/* Modal */}
            {modalOpen && selectedProject && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={closeModal}>&times;</button>
                        <div className="modal-image">
                            {selectedProject.image ? (
                                <>
                                    <div className="zoom-controls">
                                        <button className="zoom-btn" onClick={zoomOut} title="Zoom Out">-</button>
                                        <button className="zoom-btn" onClick={resetZoom} title="Reset Zoom">{Math.round(zoom * 100)}%</button>
                                        <button className="zoom-btn" onClick={zoomIn} title="Zoom In">+</button>
                                    </div>
                                    {imageLoading && (
                                        <div className="image-loader">Loading image...</div>
                                    )}
                                    <div className="image-container" style={{ display: imageLoading ? 'none' : 'flex' }}>
                                        <img 
                                            src={selectedProject.image} 
                                            alt={selectedProject.title}
                                            loading="eager"
                                            onLoad={() => setImageLoading(false)}
                                            onError={() => setImageLoading(false)}
                                            style={{
                                                transform: `scale(${zoom})`,
                                                transition: 'transform 0.2s ease',
                                                willChange: 'transform'
                                            }}
                                        />
                                    </div>
                                </>
                            ) : (
                                <div className="modal-placeholder">No image available</div>
                            )}
                        </div>
                        <div className="modal-details">
                            <h3>{selectedProject.title}</h3>
                            <div className="modal-section">
                                <h4>Project Description</h4>
                                <p>{selectedProject.description}</p>
                            </div>
                            <div className="modal-section">
                                <h4>Workflow</h4>
                                <p>{selectedProject.workflow}</p>
                            </div>
                            <div className="modal-section">
                                <h4>Skills Demonstrated</h4>
                                <p>{selectedProject.skills}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Animated Background */}
            <div className="animated-background">
                <div 
                    className="cursor-light" 
                    style={{
                        transform: `translate(calc(${mousePosition.x}px - 50%), calc(${mousePosition.y}px - 50%))`
                    }}
                ></div>
                <div className="floating-shapes">
                    <div className="shape"></div>
                    <div className="shape"></div>
                    <div className="shape"></div>
                </div>
            </div>

            <div className="container">
                {/* Header */}
                <header className="header">
                    <h1>Zacky Haigel Putra Sandy Asmara</h1>
                    <p className="subtitle">GIS Portfolio 2025</p>
                    <p className="subtitle">Informatics Engineering Student</p>
                </header>

                {/* Navigation */}
                <nav className="nav">
                    <a href="#about" className="nav-link">About Me</a>
                    <a href="#education" className="nav-link">Education</a>
                    <a href="#experience" className="nav-link">Experience</a>
                    <a href="#skills" className="nav-link">Skills</a>
                    <a href="#projects" className="nav-link">Projects</a>
                    <a href="#contact" className="nav-link">Contact</a>
                </nav>

                {/* Portfolio Introduction */}
                <section className="card">
                    <h2>Portfolio Introduction</h2>
                    <p style={{lineHeight: '1.8', marginBottom: '15px'}}>
                        Pursuing a degree in Informatics Engineering with specialization in Geographic Information Systems (GIS). 
                        Skilled in polygon digitization and developing thematic maps utilizing QGIS software.
                    </p>
                    <p style={{lineHeight: '1.8'}}>
                        This portfolio showcases my GIS work including digitization of school facilities and the creation of 
                        thematic maps as final outputs of regional mapping projects.
                    </p>
                </section>

                {/* About Me Section */}
                <section id="about" className="card">
                    <h2>About Me</h2>
                    <div className="about-content">
                        <div className="info-item">
                            <strong>Name:</strong>
                            <p>Zacky Haigel Putra Sandy Asmara</p>
                        </div>
                        <div className="info-item">
                            <strong>Current Status:</strong>
                            <p>Undergraduate Student studying Informatics Engineering (S1) at Institut Teknologi & Bisnis Asia Malang</p>
                        </div>
                        <div className="info-item">
                            <strong>Location:</strong>
                            <p>Malang, Indonesia</p>
                        </div>
                        <div className="info-item">
                            <strong>Focus:</strong>
                            <p>Geographic Information Systems (GIS), Software Development, and Technology Innovation</p>
                        </div>
                    </div>
                </section>

                {/* Education Section */}
                <section id="education" className="card">
                    <h2>Education</h2>
                    
                    <div className="education-item">
                        <h4>Informatics Engineering (S1)</h4>
                        <p className="institution">Institut Teknologi & Bisnis Asia Malang</p>
                        <p className="duration">2023 - 2027 | Malang, Indonesia</p>
                        <p>Currently pursuing undergraduate degree in Informatics Engineering with focus on GIS technologies and software development.</p>
                    </div>

                    <div className="education-item">
                        <h4>Senior High School</h4>
                        <p className="institution">SMA Negeri 1 Kota Blitar</p>
                        <p className="duration">2020 - 2023 | Blitar, Indonesia</p>
                        <p>Completed senior high school education with strong foundation in socials.</p>
                    </div>
                </section>

                {/* Experience Section */}
                <section id="experience" className="card">
                    <h2>Experience</h2>
                    
                    <div className="experience-item">
                        <h4>GIS Project Development</h4>
                        <p>Working on various Geographic Information Systems projects including digitization, spatial analysis, and map production.</p>
                    </div>

                    <div className="experience-item">
                        <h4>Software Development</h4>
                        <p>Building web applications and implementing modern development workflows using cutting-edge technologies.</p>
                    </div>

                    <div className="experience-item">
                        <h4>Extreme Overclocking & Custom PC Building</h4>
                        <p>Enthusiast-level PC building projects featuring custom water cooling loops, performance tuning, and extreme overclocking. Expertise in hardware optimization, thermal management, and building high-performance custom rigs.</p>
                    </div>
                </section>

                {/* Skills Section */}
                <section id="skills" className="card">
                    <h2>Skills</h2>
                    <div className="skills-grid">
                        <div className="skill-item">
                            <h4>🗺️ GIS Technologies</h4>
                            <p>Geographic Information Systems, Spatial Analysis, Map Digitization</p>
                        </div>

                        <div className="skill-item">
                            <h4>💻 Web Development</h4>
                            <p>HTML, CSS, JavaScript, React, Responsive Design</p>
                        </div>

                        <div className="skill-item">
                            <h4>🎨 Design</h4>
                            <p>UI/UX Design, Visual Design, Animation</p>
                        </div>

                        <div className="skill-item">
                            <h4>�️ PC Building & Hardware</h4>
                            <p>Custom PC Assembly, Hardware Diagnostics, Laptop Repair & Service</p>
                        </div>

                        <div className="skill-item">
                            <h4>🔧 Development Tools</h4>
                            <p>Git, GitHub, Version Control, Project Management</p>
                        </div>

                        <div className="skill-item">
                            <h4>🚀 Problem Solving</h4>
                            <p>Analytical Thinking, Algorithm Design, Debugging</p>
                        </div>
                    </div>
                </section>

                {/* Projects Overview Section */}
                <section id="projects" className="card">
                    <h2>Project Overview</h2>
                    <div className="project-grid">
                        {projects.map((project) => (
                            <div key={project.id} className="project-item">
                                <div className="project-image" onClick={() => openModal(project)} style={{cursor: 'pointer'}}>
                                    <img src={project.image} alt={project.title} loading="lazy" />
                                    <div className="image-placeholder">Click to view details</div>
                                </div>
                                <h4>{project.title}</h4>
                                <h5 style={{color: 'var(--light-gray)', marginBottom: '10px'}}>Workflow</h5>
                                <p>{project.workflow}</p>
                                <h5 style={{color: 'var(--light-gray)', marginTop: '15px', marginBottom: '10px'}}>Skills Demonstrated</h5>
                                <p>{project.skills}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Contact Section */}
                <section id="contact" className="card">
                    <h2>Contact</h2>
                    <p>Feel free to reach out to me through any of these platforms:</p>
                    
                    <div className="social-links">
                        <a href="https://github.com/ZCKHGL" target="_blank" rel="noopener noreferrer" className="social-link">
                            <svg fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                            </svg>
                            GitHub
                        </a>

                        <a href="https://www.instagram.com/zckhgl_/" target="_blank" rel="noopener noreferrer" className="social-link">
                            <svg fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                            </svg>
                            Instagram
                        </a>

                        <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="social-link">
                            <svg fill="currentColor" viewBox="0 0 24 24">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                            </svg>
                            WhatsApp - {whatsappNumber}
                        </a>
                    </div>
                </section>

                {/* Footer */}
                <footer className="footer">
                    <p>&copy; 2025 Zacky Haigel Putra Sandy Asmara. All rights reserved.</p>
                    <p style={{marginTop: '10px', fontSize: '0.9rem'}}>GIS Portfolio - Built with React, HTML, CSS & JavaScript</p>
                </footer>
            </div>
        </>
    );
}

// Render the app
ReactDOM.render(<Portfolio />, document.getElementById('root'));
