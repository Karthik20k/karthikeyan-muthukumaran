function Projects() {
    const projects = [
        {
            title: "Multi-device Synchronized Audio Recorder for Video Production",
            description: "Developed a cross-platform mobile application that synchronizes audio recording across multiple devices using UDP socket communication. The application allows users to record audio from multiple devices simultaneously and synchronize the recordings for video production purposes.",
            tech: ["Android Studio", "Kotlin", "Python", "UDP socket communication"],
            color: "from-cyan-500 to-blue-500"
        },
        {
            title: "E-Commerce Platform",
            description: "Developed an AI-assisted men’s fashion e-commerce platform using React, Node.js, and Oracle DB, implementing measurement-based size recommendation with brand-specific fit logic to reduce size mismatch during online purchases.",
            tech: ["React.js", "Node.js (Express)", "Oracle Database", "AWS (S3, CloudFront, EC2)"],
            color: "from-purple-500 to-pink-500"
        }
    ]

    return (
        <section id="projects" className="py-20 px-4">
            <div className="max-w-6xl mx-auto">
                <h2 className="section-title">
                    <span className="gradient-text">Projects</span>
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="glass-card overflow-hidden group hover:scale-105 transition-all duration-300 flex flex-col h-full"
                        >
                            {/* Project Header with Gradient */}
                            <div className={`h-32 bg-linear-to-r ${project.color} flex items-center justify-center relative`}>
                                <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
                                    {project.icon}
                                </span>
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-300"></div>
                            </div>

                            <div className="p-6 flex-1 flex flex-col">
                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                                    {project.title}
                                </h3>
                                <p className="text-gray-400 text-sm mb-4 leading-relaxed flex-1">
                                    {project.description}
                                </p>

                                {/* Tech Stack */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tech.map((tech, techIndex) => (
                                        <span
                                            key={techIndex}
                                            className="px-3 py-1 bg-slate-700/50 rounded-full text-xs text-cyan-400 border border-cyan-500/30"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>


                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects
