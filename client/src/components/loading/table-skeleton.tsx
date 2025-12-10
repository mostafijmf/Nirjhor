"use client";

const TableSkeleton = ({ className, style }: { className?: string; style?: { [key: string]: string | number } }) => {
    return (
        <>
            {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i}>
                    <div
                        className={`${className} bg-gray-200 rounded-md w-full min-h-14 [background:linear-gradient(130deg,_rgba(229,231,235)_40%,_rgba(255,255,255,0.3)_50%,_rgba(229,231,235)_60%);] [background-size:_200%_100%_!important] animate-[2s_skeleton_ease-in-out_infinite]`}
                        style={style}
                    />
                    <div
                        className={`${className} bg-gray-200 rounded-md w-full min-h-14 [background:linear-gradient(130deg,_rgba(242,243,244)_40%,_rgba(255,255,255,0.3)_50%,_rgba(242,243,244)_60%);] [background-size:_200%_100%_!important] animate-[2s_skeleton_ease-in-out_infinite]`}
                        style={style}
                    />
                </div>
            ))}
        </>
    );
};

export default TableSkeleton;
