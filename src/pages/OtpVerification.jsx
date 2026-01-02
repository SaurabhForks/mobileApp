import React, { useState, useRef, useEffect, useContext } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useRequest from '../hooks/useRequest';
import { UserContext } from '../contexts/UserContext';

const OtpVerification = () => {
    const [otp, setOtp] = useState(new Array(6).fill(""));
    const inputRefs = useRef([]);
    const navigate = useNavigate();
    const { user, login } = useContext(UserContext);
    const queryParams = new URLSearchParams(window.location.search);
    const phoneNumber = queryParams.get('phone') || '';
    const { loading, error, data: responseData, post: sendOtp } = useRequest();

    useEffect(() => {
        if (user) navigate('/', { replace: true });
    }, [user, navigate]);

    useEffect(() => {
        inputRefs.current = inputRefs.current.slice(0, 6);
    }, []);

    const handleChange = (element, index) => {
        const value = element.value;
        if (isNaN(Number(value))) return;

        const newOtp = [...otp];
        newOtp[index] = value.substring(value.length - 1);
        setOtp(newOtp);

        if (value && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData("text").slice(0, 6).split("");
        if (pastedData.every(char => !isNaN(Number(char)))) {
            const newOtp = [...otp];
            pastedData.forEach((char, index) => {
                if (index < 6) newOtp[index] = char;
            });
            setOtp(newOtp);
            const focusIndex = Math.min(pastedData.length, 5);
            inputRefs.current[focusIndex]?.focus();
        }
    };

    const handleVerify = async () => {
        const enteredOtp = otp.join("");
        try {
            await sendOtp('https://staging.fastor.ai/v1/pwa/user/login', { otp: enteredOtp, phone: phoneNumber, dial_code: "+91" });
        } catch (err) {
            console.error("Failed to verify OTP", error, err);
        }
    }

    useEffect(() => {
        if (responseData) {
            // use context login so it syncs with Provider and localStorage via provider effects
            login(responseData?.data);
            navigate('/', { replace: true });
        }
        if (error) {
            alert("Error verifying OTP: " + error.message);
        }
    }, [responseData, error, navigate, login]);

    return (
        <div className="flex flex-col items-center min-h-screen bg-white px-6 pt-12 font-sans text-gray-900">
            <div className="w-full flex justify-start mb-10">
                <button
                    className="p-3 border border-gray-200 rounded-xl shadow-sm hover:bg-gray-50 transition-colors"
                    aria-label="Go back"
                    onClick={() => navigate(-1)}
                >
                    <ChevronLeft className="w-6 h-6 text-gray-800" />
                </button>
            </div>

            <div className="w-full max-w-sm flex flex-col">
                <h1 className="text-3xl font-bold mb-3 text-gray-900">
                    OTP Verification
                </h1>

                <p className="text-gray-500 mb-10 text-base leading-relaxed">
                    Enter the verification code we just sent on your Mobile Number.
                </p>

                <div className="flex justify-between gap-2 mb-10">
                    {otp.map((data, index) => (
                        <input
                            key={index}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            ref={(el) => (inputRefs.current[index] = el)}
                            value={data}
                            onChange={(e) => handleChange(e.target, index)}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            onPaste={index === 0 ? handlePaste : undefined}
                            className="w-12 h-14 border border-gray-200 bg-gray-50 rounded-lg text-center text-xl font-semibold text-gray-800 focus:border-red-400 focus:ring-1 focus:ring-red-400 focus:outline-none transition-all shadow-sm"
                        />
                    ))}
                </div>

                <button
                    className="w-full bg-[#FF6B6B] hover:bg-[#ff5252] text-white font-medium text-lg py-4 rounded-xl shadow-md transition-transform active:scale-[0.98] mb-8"
                    onClick={() => handleVerify()}
                >
                    {loading ? "Verifying..." : "Verify"}
                </button>

                <div className="text-center">
                    <p className="text-gray-800 font-medium">
                        Didn't received code?{' '}
                        <button className="text-blue-600 hover:text-blue-700 font-semibold ml-1" onClick={() => handleVerify()} disabled={loading}>
                            Resend
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default OtpVerification;