
import Counter     from './components/Counter';
import TodoList    from './components/TodoList';
import ProfileCard from './components/ProfileCard';
import SearchBox   from './components/SearchBox';

function App() {
    return (
        <div>
            <Counter />
            <TodoList />
            <ProfileCard />
            <SearchBox />
        </div>
    );
}

const styles = {
    page: {
        maxWidth: "600px",
        margin: "0 auto",
        padding: "20px",
        fontFamily: "sans-serif",
    },
    pageTitle: {
        textAlign: "center",
        color: "#264653",
        fontSize: "24px",
    },
    pageSubtitle: {
        textAlign: "center",
        color: "#888",
        marginBottom: "30px",
        fontSize: "14px",
    },
};

export default App;