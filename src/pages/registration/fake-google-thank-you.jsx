import { useEffect } from 'react';

export const FakeGoogleFormThankYou = () => {
    useEffect(() => {
        window.parent.postMessage('formSubmitted', '*');
    }, []);

    return (
        <main style={{ textAlign: 'center', padding: '50px' }}>
            <p>You will be redirected shortly...</p>
        </main>
    );
};