import { useParams, Link as RouterLink } from 'react-router-dom'
import projects from './projectsData.ts'

function ProjectPage() {
    const { slug } = useParams()
    const project = projects.find((p) => p.slug === slug)

    if (!project) {
        return (
            <section style={{ padding: 20 }}>
                <h2>Project not found</h2>
                <RouterLink to="/">Back to home</RouterLink>
            </section>
        )
    }

    return (
        <section className="project-detail" style={{ padding: 20 }}>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            {project.tech && (
                <div className="project-tech">
                    <strong>Tech:</strong>
                    <ul>
                        {project.tech.map((t) => (
                            <li key={t}>{t}</li>
                        ))}
                    </ul>
                </div>
            )}
            <p>
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                    View Repository
                </a>
            </p>
            <RouterLink to="/" className="back-link">Back to home</RouterLink>
        </section>
    )
}

export default ProjectPage
