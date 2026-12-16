function About(){
    return (
        <div className="about-card">
            <h1>About Me</h1>
            <div className="about-row">
                <div className="about-label">Name: </div>
                <div className="about-value">Israt Binte Alam</div>
            </div>
            <div className="about-row">
                <div className="about-label">ID: </div>
                <div className="about-value">C253270</div>
            </div>
           <div className="about-row">
                <div className="about-label">Topic: </div>
                <div className="about-value">Foods</div>
            </div>
            <p className="about-reason">I choose foods because food makes me happy!</p>
        </div>
    );
}

export default  About;