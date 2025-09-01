import {Link, useRouteError} from "react-router-dom";

export const ErrorBoundary = () => {
    const error = useRouteError();

    if (error.status == 404) {
        return (
            <section className="main-error-section">
                <h1>404</h1>
                <small>Page Not Found. <Link to='/'>Home page</Link></small>
            </section>
        );
    }
    return (
        <section className="main-error-section">
            <h1>Something went wrong</h1>
            <small>Please reload the page or try again later</small>
        </section>
    );
};
