import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import App from './App.tsx'
import AboutMe from "./Components/AboutMe";
import Projects from "./Components/Projects";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <AboutMe />
    <Projects />
  </StrictMode>,
)
