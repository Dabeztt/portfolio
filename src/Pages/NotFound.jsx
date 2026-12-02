import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
      <p className="text-xl text-muted-foreground mb-8">
        Oops! The page you are looking for does not exist.
      </p>
      <Link to="/" className="cosmic-button">
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
