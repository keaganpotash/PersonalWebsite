export interface Project {
    title: string
    description: string
    link: string
    slug: string
    tech?: string[]
}

const projects: Project[] = [
    {
        title: "Quantum Load Balancer",
        description:
            "A load balancer built using Python that spins up servers, simulates traffic via HTTP requests then uses quantum computing to regulate the traffic.",
        link: "https://github.com/UVicquantumcomputing/QLoadbalancer",
        slug: "quantum-load-balancer",
        tech: ["Python", "HTTP", "Quantum Computing"],
    },
    {
        title: "Wordle Solver",
        description:
            "A Wordle solver that uses regex within python to filter words to only the possible words to help one solve the Wordle.",
        link: "https://github.com/keaganpotash/Wordle_Solver",
        slug: "wordle-solver",
        tech: ["Python", "Regex", "Scripting"],
    },
    {
        title: "Task Tracker",
        description: "A to-do list application with local storage support.",
        link: "https://github.com/yourusername/task-tracker",
        slug: "task-tracker",
        tech: ["JavaScript", "LocalStorage", "Frontend"],
    },
]

export default projects
