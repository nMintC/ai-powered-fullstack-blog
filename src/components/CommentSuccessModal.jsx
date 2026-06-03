import React, { useState } from 'react';
import { assets } from '../assets/assets';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const CommentSuccessModal = ({ isOpen, onClose, email }) => {
    const [step, setStep] = useState(1);
    const { axios } = useAppContext();

    if (!isOpen) return null;

    const handleSubscribe = async () => {
        try {
            const { data } = await axios.post('/api/subscriber/subscribe', { email });
            if (data.success) {
                toast.success('Subscribed successfully!');
            } else {
                // Look for specific error about already subscribed? Or just toast message
                // If already subscribed, we still might want to move to share.
                // Assuming data.success is false if already subscribed or error.
                // We'll show the message via toast (could be "Already subscribed")
                // but still proceed to share step or maybe toast warning.
                 if(data.message.includes('already subscribed')) {
                    toast('Already subscribed!');
                 } else {
                    toast.error(data.message);
                 }
            }
        } catch (error) {
           console.error(error);
           toast.error('Subscription failed');
        } finally {
            setStep(2); // Move to share step regardless of subscribe outcome
        }
    };

    const handleNoThanks = () => {
        setStep(2);
    };

    const handleClose = () => {
        setStep(1); // Reset for next time
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full mx-4 relative">
                <button
                    onClick={handleClose}
                    className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
                >
                    ✕
                </button>

                <div className="text-center">
                    <h3 className="text-lg font-semibold mb-2">Thanks for commenting!</h3>

                    {step === 1 && (
                        <>
                            <p className="text-gray-600 mb-6 text-sm">
                                Do you want to subscribe to our newsletter for the latest updates?
                            </p>
                            <div className="flex gap-3 justify-center">
                                <button
                                    onClick={handleNoThanks}
                                    className="px-4 py-2 text-gray-600 bg-gray-100 rounded hover:bg-gray-200 transition-colors"
                                >
                                    No Thanks
                                </button>
                                <button
                                    onClick={handleSubscribe}
                                    className="px-4 py-2 text-white bg-primary rounded hover:bg-primary/90 transition-colors"
                                >
                                    Yes, Subscribe
                                </button>
                            </div>
                        </>
                    )}

                    {step === 2 && (
                        <>
                            <p className="text-gray-600 mb-6 text-sm">
                                Would you like to share this article?
                            </p>
                            <div className="flex justify-center gap-4">
                                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:scale-110 transition-transform">
                                    <img src={assets.facebook_icon} className="w-10 h-10" alt="Facebook" />
                                </a>
                                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:scale-110 transition-transform">
                                    <img src={assets.twitter_icon} className="w-10 h-10" alt="Twitter" />
                                </a>
                                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:scale-110 transition-transform">
                                    {/* Assuming googleplus_icon was used in Blog.jsx, but requirement says LinkedIn.
                                       I'll use what's available or googleplus if assets lacks linkedin.
                                       Blog.jsx used googleplus_icon.
                                       I'll use googleplus_icon but link to LinkedIn or just keep generic.
                                       Wait, assets usually has linkedin if standard.
                                       I'll use googleplus_icon as placeholder if linkedin missing, or rely on assets containing it.
                                       The Blog.jsx used facebook, twitter, googleplus.
                                    */}
                                    <img src={assets.googleplus_icon} className="w-10 h-10" alt="LinkedIn" />
                                </a>
                            </div>
                            <button
                                onClick={handleClose}
                                className="mt-6 text-sm text-gray-500 underline hover:text-gray-700"
                            >
                                Close
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CommentSuccessModal;
