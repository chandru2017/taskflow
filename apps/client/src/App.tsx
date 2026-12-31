import { useEffect, useState } from 'react';

type HealthResponse = {
    status: string;
};

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || '/api';

const App = () => {
    const [healthStatus, setHealthStatus] = useState('Checking...');

    useEffect(() => {
        const controller = new AbortController();

        const loadHealth = async () => {
            try {
                const response = await fetch(`${apiBaseUrl}/health`, { signal: controller.signal });
                if (!response.ok) {
                    throw new Error(`Health request failed with status ${response.status}`);
                }
                const health = (await response.json()) as HealthResponse;
                setHealthStatus(health.status);
            } catch (error) {
                if (error instanceof DOMException && error.name === 'AbortError') {
                    return;
                }
                setHealthStatus('Unavailable');
            }
        };

        void loadHealth();

        return () => {
            controller.abort();
        };
    }, []);

    return (
        <main className="shell">
            <section className="hero">
                <p className="eyebrow">Todo management foundation</p>
                <h1>TaskFlow</h1>
                <p className="lead">A production-ready monorepo foundation for focused work.</p>
                <p className="status">
                    Backend status: <strong>{healthStatus}</strong>
                </p>
            </section>
        </main>
    );
};

export default App;
