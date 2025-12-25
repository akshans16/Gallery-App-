import {useEffect, useState} from "react";
import {ThreeDot} from "react-loading-indicators"; // Loading Animation

const App = () => {
    const [photoData, setPhotos] = useState([]);
    const [pageIdx, setPageIdx] = useState(2);
    const [isLoading, setIsLoading] = useState(true);

    const inc = () => {
        // to go on the next page
        setPageIdx((cnt) => cnt + 1);
    };

    const dec = () => {
        // to go on the prev page
        if (pageIdx > 2) setPageIdx((cnt) => cnt - 1);
    };

    useEffect(() => {
        const controller = new AbortController();

        const getPhotos = async () => {
            try {
                setIsLoading(true);

                const response = await fetch(`https://picsum.photos/v2/list?page=${pageIdx}&limit=21`, {
                    signal: controller.signal,
                });

                if (!response.ok) {
                    throw new Error(`HTTP error: ${response.status}`);
                }

                const data = await response.json();
                setPhotos(data);
            } catch (err) {
                if (err.name !== "AbortError") {
                    console.error(err);
                }
            } finally {
                setIsLoading(false);
            }
        };

        getPhotos();

        return () => controller.abort();
    }, [pageIdx]);

    return (
        <div className="relative w-screen h-screen bg-black text-white overflow-x-hidden">
            {/* Header */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-amber-300 rounded-3xl text-black z-10">
                <h3 className="text-2xl px-6 py-3 font-[Pacifico]">
                    Gallery 🏕️
                </h3>
            </div>

            {/* Centered Content / Loader */}
            <div className="flex h-full w-full justify-center items-center mt-25">
                {isLoading ? (
                    <ThreeDot color="#e2f65e" size="medium" />
                ) : (
                    <div className="flex flex-col items-center gap-6 pt-20">
                        {/* Gallery */}
                        <div className="flex flex-wrap justify-center gap-4">
                            {photoData.map((ele, idx) => (
                                <div
                                    key={idx}
                                    className="rounded-lg bg-white flex flex-col items-center p-2 gap-2"
                                >
                                    <img
                                        src={ele.download_url}
                                        alt="photo"
                                        loading="lazy"
                                        className="object-cover w-40 h-40 rounded-lg"
                                    />
                                    <h4 className="font-semibold text-sm text-black">
                                        📸 : {ele.author}
                                    </h4>
                                </div>
                            ))}
                        </div>

                        {/* Pagination */}
                        <div className="flex items-center gap-3 mb-5">
                            <button
                                disabled={pageIdx === 2 || isLoading}
                                onClick={dec}
                                className={
                                    pageIdx === 2 || isLoading
                                        ? "bg-gray-500 text-black px-4 py-2 rounded-xl font-semibold cursor-not-allowed"
                                        : "bg-amber-300 text-black px-4 py-2 rounded-xl font-semibold active:scale-95 cursor-pointer"
                                }
                            >
                                &lt; Prev
                            </button>

                            Page - {pageIdx - 1}

                            <button
                                disabled={isLoading}
                                onClick={inc}
                                className={
                                    isLoading
                                        ? "bg-gray-500 text-black px-4 py-2 rounded-xl font-semibold cursor-not-allowed"
                                        : "bg-amber-300 text-black px-4 py-2 rounded-xl font-semibold active:scale-95 cursor-pointer"
                                }
                            >
                                Next &gt;
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default App;
