import { useEffect, useState } from "react";

const ErrorCard = () => {
    const [ipAddress, setIpAddress] = useState('');
    const [myLocation, setMyLocation] = useState('');

    useEffect(() => {
        const getClientIP = async () => {
            try {
                const response = await fetch('https://api.ipify.org?format=json');
                const data = await response.json();
                setIpAddress(data.ip);
            } catch (error) {
                return 'Error fetching IP address:' + error;
            }
        };

        const getBrowserLocation = () => {
            if (typeof window !== 'undefined') {
                setMyLocation(window.location.toString());
            }
        }

        getClientIP();
        getBrowserLocation();
    }, [])




    return (
        <div className="w-full flex-col justify-center items-center max-w-5xl">
            <div className="flex flex-col justify-center items-center">
                <h1 className="text-5xl text-center text-white block font-medium leading-1 mb-10">Error Type</h1>
                <p className="text-lg leading-7 font-normal text-center max-w-96 text-[#b5b5b5] mb-10">Error Description</p>
            </div>

            <div className="p-4">
                <div className="w-full p-8 rounded-md border border-[#3e3e3e]">
                    <h5 className="text-white text-xl font-medium leading-7">Error Details</h5>
                    <div className="text-white mt-4 mb-4 mr-0 ml-0 gap-1.5">
                        <div className="flex items-center gap-1.5 mb-4 text-sm">
                            <svg className="box-border border-0 border-[#e5e7eb]" width="12" height="15" viewBox="0 0 12 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9.78378 2.01351H8.83783V1.06757C8.83783 0.917039 8.77804 0.772676 8.6716 0.666237C8.56516 0.559797 8.42079 0.5 8.27027 0.5C8.11974 0.5 7.97538 0.559797 7.86894 0.666237C7.7625 0.772676 7.7027 0.917039 7.7027 1.06757V2.01351H4.29729V1.06757C4.29729 0.917039 4.2375 0.772676 4.13106 0.666237C4.02462 0.559797 3.88025 0.5 3.72973 0.5C3.5792 0.5 3.43484 0.559797 3.3284 0.666237C3.22196 0.772676 3.16216 0.917039 3.16216 1.06757V2.01351H2.21621C1.66428 2.01351 1.13494 2.23277 0.744666 2.62305C0.354388 3.01333 0.135132 3.54266 0.135132 4.09459V12.4189C0.135132 12.9709 0.354388 13.5002 0.744666 13.8905C1.13494 14.2807 1.66428 14.5 2.21621 14.5H9.78378C10.3357 14.5 10.865 14.2807 11.2553 13.8905C11.6456 13.5002 11.8649 12.9709 11.8649 12.4189V4.09459C11.8649 3.54266 11.6456 3.01333 11.2553 2.62305C10.865 2.23277 10.3357 2.01351 9.78378 2.01351ZM2.21621 3.14865H3.16216V4.09459C3.16216 4.24512 3.22196 4.38949 3.3284 4.49593C3.43484 4.60237 3.5792 4.66216 3.72973 4.66216C3.88025 4.66216 4.02462 4.60237 4.13106 4.49593C4.2375 4.38949 4.29729 4.24512 4.29729 4.09459V3.14865H7.7027V4.09459C7.7027 4.24512 7.7625 4.38949 7.86894 4.49593C7.97538 4.60237 8.11974 4.66216 8.27027 4.66216C8.42079 4.66216 8.56516 4.60237 8.6716 4.49593C8.77804 4.38949 8.83783 4.24512 8.83783 4.09459V3.14865H9.78378C10.0347 3.14865 10.2753 3.24831 10.4527 3.42571C10.6301 3.60311 10.7297 3.84371 10.7297 4.09459V6.17568H1.27027V4.09459C1.27027 3.84371 1.36993 3.60311 1.54733 3.42571C1.72473 3.24831 1.96533 3.14865 2.21621 3.14865ZM9.78378 13.3649H2.21621C1.96533 13.3649 1.72473 13.2652 1.54733 13.0878C1.36993 12.9104 1.27027 12.6698 1.27027 12.4189V7.31081H10.7297V12.4189C10.7297 12.6698 10.6301 12.9104 10.4527 13.0878C10.2753 13.2652 10.0347 13.3649 9.78378 13.3649Z" fill="#F4F4F4"></path>
                            </svg>
                            <span suppressHydrationWarning className="text-[#888] font-normal text-sm">
                                {new Date().toLocaleString()}
                            </span>
                        </div>

                        <div className="flex items-center gap-1.5 mb-4">
                            <div>
                                <svg width="14" height="23" viewBox="0 0 14 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M7 4.5C5.61553 4.5 4.26215 4.91054 3.11101 5.67971C1.95987 6.44888 1.06266 7.54213 0.532846 8.82121C0.00303295 10.1003 -0.13559 11.5078 0.134506 12.8656C0.404603 14.2235 1.07129 15.4708 2.05025 16.4497C3.02922 17.4287 4.2765 18.0954 5.63437 18.3655C6.99224 18.6356 8.3997 18.497 9.67878 17.9672C10.9579 17.4373 12.0511 16.5401 12.8203 15.389C13.5895 14.2378 14 12.8845 14 11.5C14 9.64348 13.2625 7.86301 11.9497 6.55025C10.637 5.2375 8.85651 4.5 7 4.5ZM12.8022 10.9167H10.6556C10.3839 9.04301 9.59158 7.28327 8.36889 5.83778C9.54159 6.12345 10.5972 6.76492 11.3909 7.67423C12.1846 8.58353 12.6776 9.71612 12.8022 10.9167ZM4.51889 12.0833H9.48111C9.12186 13.9257 8.26362 15.6341 7 17.0222C5.73638 15.6341 4.87814 13.9257 4.51889 12.0833ZM4.51889 10.9167C4.87814 9.07426 5.73638 7.36586 7 5.97778C8.26362 7.36586 9.12186 9.07426 9.48111 10.9167H4.51889ZM5.63111 5.83778C4.40842 7.28327 3.61614 9.04301 3.34445 10.9167H1.19778C1.32239 9.71612 1.81536 8.58353 2.60908 7.67423C3.40281 6.76492 4.45841 6.12345 5.63111 5.83778ZM1.19778 12.06H3.34445C3.61614 13.9337 4.40842 15.6934 5.63111 17.1389C4.46185 16.8546 3.40872 16.2166 2.61534 15.3119C1.82196 14.4071 1.32694 13.2797 1.19778 12.0833V12.06ZM8.36889 17.1389C9.59158 15.6934 10.3839 13.9337 10.6556 12.06H12.8022C12.6822 13.2647 12.1913 14.4025 11.3972 15.3164C10.6031 16.2302 9.54504 16.8752 8.36889 17.1622V17.1389Z" fill="#F4F4F4"></path>
                                </svg>
                            </div>
                            <span className="text-[#888] font-normal text-sm break-words min-w-0">
                                www.netshoes.com.br/busca?nsCat=Natural&q=t%C3%AAnis%20mizuno
                            </span>
                        </div>

                        <div className="flex items-center gap-1.5 mb-4">
                            <span className="text-white font-bold text-sm">
                                Your IP:
                            </span>
                            <span className="text-[#888] font-normal text-sm">
                                {ipAddress ? ipAddress : 'Obtendo endereço IP...'}
                            </span>
                        </div>

                        <div className="mb-4 border-t-[1px] border-[#444]"></div>

                        <div className="flex gap-1.5 mb-4 items-baseline">
                            <div className="text-[#888] font-normal text-sm">
                            <span className="text-white font-bold text-sm">
                                Request ID:
                            </span>
                            </div>
                            <span className="text-[#888] font-normal text-sm break-words min-w-0">
                                7872fa3424ce1ab26cc35831adce6cc7
                            </span>
                        </div>

                        <div className="flex items-baseline gap-1.5 mb-4">
                            <span className="text-white font-bold text-sm">
                                Status Code:
                            </span>
                            <span className="text-[#888] font-normal text-sm">
                                403
                            </span>
                        </div>

                        <div className="flex items-baseline gap-1.5">
                            <span className="text-white font-bold text-sm">
                                Location:
                            </span>
                            <span className="text-[#888] font-normal text-sm">
                                {myLocation}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ErrorCard;