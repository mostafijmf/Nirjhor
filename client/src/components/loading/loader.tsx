import "./style.css";

const Loader = ({ className }: { className?: string }) => {
    return (
        <div className={`${className} fixed inset-0 z-50 bg-white/60 grid place-items-center`}>
            <div className="loader" />
        </div>
    );
};

export default Loader;
