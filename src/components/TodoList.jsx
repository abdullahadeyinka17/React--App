

import { useState } from "react";

function TodoList() {
    
    const [todos, setTodos] = useState([]);

    
    const [inputValue, setInputValue] = useState("");

    
    const addTodo = () => {
        
        if (inputValue.trim() === "") return;

       
        setTodos([...todos, inputValue.trim()]);

       
        setInputValue("");
    };

    
    const deleteTodo = (index) => {
        
        const newTodos = todos.filter((_, i) => i !== index);
        setTodos(newTodos);
    };

    
    const handleKeyDown = (e) => {
        if (e.key === "Enter") addTodo();
    };

    return (
        <div style={styles.container}>
            <h2>📝 Todo List</h2>

            {/* Input row */}
            <div style={styles.inputRow}>
                <input
                    style={styles.input}
                    type="text"
                    placeholder="Type a new task..."
                    
                    value={inputValue}
                   
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                />
                <button style={styles.addButton} onClick={addTodo}>
                     Add
                </button>
            </div>

            
            {todos.length === 0 && (
                <p style={styles.emptyMessage}>No tasks yet — add one above! 👆</p>
            )}

            
            <ul style={styles.list}>
                {todos.map((todo, index) => (
                  
                    <li key={index} style={styles.listItem}>
                        <span>{todo}</span>
                        <button
                            style={styles.deleteButton}
                            onClick={() => deleteTodo(index)}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

const styles = {
    container: {
        border: "2px solid #ddd",
        borderRadius: "12px",
        padding: "24px",
        margin: "20px auto",
        maxWidth: "500px",
        fontFamily: "sans-serif",
    },
    inputRow: {
        display: "flex",
        gap: "10px",
        marginBottom: "16px",
    },
    input: {
        flex: 1,
        padding: "10px 14px",
        fontSize: "14px",
        borderRadius: "8px",
        border: "2px solid #ddd",
        outline: "none",
    },
    addButton: {
        padding: "10px 18px",
        backgroundColor: "#2a9d8f",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold",
        fontSize: "14px",
    },
    list: {
        listStyle: "none",
        padding: 0,
        margin: 0,
    },
    listItem: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px 16px",
        marginBottom: "8px",
        backgroundColor: "#f8f9fa",
        borderRadius: "8px",
        fontSize: "14px",
    },
    deleteButton: {
        padding: "6px 12px",
        backgroundColor: "#e76f51",
        color: "white",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "12px",
    },
    emptyMessage: {
        textAlign: "center",
        color: "#aaa",
        fontSize: "14px",
    },
};

export default TodoList;