"use client";

const SkeletonBox = ({ className, style }: { className?: string; style?: object }) => {
    return (
        <div
            className={`${className} bg-gray-200 rounded-md w-full min-h-52 [background:linear-gradient(130deg,_rgba(229,231,235)_40%,_rgba(255,255,255,0.3)_50%,_rgba(229,231,235)_60%);] ![background-size:_200%_100%] animate-[2s_skeleton_ease-in-out_infinite]`}
            style={style}
        />
    );
};

export default SkeletonBox;
