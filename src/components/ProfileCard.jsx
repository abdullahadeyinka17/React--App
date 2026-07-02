

import { useState, useEffect } from "react";

function ProfileCard() {
   
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        
        const timer = setTimeout(() => {
         
            setProfile({
                name: "Ada Lovelace",
                email: "ada@example.com",
                city: "London",
            });

            setLoading(false);
        }, 2000);

      
        return () => clearTimeout(timer);

    }, []); 

    return (
        <div style={styles.container}>
            <h2>👤 Profile Loader</h2>

            
            {loading ? (
                <div style={styles.loadingBox}>
                    <p style={styles.loadingText}>⏳ Loading...</p>
                    <p style={styles.subText}>Fetching profile data...</p>
                </div>
            ) : (
                <div style={styles.profileBox}>
                    
                    <div style={styles.avatar}>
                        
                        {profile.name[0]}
                    </div>
                    <div style={styles.info}>
                        <h3 style={styles.name}>{profile.name}</h3>
                        <p style={styles.detail}>📧 {profile.email}</p>
                        <p style={styles.detail}>📍 {profile.city}</p>
                    </div>
                </div>
            )}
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
        fontFamily: "sans-serif",
    },
    loadingBox: {
        textAlign: "center",
        padding: "20px 0",
    },
    loadingText: {
        fontSize: "20px",
        color: "#264653",
        fontWeight: "bold",
    },
    subText: {
        color: "#aaa",
        fontSize: "13px",
    },
    profileBox: {
        display: "flex",
        alignItems: "center",
        gap: "20px",
        marginTop: "12px",
    },
    avatar: {
        width: "60px",
        height: "60px",
        borderRadius: "50%",
        backgroundColor: "#2a9d8f",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "28px",
        fontWeight: "bold",
        flexShrink: 0,
    },
    info: {
        display: "flex",
        flexDirection: "column",
        gap: "4px",
    },
    name: {
        margin: 0,
        fontSize: "18px",
        color: "#264653",
    },
    detail: {
        margin: 0,
        fontSize: "14px",
        color: "#555",
    },
};

export default ProfileCard;