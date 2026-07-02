

import { useState, useEffect, useRef } from "react";

function SearchBox() {
 
    const inputRef = useRef(null);

    
    const [searchText, setSearchText] = useState("");


    const renderCount = useRef(0);

   
    renderCount.current += 1;

    useEffect(() => {
   
        inputRef.current.focus();
    }, []); 

    return (
        <div style={styles.container}>
            <h2> Search Box</h2>

           
            <input
                ref={inputRef}
                style={styles.input}
                type="text"
                placeholder="Start typing to search..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
            />

            
            {searchText && (
                <p style={styles.searchResult}>
                     Searching for: <strong>{searchText}</strong>
                </p>
            )}

            {/* Show the render count — updates as you type */}
            <div style={styles.renderBadge}>
                <p style={styles.renderText}>
                    This component has rendered{" "}
                    <strong>{renderCount.current}</strong> time(s)
                </p>
                <p style={styles.hint}>
                    Each keystroke triggers a re-render (because of useState).
                    But the counter itself uses useRef — changing it doesn't
                    cause extra re-renders!
                </p>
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
        maxWidth: "500px",
        fontFamily: "sans-serif",
    },
    input: {
        width: "100%",
        padding: "12px 16px",
        fontSize: "15px",
        borderRadius: "8px",
        border: "2px solid #2a9d8f",
        outline: "none",
        boxSizing: "border-box",
    },
    searchResult: {
        marginTop: "12px",
        fontSize: "15px",
        color: "#264653",
    },
    renderBadge: {
        marginTop: "16px",
        backgroundColor: "#f0faf9",
        border: "1px solid #2a9d8f",
        borderRadius: "8px",
        padding: "12px 16px",
    },
    renderText: {
        margin: "0 0 8px 0",
        fontSize: "14px",
        color: "#264653",
    },
    hint: {
        margin: 0,
        fontSize: "12px",
        color: "#777",
        lineHeight: "1.6",
    },
};

export default SearchBox;