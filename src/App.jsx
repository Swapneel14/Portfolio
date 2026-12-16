import Navbar from "./components/Navbar";
import Info from "./components/Info";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import DSA from "./components/DSA";

function App() {
    return (
        <>
            <Navbar />

            <main>
                <Info />
                <Projects />
                <Skills />
                <DSA/>
            </main>
        </>
    );
}

export default App;