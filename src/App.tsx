import ListGroup from "./Components/ListGroup.tsx";
import AboutMe from "./Components/AboutMe.tsx";
import Projects from "./Components/Projects.tsx";
import Hobbies from "./Components/Hobbies.tsx";
//import Classes from "./Components/Classes";
import { Routes, Route } from 'react-router-dom'
import { Suspense, lazy } from 'react'

const ProjectPage = lazy(() => import('./Components/ProjectPage.tsx'))
import './App.css';

function Home() {
    return (
        <div>
            <ListGroup />
            <AboutMe />
            <Projects />
            <Hobbies />
        </div>
    );
}

function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:slug" element={
                <Suspense fallback={<div style={{ padding: 20 }}>Loading...</div>}>
                    <ProjectPage />
                </Suspense>
            } />
        </Routes>
    );
}

export default App;