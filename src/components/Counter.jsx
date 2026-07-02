import { useState } from "react";

function Counter() {
    
    const [count, setCount] = useState(0);

    return (
        <div style={styles.container}>
            <h2>🔢 Counter</h2>

            <p style={styles.count}>{count}</p>

            <div style={styles.buttonRow}>
                
                <button
                    style={{ ...styles.button, backgroundColor: "#2a9d8f" }}
                    onClick={() => setCount(count + 1)}
                >
                    Increment
                </button>

            
                <button
                    style={{ ...styles.button, backgroundColor: "#e76f51" }}
                    onClick={() => setCount(count - 1)}
                >
                    Decrement
                </button>

                
                <button
                    style={{ ...styles.button, backgroundColor: "#264653" }}
                    onClick={() => setCount(0)}
                >
                    🔄 Reset
                </button>
            </div>
        </div>
    );
}


const styles = {
    container: {
        border: "2px solid #ddd",
        borderRadius: "12px",
        padding: "24px",
        margin: "20px auto",
        maxWidth: "400px",
        textAlign: "center",
        fontFamily: "sans-serif",
    },
    count: {
        fontSize: "64px",
        fontWeight: "bold",
        margin: "16px 0",
        color: "#264653",
    },
    buttonRow: {
        display: "flex",
        gap: "12px",
        justifyContent: "center",
    },
    button: {
        padding: "10px 18px",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontSize: "14px",
        fontWeight: "bold",
    },
};

export default Counter;