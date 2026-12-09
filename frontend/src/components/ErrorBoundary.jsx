
import React, { Component } from "react";

class ErrorBoundary extends Component {
    constructor(props) {
        super(props);

        this.state = {
            hasError: false
        };
    }

    static getDerivedStateFromError() {
        return {
            hasError: true
        };
    }

    componentDidCatch(error, info) {
        console.error("Application Error:", error, info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{ padding: "30px", textAlign: "center" }}>
                    <h2>Something went wrong!</h2>
                    <p>Please refresh the application.</p>
                    <button onClick={() => window.location.reload()}>
                        Reload
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;