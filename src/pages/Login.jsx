import React, { useState, useContext, useEffect } from 'react';
import useRequest from '../hooks/useRequest';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../contexts/UserContext';

const MobileInputScreen = () => {
    // State to manage input value
    const [inputValue, setInputValue] = useState('');
    const navigate = useNavigate()
    const { user } = useContext(UserContext);

    useEffect(() => {
        if (user) navigate('/', { replace: true });
    }, [user, navigate]);
    const { loading,
        error,
        data: responseData, post: sendMobileNumber } = useRequest();



    const handleInputChange = (e) => {
        setInputValue(e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await sendMobileNumber('https://staging.fastor.ai/v1/pwa/user/register', { phone: inputValue, dial_code: "+91" });

        } catch (err) {
            console.error("Failed to send OTP", error, err);
        }
    };

    useEffect(() => {
        if (responseData && responseData.status === 'Success') {
            navigate(`/otp-verify?phone=${inputValue}`);
        }
    }, [responseData, navigate])

    return (

        <div className="flex flex-col items-center min-h-screen bg-white px-6 pt-24 font-sans text-gray-900">

            <div className="w-full max-w-sm">
                {/* Header Text */}
                <h1 className="text-3xl font-bold mb-3 text-gray-900 text-left">
                    Enter Your Mobile Number
                </h1>


                <p className="text-gray-500 mb-10 text-base leading-relaxed text-left">
                    We will send you the 4 digit verification code
                </p>

                {/* Form */}
                <form onSubmit={handleSubmit} className="flex flex-col w-full">

                    {/* Input Field */}
                    <input
                        type="text"
                        placeholder="Enter your mobile number"
                        value={inputValue}
                        onChange={handleInputChange}
                        className="w-full h-14 border border-gray-200 bg-gray-50 rounded-xl px-4 text-lg text-gray-800 placeholder:text-gray-400 focus:border-red-400 focus:ring-1 focus:ring-red-400 focus:outline-none transition-all shadow-sm mb-8"
                        aria-label="Enter contact information"
                    />


                    <button
                        disabled={loading}
                        type="submit"
                        className="w-full bg-[#FF6B6B] hover:bg-[#ff5252] text-white font-medium text-lg py-4 rounded-xl shadow-md transition-transform active:scale-[0.98]"
                    >
                        {loading ? "Sending..." : "Send Code"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default MobileInputScreen;